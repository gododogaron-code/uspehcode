import { CodingTask, TkinterState, TurtleState } from '../types';
import { FriendlyError, translatePythonError } from '../utils/errorTranslator';
import { PYTHON_GRAPHICS_SHIMS } from './pyodideGraphicsShims';

declare global {
  interface Window {
    loadPyodide?: (config?: { indexURL?: string }) => Promise<PyodideInterface>;
  }
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (key: string, value: unknown) => void;
    get: (key: string) => unknown;
    delete: (key: string) => void;
  };
}

export type PyodideStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface RunResult {
  stdout: string;
  error?: FriendlyError;
  durationMs: number;
  waitingForInput?: boolean;
  inputPrompt?: string;
  turtleState?: TurtleState;
  tkinterState?: TkinterState;
}

export interface CheckResult extends RunResult {
  passed: boolean;
  feedback: string;
}

const PYODIDE_CDN_MIRRORS = [
  'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/',
  'https://fastly.jsdelivr.net/pyodide/v0.27.2/full/',
  'https://gcore.jsdelivr.net/pyodide/v0.27.2/full/',
  'https://testingcf.jsdelivr.net/pyodide/v0.27.2/full/',
];

function extractErrorText(err: unknown): string {
  if (typeof err === 'string') return err;
  if (err instanceof Error) return err.message || err.name || 'Error';
  if (err && typeof err === 'object') {
    const obj = err as Record<string, unknown>;
    if (typeof obj.message === 'string' && obj.message.trim()) return obj.message;
    if (typeof obj.reason === 'string' && obj.reason.trim()) return obj.reason;
    if (obj.reason instanceof Error) return obj.reason.message;
    if (typeof obj.type === 'string' && obj.type.trim()) {
      return `Ошибка загрузки Pyodide (${obj.type}). Проверь подключение к интернету.`;
    }
    try {
      const s = JSON.stringify(obj);
      if (s && s !== '{}') return s;
    } catch {
      // ignore circular JSON
    }
    return 'Ошибка запуска компилятора Python (Pyodide). Попробуй обновить страницу.';
  }
  return String(err ?? 'Неизвестная ошибка');
}

function parseJsonSafe<T>(raw: unknown): T | undefined {
  if (!raw) return undefined;
  if (typeof raw === 'object') {
    const obj = raw as T & { active?: boolean };
    return obj && obj.active ? obj : undefined;
  }
  if (typeof raw !== 'string') return undefined;
  try {
    const parsed = JSON.parse(raw) as T & { active?: boolean };
    if (parsed && parsed.active) return parsed;
    return undefined;
  } catch {
    return undefined;
  }
}

function parseEnvelope<T>(raw: unknown): T {
  if (typeof raw === 'string') {
    return JSON.parse(raw) as T;
  }
  if (raw && typeof raw === 'object' && 'toJs' in raw && typeof (raw as { toJs: unknown }).toJs === 'function') {
    const proxy = raw as { toJs: () => unknown; destroy?: () => void };
    const val = proxy.toJs();
    proxy.destroy?.();
    if (typeof val === 'string') return JSON.parse(val) as T;
    return val as T;
  }
  throw new Error('Некорректный ответ от компилятора Python (Pyodide).');
}

class PyodideService {
  private pyodide: PyodideInterface | null = null;
  private loadingPromise: Promise<PyodideInterface> | null = null;
  private status: PyodideStatus = 'idle';
  private listeners: Set<(status: PyodideStatus) => void> = new Set();

  public getStatus(): PyodideStatus {
    return this.status;
  }

  public subscribe(listener: (status: PyodideStatus) => void): () => void {
    this.listeners.add(listener);
    listener(this.status);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setStatus(next: PyodideStatus) {
    this.status = next;
    this.listeners.forEach((fn) => fn(next));
  }

  private injectScript(baseUrl: string, timeoutMs = 15000): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      // Remove any previously failed/stale script tag so retries never hang
      document.querySelectorAll('script[data-pyodide="true"]').forEach((el) => el.remove());

      const script = document.createElement('script');
      script.src = `${baseUrl}pyodide.js`;
      script.async = true;
      script.dataset.pyodide = 'true';

      let settled = false;
      const timer = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          script.remove();
          reject(new Error(`Таймаут загрузки Pyodide с CDN (${baseUrl})`));
        }
      }, timeoutMs);

      script.onload = () => {
        if (!settled) {
          settled = true;
          window.clearTimeout(timer);
          resolve();
        }
      };
      script.onerror = () => {
        if (!settled) {
          settled = true;
          window.clearTimeout(timer);
          script.remove();
          reject(new Error(`Не удалось загрузить Pyodide с CDN (${baseUrl})`));
        }
      };
      document.head.appendChild(script);
    });
  }

  public async init(): Promise<PyodideInterface> {
    if (this.pyodide) return this.pyodide;
    if (this.loadingPromise) return this.loadingPromise;

    this.setStatus('loading');
    this.loadingPromise = (async () => {
      let lastErr: unknown = new Error('Не удалось загрузить Pyodide ни с одного зеркала CDN.');
      for (const mirror of PYODIDE_CDN_MIRRORS) {
        try {
          await this.injectScript(mirror);
          if (!window.loadPyodide) {
            throw new Error('window.loadPyodide недоступен');
          }
          const instance = await window.loadPyodide({ indexURL: mirror });
          await instance.runPythonAsync(PYTHON_GRAPHICS_SHIMS);
          this.pyodide = instance;
          this.setStatus('ready');
          return instance;
        } catch (err) {
          lastErr = err;
          // Clear broken global so next mirror can reload cleanly
          delete window.loadPyodide;
          document.querySelectorAll('script[data-pyodide="true"]').forEach((el) => el.remove());
        }
      }
      this.setStatus('error');
      this.loadingPromise = null;
      throw new Error(extractErrorText(lastErr));
    })();

    return this.loadingPromise;
  }

  /**
   * Run arbitrary code. Supports stdout, input(), `turtle`, and `tkinter`.
   */
  public async runCode(userCode: string, sampleStdin?: string): Promise<RunResult> {
    const start = performance.now();
    try {
      const py = await this.init();
      const safeCode = typeof userCode === 'string' ? userCode : '';
      py.globals.set('__user_code__', safeCode);
      py.globals.set('__has_stdin__', sampleStdin !== undefined);
      py.globals.set('__sample_stdin__', typeof sampleStdin === 'string' ? sampleStdin : '');
      py.globals.set('__js_prompt__', (msg: string) => {
        const ans = window.prompt(msg || 'Введи значение для Python:');
        return ans === null ? '' : ans;
      });

      const wrapper = `
import sys, io, traceback, builtins, json

_install_turtle_module()
_install_tkinter_module()

__buf__ = io.StringIO()
__old_stdout__ = sys.stdout
__old_stderr__ = sys.stderr
__old_input__ = builtins.input

__stdin_lines__ = __sample_stdin__.replace('\\r\\n', '\\n').split('\\n') if __has_stdin__ else []
__stdin_idx__ = 0

def __safe_input__(prompt=''):
    global __stdin_idx__
    if __has_stdin__:
        if __stdin_idx__ < len(__stdin_lines__):
            val = __stdin_lines__[__stdin_idx__]
            __stdin_idx__ += 1
            return val
        return ''
    if prompt:
        __buf__.write(str(prompt))
    val = __js_prompt__(str(prompt))
    __buf__.write(str(val) + '\\n')
    return str(val)

sys.stdout = __buf__
sys.stderr = __buf__
builtins.input = __safe_input__

__error_text__ = ''
__ns__ = {'__name__': '__main__'}

try:
    exec(__user_code__, __ns__)
except Exception:
    __error_text__ = traceback.format_exc()
finally:
    sys.stdout = __old_stdout__
    sys.stderr = __old_stderr__
    builtins.input = __old_input__

json.dumps({
    'stdout': __buf__.getvalue(),
    'errorText': __error_text__,
    'turtle': _TURTLE_STATE.to_dict() if _TURTLE_STATE.active else None,
    'tk': _TK_STATE.to_dict() if _TK_STATE.active else None,
})
`;

      const rawRes = await py.runPythonAsync(wrapper);
      const parsed = parseEnvelope<{
        stdout: string;
        errorText: string;
        turtle: TurtleState | null;
        tk: TkinterState | null;
      }>(rawRes);

      const durationMs = Math.round(performance.now() - start);
      const stdout = typeof parsed.stdout === 'string' ? parsed.stdout : '';
      const turtleState = parseJsonSafe<TurtleState>(parsed.turtle);
      const tkinterState = parseJsonSafe<TkinterState>(parsed.tk);

      if (parsed.errorText) {
        return {
          stdout,
          error: translatePythonError(parsed.errorText),
          durationMs,
          turtleState,
          tkinterState,
        };
      }
      return { stdout, durationMs, turtleState, tkinterState };
    } catch (err) {
      const durationMs = Math.round(performance.now() - start);
      const raw = extractErrorText(err);
      return {
        stdout: '',
        error: translatePythonError(raw),
        durationMs,
      };
    }
  }

  /**
   * Run code interactively in the Playground console (supports input(), turtle, and tkinter).
   */
  public async runInteractive(userCode: string, providedInputs: string[]): Promise<RunResult> {
    const start = performance.now();
    try {
      const py = await this.init();
      const safeCode = typeof userCode === 'string' ? userCode : '';
      py.globals.set('__user_code__', safeCode);
      py.globals.set('__provided_inputs_json__', JSON.stringify(providedInputs || []));

      const wrapper = `
import sys, io, traceback, builtins, json

_install_turtle_module()
_install_tkinter_module()

class __NeedMoreInput__(Exception):
    def __init__(self, prompt):
        self.prompt = prompt

__buf__ = io.StringIO()
__old_stdout__ = sys.stdout
__old_stderr__ = sys.stderr
__old_input__ = builtins.input

__inputs__ = json.loads(__provided_inputs_json__)
__idx__ = {'i': 0}

def __interactive_input__(prompt=''):
    if prompt:
        __buf__.write(str(prompt))
    if __idx__['i'] < len(__inputs__):
        val = str(__inputs__[__idx__['i']])
        __idx__['i'] += 1
        __buf__.write(val + '\\n')
        return val
    raise __NeedMoreInput__(str(prompt))

sys.stdout = __buf__
sys.stderr = __buf__
builtins.input = __interactive_input__

__error_text__ = ''
__waiting__ = False
__prompt_text__ = ''
__ns__ = {'__name__': '__main__'}

try:
    exec(__user_code__, __ns__)
except __NeedMoreInput__ as ni:
    __waiting__ = True
    __prompt_text__ = ni.prompt
except Exception:
    __error_text__ = traceback.format_exc()
finally:
    sys.stdout = __old_stdout__
    sys.stderr = __old_stderr__
    builtins.input = __old_input__

json.dumps({
    'stdout': __buf__.getvalue(),
    'errorText': __error_text__,
    'waitingForInput': __waiting__,
    'inputPrompt': __prompt_text__,
    'turtle': _TURTLE_STATE.to_dict() if _TURTLE_STATE.active else None,
    'tk': _TK_STATE.to_dict() if _TK_STATE.active else None,
})
`;

      const rawRes = await py.runPythonAsync(wrapper);
      const parsed = parseEnvelope<{
        stdout: string;
        errorText: string;
        waitingForInput: boolean;
        inputPrompt: string;
        turtle: TurtleState | null;
        tk: TkinterState | null;
      }>(rawRes);

      const durationMs = Math.round(performance.now() - start);
      const stdout = typeof parsed.stdout === 'string' ? parsed.stdout : '';
      const turtleState = parseJsonSafe<TurtleState>(parsed.turtle);
      const tkinterState = parseJsonSafe<TkinterState>(parsed.tk);

      if (parsed.errorText) {
        return {
          stdout,
          error: translatePythonError(parsed.errorText),
          durationMs,
          turtleState,
          tkinterState,
        };
      }
      return {
        stdout,
        durationMs,
        waitingForInput: Boolean(parsed.waitingForInput),
        inputPrompt: parsed.inputPrompt || '',
        turtleState,
        tkinterState,
      };
    } catch (err) {
      const durationMs = Math.round(performance.now() - start);
      const raw = extractErrorText(err);
      return {
        stdout: '',
        error: translatePythonError(raw),
        durationMs,
      };
    }
  }

  /**
   * Dispatch a keyboard event to the active `turtle` program (`window.onkey`).
   */
  public async triggerTurtleKey(
    key: string
  ): Promise<{ turtleState?: TurtleState; stdout: string; error?: FriendlyError }> {
    if (!this.pyodide) return { stdout: '' };
    try {
      this.pyodide.globals.set('__turtle_key__', key);
      const rawRes = await this.pyodide.runPythonAsync(`
import sys, io, traceback, json
__buf__ = io.StringIO()
__old_stdout__ = sys.stdout
__old_stderr__ = sys.stderr
sys.stdout = __buf__
sys.stderr = __buf__
__err__ = ''
try:
    _TURTLE_STATE.press_key(__turtle_key__)
except Exception:
    __err__ = traceback.format_exc()
finally:
    sys.stdout = __old_stdout__
    sys.stderr = __old_stderr__
json.dumps({
    'stdout': __buf__.getvalue(),
    'errorText': __err__,
    'turtle': _TURTLE_STATE.to_dict() if _TURTLE_STATE.active else None,
})
`);
      const parsed = parseEnvelope<{ stdout: string; errorText: string; turtle: TurtleState | null }>(rawRes);
      return {
        stdout: parsed.stdout || '',
        turtleState: parseJsonSafe<TurtleState>(parsed.turtle),
        error: parsed.errorText ? translatePythonError(parsed.errorText) : undefined,
      };
    } catch (err) {
      return {
        stdout: '',
        error: translatePythonError(extractErrorText(err)),
      };
    }
  }

  /**
   * Interactive Tkinter helpers (live Entry edits, Checkbutton toggles, Scale moves, Button clicks).
   */
  public async updateTkEntry(widgetId: string, value: string): Promise<TkinterState | undefined> {
    if (!this.pyodide) return undefined;
    try {
      this.pyodide.globals.set('__tk_wid__', widgetId);
      this.pyodide.globals.set('__tk_val__', value);
      const jsonStr = (await this.pyodide.runPythonAsync(`
import json
w = _TK_STATE.widgets_by_id.get(__tk_wid__)
if w is not None:
    w._set_value(__tk_val__)
json.dumps(_TK_STATE.to_dict()) if _TK_STATE.active else ''
`)) as string;
      return parseJsonSafe<TkinterState>(jsonStr);
    } catch {
      return undefined;
    }
  }

  public async triggerTkButton(
    widgetId: string
  ): Promise<{ tkinterState?: TkinterState; stdout: string; error?: FriendlyError }> {
    if (!this.pyodide) return { stdout: '' };
    try {
      this.pyodide.globals.set('__tk_wid__', widgetId);
      const rawRes = await this.pyodide.runPythonAsync(`
import sys, io, traceback, json
__buf__ = io.StringIO()
__old_stdout__ = sys.stdout
__old_stderr__ = sys.stderr
sys.stdout = __buf__
sys.stderr = __buf__
__err__ = ''
try:
    w = _TK_STATE.widgets_by_id.get(__tk_wid__)
    if w is not None:
        w.invoke()
except Exception:
    __err__ = traceback.format_exc()
finally:
    sys.stdout = __old_stdout__
    sys.stderr = __old_stderr__
json.dumps({
    'stdout': __buf__.getvalue(),
    'errorText': __err__,
    'tk': _TK_STATE.to_dict() if _TK_STATE.active else None,
})
`);
      const parsed = parseEnvelope<{ stdout: string; errorText: string; tk: TkinterState | null }>(rawRes);
      return {
        stdout: parsed.stdout || '',
        tkinterState: parseJsonSafe<TkinterState>(parsed.tk),
        error: parsed.errorText ? translatePythonError(parsed.errorText) : undefined,
      };
    } catch (err) {
      return {
        stdout: '',
        error: translatePythonError(extractErrorText(err)),
      };
    }
  }

  public async toggleTkCheck(
    widgetId: string
  ): Promise<{ tkinterState?: TkinterState; stdout: string; error?: FriendlyError }> {
    if (!this.pyodide) return { stdout: '' };
    try {
      this.pyodide.globals.set('__tk_wid__', widgetId);
      const rawRes = await this.pyodide.runPythonAsync(`
import sys, io, traceback, json
__buf__ = io.StringIO()
__old_stdout__ = sys.stdout
__old_stderr__ = sys.stderr
sys.stdout = __buf__
sys.stderr = __buf__
__err__ = ''
try:
    w = _TK_STATE.widgets_by_id.get(__tk_wid__)
    if w is not None:
        w._toggle()
except Exception:
    __err__ = traceback.format_exc()
finally:
    sys.stdout = __old_stdout__
    sys.stderr = __old_stderr__
json.dumps({
    'stdout': __buf__.getvalue(),
    'errorText': __err__,
    'tk': _TK_STATE.to_dict() if _TK_STATE.active else None,
})
`);
      const parsed = parseEnvelope<{ stdout: string; errorText: string; tk: TkinterState | null }>(rawRes);
      return {
        stdout: parsed.stdout || '',
        tkinterState: parseJsonSafe<TkinterState>(parsed.tk),
        error: parsed.errorText ? translatePythonError(parsed.errorText) : undefined,
      };
    } catch (err) {
      return {
        stdout: '',
        error: translatePythonError(extractErrorText(err)),
      };
    }
  }

  public async updateTkScale(widgetId: string, value: number): Promise<TkinterState | undefined> {
    if (!this.pyodide) return undefined;
    try {
      this.pyodide.globals.set('__tk_wid__', widgetId);
      this.pyodide.globals.set('__tk_num__', value);
      const jsonStr = (await this.pyodide.runPythonAsync(`
import json
w = _TK_STATE.widgets_by_id.get(__tk_wid__)
if w is not None:
    w.set(__tk_num__)
    if callable(w._command):
        try:
            w._command(__tk_num__)
        except TypeError:
            w._command()
json.dumps(_TK_STATE.to_dict()) if _TK_STATE.active else ''
`)) as string;
      return parseJsonSafe<TkinterState>(jsonStr);
    } catch {
      return undefined;
    }
  }

  public async checkTask(userCode: string, task: CodingTask): Promise<CheckResult> {
    const start = performance.now();
    try {
      const py = await this.init();
      const safeCode = typeof userCode === 'string' ? userCode : '';
      py.globals.set('__user_code__', safeCode);
      py.globals.set('__test_code__', task.testCode || '');
      py.globals.set('__test_mode__', task.testMode);
      py.globals.set('__expected_stdout__', task.expectedStdout || '');
      py.globals.set('__expected_example__', task.expectedOutputExample || '');
      py.globals.set('__requires_def__', task.starterCode.includes('def '));
      py.globals.set('__is_art__', task.category === 'art');
      py.globals.set('__is_visual_runtime__', task.runtime === 'turtle' || task.runtime === 'tkinter');
      py.globals.set('__test_cases_json__', JSON.stringify(task.testCases || []));

      const wrapper = `
import sys, io, traceback, re, json, builtins

_install_turtle_module()
_install_tkinter_module()

def __norm_strict__(s):
    lines = s.replace('\\r\\n', '\\n').strip().split('\\n')
    return '\\n'.join(line.rstrip() for line in lines).strip()

def __norm_soft__(s):
    lines = s.replace('\\r\\n', '\\n').strip().split('\\n')
    out = []
    for line in lines:
        cleaned = re.sub(r'[ \\t]+', ' ', line).strip()
        cleaned = cleaned.replace('—', '-').replace('–', '-')
        cleaned = cleaned.replace('ё', 'е').replace('Ё', 'Е')
        out.append(cleaned)
    return '\\n'.join(out).strip()

def __outputs_match__(actual, expected):
    if __norm_strict__(actual) == __norm_strict__(expected):
        return True
    if not __is_art__:
        if __norm_soft__(actual) == __norm_soft__(expected):
            return True
    return False

__old_stdout__ = sys.stdout
__old_stderr__ = sys.stderr
__old_input__ = builtins.input

__error_text__ = ''
__passed__ = False
__feedback__ = ''
__first_stdout__ = ''

try:
    if __test_mode__ == 'io':
        __cases__ = json.loads(__test_cases_json__)
        __lines_report__ = []
        __all_ok__ = True
        for __idx__, __tc__ in enumerate(__cases__, 1):
            __stdin_lines__ = __tc__['stdin'].replace('\\r\\n', '\\n').split('\\n')
            __pos__ = {'i': 0}
            def __mock_input__(prompt=''):
                if __pos__['i'] < len(__stdin_lines__):
                    v = __stdin_lines__[__pos__['i']]
                    __pos__['i'] += 1
                    return v
                return ''
            __buf__ = io.StringIO()
            sys.stdout = __buf__
            sys.stderr = __buf__
            builtins.input = __mock_input__
            __ns__ = {'__name__': '__main__'}
            exec(__user_code__, __ns__)
            __got__ = __buf__.getvalue()
            if __idx__ == 1:
                __first_stdout__ = __got__
            __exp__ = __tc__['expectedStdout']
            __in_preview__ = ', '.join(__stdin_lines__)
            if __outputs_match__(__got__, __exp__):
                __lines_report__.append(f'Тест {__idx__} (вход: {__in_preview__}): ✔ ПРОЙДЕН')
            else:
                __all_ok__ = False
                __lines_report__.append(
                    f'Тест {__idx__} (вход: {__in_preview__}): ✘ Ожидалось «{__norm_strict__(__exp__)}», получилось «{__norm_strict__(__got__) or "(пусто)"}»'
                )
        __passed__ = __all_ok__
        if __all_ok__:
            __feedback__ = 'Блестяще! Программа правильно решила все тесты с разными входными данными!\\n' + '\\n'.join(__lines_report__)
        else:
            __feedback__ = 'Не все тесты пройдены (помни: нужно считывать данные через input(), а не писать готовый ответ!):\\n' + '\\n'.join(__lines_report__)
    else:
        __buf__ = io.StringIO()
        sys.stdout = __buf__
        sys.stderr = __buf__
        __ns__ = {'__name__': '__main__'}
        exec(__user_code__, __ns__)
        __raw_out__ = __buf__.getvalue()
        __first_stdout__ = __raw_out__
        __actual_stdout__ = __norm_strict__(__raw_out__)

        if __test_mode__ == 'stdout':
            if __outputs_match__(__raw_out__, __expected_stdout__):
                __passed__ = True
                __feedback__ = 'Отлично! Ответ верный!'
            else:
                __passed__ = False
                __exp__ = __norm_strict__(__expected_stdout__)
                __feedback__ = f'Ответ не совпал.\\nОжидалось:\\n{__exp__}\\n\\nПолучилось:\\n{__actual_stdout__ or "(пусто)"}'
        else:
            __ns__['__stdout__'] = __actual_stdout__
            __ns__['__turtle__'] = _TURTLE_STATE
            __ns__['__tk__'] = _TK_STATE
            __ns__['__source__'] = __user_code__
            try:
                exec(__test_code__, __ns__)
                __passed__ = True
                __feedback__ = 'Блестяще! Программа успешно прошла проверку!'
            except (AssertionError, NameError) as ae:
                if (not __is_visual_runtime__) and (not __requires_def__) and __expected_example__ and __outputs_match__(__raw_out__, __expected_example__):
                    __passed__ = True
                    __feedback__ = 'Отлично! Ответ совпал — задача зачтена!'
                else:
                    __passed__ = False
                    __exp__ = __norm_strict__(__expected_example__)
                    if isinstance(ae, NameError):
                        __feedback__ = f'Ответ пока не совпадает с ожидаемым.\\nОжидалось:\\n{__exp__}\\n\\nПолучилось:\\n{__actual_stdout__ or "(пусто)"}'
                    else:
                        __feedback__ = str(ae) if str(ae) else f'Ответ не совпал с ожидаемым.\\nОжидалось:\\n{__exp__}'
except Exception:
    __error_text__ = traceback.format_exc()
    __passed__ = False
    __feedback__ = 'В коде есть ошибка — исправь её и проверь снова.'
finally:
    sys.stdout = __old_stdout__
    sys.stderr = __old_stderr__
    builtins.input = __old_input__

json.dumps({
    'stdout': __first_stdout__,
    'errorText': __error_text__,
    'passed': __passed__,
    'feedback': __feedback__,
    'turtle': _TURTLE_STATE.to_dict() if _TURTLE_STATE.active else None,
    'tk': _TK_STATE.to_dict() if _TK_STATE.active else None,
})
`;

      const rawRes = await py.runPythonAsync(wrapper);
      const parsed = parseEnvelope<{
        stdout: string;
        errorText: string;
        passed: boolean;
        feedback: string;
        turtle: TurtleState | null;
        tk: TkinterState | null;
      }>(rawRes);

      const durationMs = Math.round(performance.now() - start);
      const stdout = typeof parsed.stdout === 'string' ? parsed.stdout : '';
      const turtleState = parseJsonSafe<TurtleState>(parsed.turtle);
      const tkinterState = parseJsonSafe<TkinterState>(parsed.tk);

      if (parsed.errorText) {
        return {
          stdout,
          error: translatePythonError(parsed.errorText),
          durationMs,
          passed: false,
          feedback: parsed.feedback || 'В коде есть ошибка — исправь её и проверь снова.',
          turtleState,
          tkinterState,
        };
      }
      return {
        stdout,
        durationMs,
        passed: Boolean(parsed.passed),
        feedback: parsed.feedback || '',
        turtleState,
        tkinterState,
      };
    } catch (err) {
      const durationMs = Math.round(performance.now() - start);
      const raw = extractErrorText(err);
      return {
        stdout: '',
        error: translatePythonError(raw),
        durationMs,
        passed: false,
        feedback: 'Ошибка при проверке задачи.',
      };
    }
  }
}

export const pyodideService = new PyodideService();
