import { CodingTask, CourseDef, CourseId, LearningModule, ModuleExam, QuizQuestion, TaskCategory } from '../types';
import { module1 } from './modules/module1';
import { module2 } from './modules/module2';
import { module3 } from './modules/module3';
import { module4 } from './modules/module4';
import { module5 } from './modules/module5';
import { module6 } from './modules/module6';
import { module7 } from './modules/module7';
import { module8 } from './modules/module8';
import { module9 } from './modules/module9';
import { exam1, extra1Quizzes, extra1Tasks } from './modules/extra1';
import { exam2, extra2Quizzes, extra2Tasks } from './modules/extra2';
import { exam3, extra3Quizzes, extra3Tasks } from './modules/extra3';
import { exam4, extra4Quizzes, extra4Tasks } from './modules/extra4';
import { exam5, extra5Quizzes, extra5Tasks } from './modules/extra5';
import { exam6, extra6Quizzes, extra6Tasks } from './modules/extra6';
import { exam7, extra7Quizzes, extra7Tasks } from './modules/extra7';
import { exam8, extra8Quizzes, extra8Tasks } from './modules/extra8';
import { pro3Quizzes, pro3Tasks } from './modules/pro3';
import { pro4Quizzes, pro4Tasks } from './modules/pro4';
import { pro5Quizzes, pro5Tasks } from './modules/pro5';
import { pro6Quizzes, pro6Tasks } from './modules/pro6';
import { pro7Quizzes, pro7Tasks } from './modules/pro7';
import { pro8Quizzes, pro8Tasks } from './modules/pro8';
import { storyIoTasksByModule } from './modules/storyIoTasks';
import { EXAM_EXPANSIONS } from './modules/expandedExams';
import { EXTRA_IO_TESTS } from './modules/extraIoTests';
import { zeroModule1 } from './modules/zero1';
import { zeroModule2 } from './modules/zero2';
import { zeroModule3 } from './modules/zero3';
import { zeroModule4 } from './modules/zero4';
import { preModule1 } from './modules/pre1';
import { preModule2 } from './modules/pre2';
import { preModule3 } from './modules/pre3';
import { preModule4 } from './modules/pre4';

export const COURSES: CourseDef[] = [
  {
    id: 'zero',
    title: 'Zero — Модуль «Turtle»',
    shortTitle: 'Zero (Turtle)',
    badge: 'УРОВЕНЬ 0',
    subtitle: 'Графика, координаты, циклы и 2D-игра «Побег из Лабиринта»',
    description:
      'Идеальный старт в программировании на Python! От первых линий, «Цветного домика» и «Космической спирали» до собственной интерактивной 2D-игры «Побег из Лабиринта».',
    icon: 'palette',
    accentColor: '#4EC9B0',
  },
  {
    id: 'pre-beginner',
    title: 'Pre-Beginner — Модуль «Tkinter»',
    shortTitle: 'Pre-Beginner (Tkinter)',
    badge: 'УРОВЕНЬ 1',
    subtitle: 'Оконные приложения, кнопки, события, Canvas и мини-программы',
    description:
      'Создаём настоящие графические приложения с окнами, кнопками, полями ввода, диалогами и холстом Canvas: Кликер, Светофор, Пиццерия, Викторина и Калькулятор!',
    icon: 'computer',
    accentColor: '#C586C0',
  },
  {
    id: 'beginner',
    title: 'Beginner — Полный курс Python',
    shortTitle: 'Beginner (Python)',
    badge: 'УРОВЕНЬ 2',
    subtitle: 'Алгоритмы, числа, условия, циклы, функции, списки и 4 больших проекта',
    description:
      'Фундаментальный курс Python: 9 модулей, сотни разнообразных задач с математикой и без, автоматические тесты input() и мастерская проектов.',
    icon: 'rocket',
    accentColor: '#DCDCAA',
  },
];

export const COURSE_MAP: Record<CourseId, CourseDef> = {
  zero: COURSES[0],
  'pre-beginner': COURSES[1],
  beginner: COURSES[2],
};

function enrichTasks(tasks: CodingTask[]): CodingTask[] {
  return tasks.map((t) => {
    const extra = EXTRA_IO_TESTS[t.id];
    if (!extra || !t.testCases) return t;
    return { ...t, testCases: [...t.testCases, ...extra] };
  });
}

function buildExam(base: ModuleExam, modId: string): ModuleExam {
  const exp = EXAM_EXPANSIONS[modId];
  if (!exp) return base;
  return {
    ...base,
    durationMinutes: exp.durationMinutes,
    xpReward: exp.xpReward,
    description: `${base.description} (${base.questions.length + exp.extraQuestions.length} вопросов + ${base.tasks.length + exp.extraTasks.length} задачи на ${exp.durationMinutes} минут!)`,
    questions: [...base.questions, ...exp.extraQuestions],
    tasks: [...base.tasks, ...exp.extraTasks],
  };
}

const ZERO_MODULES: LearningModule[] = [zeroModule1, zeroModule2, zeroModule3, zeroModule4];

const PRE_BEGINNER_MODULES: LearningModule[] = [preModule1, preModule2, preModule3, preModule4];

const BEGINNER_RAW_MODULES: LearningModule[] = [
  {
    ...module1,
    courseId: 'beginner',
    quizzes: [...module1.quizzes, ...extra1Quizzes],
    tasks: [...module1.tasks, ...extra1Tasks],
    exam: buildExam(exam1, 'm1'),
  },
  {
    ...module2,
    courseId: 'beginner',
    quizzes: [...module2.quizzes, ...extra2Quizzes],
    tasks: [...module2.tasks, ...extra2Tasks, ...(storyIoTasksByModule.m2 || [])],
    exam: buildExam(exam2, 'm2'),
  },
  {
    ...module3,
    courseId: 'beginner',
    quizzes: [...module3.quizzes, ...extra3Quizzes, ...pro3Quizzes],
    tasks: [...module3.tasks, ...extra3Tasks, ...pro3Tasks, ...(storyIoTasksByModule.m3 || [])],
    exam: buildExam(exam3, 'm3'),
  },
  {
    ...module4,
    courseId: 'beginner',
    quizzes: [...module4.quizzes, ...extra4Quizzes, ...pro4Quizzes],
    tasks: [...module4.tasks, ...extra4Tasks, ...pro4Tasks, ...(storyIoTasksByModule.m4 || [])],
    exam: buildExam(exam4, 'm4'),
  },
  {
    ...module5,
    courseId: 'beginner',
    quizzes: [...module5.quizzes, ...extra5Quizzes, ...pro5Quizzes],
    tasks: [...module5.tasks, ...extra5Tasks, ...pro5Tasks, ...(storyIoTasksByModule.m5 || [])],
    exam: buildExam(exam5, 'm5'),
  },
  {
    ...module6,
    courseId: 'beginner',
    quizzes: [...module6.quizzes, ...extra6Quizzes, ...pro6Quizzes],
    tasks: [...module6.tasks, ...extra6Tasks, ...pro6Tasks, ...(storyIoTasksByModule.m6 || [])],
    exam: buildExam(exam6, 'm6'),
  },
  {
    ...module7,
    courseId: 'beginner',
    quizzes: [...module7.quizzes, ...extra7Quizzes, ...pro7Quizzes],
    tasks: [...module7.tasks, ...extra7Tasks, ...pro7Tasks, ...(storyIoTasksByModule.m7 || [])],
    exam: buildExam(exam7, 'm7'),
  },
  {
    ...module8,
    courseId: 'beginner',
    quizzes: [...module8.quizzes, ...extra8Quizzes, ...pro8Quizzes],
    tasks: [...module8.tasks, ...extra8Tasks, ...pro8Tasks, ...(storyIoTasksByModule.m8 || [])],
    exam: buildExam(exam8, 'm8'),
  },
  {
    ...module9,
    courseId: 'beginner',
  },
];

const RAW_CURRICULUM: LearningModule[] = [
  ...ZERO_MODULES,
  ...PRE_BEGINNER_MODULES,
  ...BEGINNER_RAW_MODULES,
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministically shuffles answer options for a list of quiz questions so
 * correct answers are evenly distributed across A/B/C/D (~25% each) and never
 * repeat the same letter consecutively.
 */
function balanceQuizList(questions: QuizQuestion[]): QuizQuestion[] {
  let prevTarget = -1;
  return questions.map((q, idx) => {
    const n = q.options.length;
    if (n <= 1 || q.correctIndex < 0 || q.correctIndex >= n) return q;

    const seed = hashString(`${q.id}:${idx}`);
    let targetIdx = (seed + idx) % n;
    if (targetIdx === prevTarget) {
      targetIdx = (targetIdx + 1) % n;
    }
    prevTarget = targetIdx;

    const correctOpt = q.options[q.correctIndex];
    const others = q.options.filter((_, i) => i !== q.correctIndex);

    // Deterministic Fisher-Yates shuffle on distractors
    let s = seed ^ 0x9e3779b9;
    for (let i = others.length - 1; i > 0; i--) {
      s = Math.imul(s ^ (s >>> 15), 2246822519) >>> 0;
      const j = s % (i + 1);
      [others[i], others[j]] = [others[j], others[i]];
    }

    const nextOptions: string[] = [];
    let otherCursor = 0;
    for (let i = 0; i < n; i++) {
      if (i === targetIdx) {
        nextOptions.push(correctOpt);
      } else {
        nextOptions.push(others[otherCursor++]);
      }
    }

    return {
      ...q,
      options: nextOptions,
      correctIndex: targetIdx,
    };
  });
}

export const CURRICULUM: LearningModule[] = RAW_CURRICULUM.map((m) => ({
  ...m,
  quizzes: balanceQuizList(m.quizzes),
  tasks: enrichTasks(m.tasks),
  exam: {
    ...m.exam,
    questions: balanceQuizList(m.exam.questions),
    tasks: enrichTasks(m.exam.tasks),
  },
}));

export function getModulesByCourse(courseId: CourseId): LearningModule[] {
  return CURRICULUM.filter((m) => m.courseId === courseId);
}

export const ALL_TASKS: CodingTask[] = CURRICULUM.flatMap((m) => m.tasks);
export const ALL_QUIZZES: QuizQuestion[] = CURRICULUM.flatMap((m) => m.quizzes);
export const ALL_THEORY_IDS: string[] = CURRICULUM.flatMap((m) => m.theory.map((t) => t.id));
export const ALL_EXAMS: ModuleExam[] = CURRICULUM.map((m) => m.exam);

export const CATEGORY_META: Record<TaskCategory, { label: string; color: string; icon: string }> = {
  math: { label: 'Математика', color: '#4EC9B0', icon: '🧮' },
  strings: { label: 'Строки и текст', color: '#CE9178', icon: '📝' },
  logic: { label: 'Логика', color: '#C586C0', icon: '🧠' },
  art: { label: 'Графика и Арт', color: '#DCDCAA', icon: '🎨' },
  games: { label: 'Игры и квесты', color: '#9CDCFE', icon: '🎮' },
};

export const DAILY_TIPS: string[] = [
  'Совет: Настоящий программист не боится ошибок — ошибки подсказывают, что улучшить!',
  'В курсе Zero (Turtle) нажми кнопку «СЕТКА X/Y» на холсте — сразу увидишь оси координат!',
  'В курсе Pre-Beginner (Tkinter) окна, кнопки и поля ввода работают по-настоящему — кликай прямо внутри окна!',
  'Лайфхак для планшета: Используй кнопки [Tab], [()], [""] и [:] над редактором, чтобы писать код в 2 раза быстрее!',
  'Особые задачи со звёздочкой ★ дают до +150 XP и открывают редкие бейджи!',
  'В задачах с input() твоя программа проверяется сразу на 6 разных входных данных!',
];
