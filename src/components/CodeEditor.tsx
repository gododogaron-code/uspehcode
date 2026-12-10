import React, { useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror, { ReactCodeMirrorRef } from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';
import { EditorView } from '@codemirror/view';

interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  minHeight?: string;
  readOnly?: boolean;
}

// Soft Vintage Turbo Pascal / QBasic Syntax Highlighting (eye-friendly)
const turboDosHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: '#F0EDE0', fontWeight: 'bold' },
  { tag: tags.controlKeyword, color: '#F0EDE0', fontWeight: 'bold' },
  { tag: tags.definitionKeyword, color: '#F0EDE0', fontWeight: 'bold' },
  { tag: tags.operatorKeyword, color: '#8AC4D0', fontWeight: 'bold' },
  { tag: tags.string, color: '#95CC9A' },
  { tag: tags.comment, color: '#8C9BA8', fontStyle: 'italic' },
  { tag: tags.number, color: '#D19ED4', fontWeight: 'bold' },
  { tag: tags.bool, color: '#F0EDE0', fontWeight: 'bold' },
  { tag: tags.function(tags.variableName), color: '#8AC4D0', fontWeight: 'bold' },
  { tag: tags.definition(tags.variableName), color: '#8AC4D0', fontWeight: 'bold' },
  { tag: tags.variableName, color: '#DFC47B' },
  { tag: tags.operator, color: '#E6E2C8' },
  { tag: tags.paren, color: '#8AC4D0', fontWeight: 'bold' },
  { tag: tags.squareBracket, color: '#D19ED4', fontWeight: 'bold' },
  { tag: tags.brace, color: '#95CC9A', fontWeight: 'bold' },
]);

// Light Vintage Paper Syntax Highlighting
const lightVintageHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: '#1F3B73', fontWeight: 'bold' },
  { tag: tags.controlKeyword, color: '#1F3B73', fontWeight: 'bold' },
  { tag: tags.definitionKeyword, color: '#1F3B73', fontWeight: 'bold' },
  { tag: tags.operatorKeyword, color: '#1F5C70', fontWeight: 'bold' },
  { tag: tags.string, color: '#8A3B2B' },
  { tag: tags.comment, color: '#5E7360', fontStyle: 'italic' },
  { tag: tags.number, color: '#6E3573', fontWeight: 'bold' },
  { tag: tags.bool, color: '#1F3B73', fontWeight: 'bold' },
  { tag: tags.function(tags.variableName), color: '#1F5C70', fontWeight: 'bold' },
  { tag: tags.definition(tags.variableName), color: '#1F5C70', fontWeight: 'bold' },
  { tag: tags.variableName, color: '#1F2920' },
  { tag: tags.operator, color: '#1F2920' },
  { tag: tags.paren, color: '#1F3B73', fontWeight: 'bold' },
  { tag: tags.squareBracket, color: '#6E3573', fontWeight: 'bold' },
  { tag: tags.brace, color: '#226B32', fontWeight: 'bold' },
]);

interface QuickKey {
  label: string;
  insert: string;
  cursorOffset?: number;
  title: string;
}

const QUICK_KEYS: QuickKey[] = [
  { label: 'Tab ⇥', insert: '    ', title: 'Отступ (4 пробела)' },
  { label: '( )', insert: '()', cursorOffset: 1, title: 'Круглые скобки' },
  { label: '" "', insert: '""', cursorOffset: 1, title: 'Двойные кавычки' },
  { label: "' '", insert: "''", cursorOffset: 1, title: 'Одинарные кавычки' },
  { label: ':', insert: ':', title: 'Двоеточие' },
  { label: '=', insert: ' = ', title: 'Присвоить =' },
  { label: '==', insert: ' == ', title: 'Равно ==' },
  { label: '!=', insert: ' != ', title: 'Не равно !=' },
  { label: '<', insert: ' < ', title: 'Меньше' },
  { label: '>', insert: ' > ', title: 'Больше' },
  { label: '[ ]', insert: '[]', cursorOffset: 1, title: 'Квадратные скобки (список)' },
  { label: '{ }', insert: '{}', cursorOffset: 1, title: 'Фигурные скобки (словарь / f-строка)' },
  { label: '#', insert: '# ', title: 'Комментарий' },
  { label: 'print()', insert: 'print()', cursorOffset: 1, title: 'Команда print()' },
  { label: 'input()', insert: 'input()', title: 'Ввод текста input()' },
  { label: 'int(input())', insert: 'int(input())', title: 'Ввод числа int(input())' },
];

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  minHeight = '240px',
  readOnly = false,
}) => {
  const editorRef = useRef<ReactCodeMirrorRef>(null);
  const [fontSize, setFontSize] = useState<number>(15);
  const [isLight, setIsLight] = useState<boolean>(
    () => document.documentElement.dataset.theme === 'light'
  );

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setIsLight(document.documentElement.dataset.theme === 'light');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  const extensions = useMemo(
    () => [
      python(),
      syntaxHighlighting(isLight ? lightVintageHighlight : turboDosHighlight),
      EditorView.theme(
        {
          '&': {
            backgroundColor: isLight ? '#FAF8F0' : '#1D2D4A',
            color: isLight ? '#1F2920' : '#E6E2C8',
            fontSize: `${fontSize}px`,
          },
          '.cm-content': {
            caretColor: isLight ? '#1F3B73' : '#DFC47B',
            padding: '8px 0',
          },
          '.cm-cursor': {
            borderLeftColor: isLight ? '#1F3B73' : '#DFC47B',
            borderLeftWidth: '6px',
          },
          '&.cm-focused .cm-selectionBackground, ::selection': {
            backgroundColor: isLight ? '#C9D8E8' : '#2E5266',
            color: isLight ? '#000000' : '#FFFFFF',
          },
        },
        { dark: !isLight }
      ),
      EditorView.lineWrapping,
    ],
    [fontSize, isLight]
  );

  const handleQuickInsert = (key: QuickKey) => {
    const view = editorRef.current?.view;
    if (!view) {
      onChange(value + key.insert);
      return;
    }
    const { from, to } = view.state.selection.main;
    const nextCursor = from + key.insert.length - (key.cursorOffset || 0);
    view.dispatch({
      changes: { from, to, insert: key.insert },
      selection: { anchor: nextCursor },
    });
    view.focus();
  };

  return (
    <div className="flex flex-col min-w-0 w-full">
      {/* Tablet & Touch-Friendly Python Quick Keys Toolbar */}
      {!readOnly && (
        <div className="bg-[var(--dos-bg-alt)] border-b border-[var(--dos-border)] px-2 py-1.5 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 flex-1 min-w-0">
            {QUICK_KEYS.map((k) => (
              <button
                key={k.label}
                type="button"
                title={k.title}
                onMouseDown={(e) => {
                  e.preventDefault();
                }}
                onClick={() => handleQuickInsert(k)}
                className="touch-key-btn"
              >
                {k.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 shrink-0 border-l border-[#00AA00] pl-2">
            <button
              type="button"
              className="retro-btn !px-2 !py-1 text-xs"
              title="Уменьшить шрифт"
              onClick={() => setFontSize((s) => Math.max(12, s - 1))}
            >
              A-
            </button>
            <button
              type="button"
              className="retro-btn !px-2 !py-1 text-xs"
              title="Увеличить шрифт"
              onClick={() => setFontSize((s) => Math.min(22, s + 1))}
            >
              A+
            </button>
          </div>
        </div>
      )}

      {/* CodeMirror Editor */}
      <div className="retro-inset overflow-hidden">
        <CodeMirror
          ref={editorRef}
          value={value}
          height="auto"
          minHeight={minHeight}
          extensions={extensions}
          readOnly={readOnly}
          onChange={(val) => onChange(val)}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightActiveLine: true,
            autocompletion: false,
            bracketMatching: true,
            closeBrackets: true,
            indentOnInput: true,
            tabSize: 4,
          }}
        />
      </div>
    </div>
  );
};
