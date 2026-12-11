import { AchievementDef, LearningModule, StudentProfile } from '../types';

export interface RankDef {
  level: number;
  title: string;
  minXp: number;
  icon: string;
}

export const RANKS: RankDef[] = [
  { level: 1, title: 'Юнга-Новичок', minXp: 0, icon: '🐣' },
  { level: 2, title: 'Искатель Кода', minXp: 150, icon: '🔍' },
  { level: 3, title: 'Питонист-Стажёр', minXp: 400, icon: '💾' },
  { level: 4, title: 'Охотник за Багами', minXp: 800, icon: '🐞' },
  { level: 5, title: 'Мастер Циклов', minXp: 1400, icon: '⚡' },
  { level: 6, title: 'Кибер-Инженер', minXp: 2200, icon: '🤖' },
  { level: 7, title: 'Алгоритмист', minXp: 3200, icon: '🧠' },
  { level: 8, title: 'Архимаг Python', minXp: 4500, icon: '🧙‍♂️' },
  { level: 9, title: 'Гроссмейстер Кода', minXp: 6000, icon: '🏆' },
  { level: 10, title: 'Легенда UspehCode', minXp: 8000, icon: '👑' },
];

export function getRankForXp(xp: number): { current: RankDef; next: RankDef | null; progressPercent: number } {
  let current = RANKS[0];
  let next: RankDef | null = RANKS[1];

  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] ?? null;
    }
  }

  if (!next) {
    return { current, next: null, progressPercent: 100 };
  }
  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  return { current, next, progressPercent };
}

export const AVATARS = [
  { id: 'invader', emoji: 'invader', label: 'Пришелец-80' },
  { id: 'pacman', emoji: 'pacman', label: 'Пакман' },
  { id: 'floppy', emoji: 'floppy', label: 'Дискета 3.5"' },
  { id: 'crt', emoji: 'crt', label: 'Монитор DOS' },
  { id: 'robot', emoji: 'robot', label: 'Киборг-88' },
  { id: 'cat', emoji: 'cat', label: '8-бит Кот' },
  { id: 'rocket', emoji: 'rocket', label: 'Космолёт' },
  { id: 'wizard', emoji: 'wizard', label: 'Маг 90-х' },
  { id: 'dino', emoji: 'dino', label: 'Рекс-90' },
  { id: 'gamepad', emoji: 'gamepad', label: 'Джойстик' },
  { id: 'ghost', emoji: 'ghost', label: 'Призрак' },
  { id: 'cassette', emoji: 'cassette', label: 'Кассета' },
];

function isModuleTasksDone(p: StudentProfile, modules: LearningModule[], modId: string): boolean {
  const m = modules.find((x) => x.id === modId);
  if (!m) return false;
  return m.tasks.every((t) => p.solvedTaskIds.includes(t.id));
}

export const ACHIEVEMENTS: AchievementDef[] = [
  // Базовые стартовые (1-4)
  {
    id: 'first-run',
    title: 'Первый запуск!',
    description: 'Запустил свою первую программу на Python',
    icon: '▶️',
    color: '#4EC9B0',
    conditionText: '1 запуск кода',
    check: (p) => p.codeRuns >= 1,
  },
  {
    id: 'first-task',
    title: 'Первая победа',
    description: 'Решил первую практическую задачу с автопроверкой',
    icon: '🏆',
    color: '#DCDCAA',
    conditionText: '1 решённая задача',
    check: (p) => p.solvedTaskIds.length >= 1,
  },
  {
    id: 'first-quiz',
    title: 'Первый верный ответ',
    description: 'Успешно ответил на первый тестовый вопрос',
    icon: '💡',
    color: '#9CDCFE',
    conditionText: '1 тест пройден',
    check: (p) => p.solvedQuizIds.length >= 1,
  },
  {
    id: 'first-theory',
    title: 'Любознательный старт',
    description: 'Прочитал первый раздел теории',
    icon: '📄',
    color: '#9CDCFE',
    conditionText: '1 раздел теории',
    check: (p) => p.completedTheoryIds.length >= 1,
  },

  // Теория и запуски (5-8)
  {
    id: 'theory-reader',
    title: 'Знаток теории',
    description: 'Изучил 5 разделов теории с примерами',
    icon: '📖',
    color: '#9CDCFE',
    conditionText: '5 разделов теории',
    check: (p) => p.completedTheoryIds.length >= 5,
  },
  {
    id: 'bookworm',
    title: 'Энциклопедия Кода',
    description: 'Изучил 15 и более разделов теории',
    icon: '📚',
    color: '#007ACC',
    conditionText: '15 разделов теории',
    check: (p) => p.completedTheoryIds.length >= 15,
  },
  {
    id: 'experimenter',
    title: 'Экспериментатор',
    description: 'Запустил Python-код 25 раз',
    icon: '🧪',
    color: '#6A9955',
    conditionText: '25 запусков кода',
    check: (p) => p.codeRuns >= 25,
  },
  {
    id: 'lab-master',
    title: 'Профессор Лаборатории',
    description: 'Запустил Python-код 100 раз!',
    icon: '🔬',
    color: '#4EC9B0',
    conditionText: '100 запусков кода',
    check: (p) => p.codeRuns >= 100,
  },

  // Тесты (9-12)
  {
    id: 'quiz-starter',
    title: 'Мастер тестов',
    description: 'Правильно ответил на 15 тестовых вопросов',
    icon: '✅',
    color: '#4EC9B0',
    conditionText: '15 тестов пройдено',
    check: (p) => p.solvedQuizIds.length >= 15,
  },
  {
    id: 'quiz-mid',
    title: 'Знаток синтаксиса',
    description: 'Правильно ответил на 40 тестовых вопросов',
    icon: '🎯',
    color: '#DCDCAA',
    conditionText: '40 тестов пройдено',
    check: (p) => p.solvedQuizIds.length >= 40,
  },
  {
    id: 'quiz-pro',
    title: 'Профессор Квизов',
    description: 'Правильно ответил на 70 тестовых вопросов',
    icon: '🎓',
    color: '#C586C0',
    conditionText: '70 тестов пройдено',
    check: (p) => p.solvedQuizIds.length >= 70,
  },
  {
    id: 'quiz-all',
    title: 'Абсолютная эрудиция',
    description: 'Решил все 96 тестовых вопросов курса!',
    icon: '🌟',
    color: '#DCDCAA',
    conditionText: 'Все 96 тестов',
    check: (p) => p.solvedQuizIds.length >= 96,
  },

  // Количество и категории задач (13-20)
  {
    id: 'ten-tasks',
    title: 'Десяточка!',
    description: 'Решил 10 разных задач на Python',
    icon: '🔟',
    color: '#DCDCAA',
    conditionText: '10 решённых задач',
    check: (p) => p.solvedTaskIds.length >= 10,
  },
  {
    id: 'thirty-tasks',
    title: 'Уверенный кодер',
    description: 'Решил 30 разных задач на Python',
    icon: '💻',
    color: '#9CDCFE',
    conditionText: '30 решённых задач',
    check: (p) => p.solvedTaskIds.length >= 30,
  },
  {
    id: 'sixty-tasks',
    title: 'Ветеран Python',
    description: 'Решил 60 задач на платформе!',
    icon: '⭐',
    color: '#007ACC',
    conditionText: '60 решённых задач',
    check: (p) => p.solvedTaskIds.length >= 60,
  },
  {
    id: 'hundred-tasks',
    title: 'Сотня побед!',
    description: 'Решил 100 задач по программированию!',
    icon: '💯',
    color: '#4EC9B0',
    conditionText: '100 решённых задач',
    check: (p) => p.solvedTaskIds.length >= 100,
  },
  {
    id: 'all-tasks',
    title: 'Повелитель UspehCode',
    description: 'Решил абсолютно все 128 задач платформы!',
    icon: '👑',
    color: '#C586C0',
    conditionText: 'Все 128 задач',
    check: (p, tasks) => p.solvedTaskIds.length >= tasks.length,
  },
  {
    id: 'math-wizard',
    title: 'Юный Математик',
    description: 'Решил 10 задач с математикой',
    icon: '🧮',
    color: '#4EC9B0',
    conditionText: '10 математических задач',
    check: (p, tasks) =>
      p.solvedTaskIds.filter((id) => tasks.find((t) => t.id === id)?.isMath).length >= 10,
  },
  {
    id: 'math-grandmaster',
    title: 'Гений Вычислений',
    description: 'Решил 30 задач с математикой',
    icon: '📐',
    color: '#007ACC',
    conditionText: '30 математических задач',
    check: (p, tasks) =>
      p.solvedTaskIds.filter((id) => tasks.find((t) => t.id === id)?.isMath).length >= 30,
  },
  {
    id: 'creative-coder',
    title: 'Творческий Кодер',
    description: 'Решил 15 задач без математики (строки, игры, ASCII-арт)',
    icon: '🎨',
    color: '#CE9178',
    conditionText: '15 творческих задач',
    check: (p, tasks) =>
      p.solvedTaskIds.filter((id) => {
        const t = tasks.find((x) => x.id === id);
        return t && !t.isMath;
      }).length >= 15,
  },

  // Контрольные работы (21-24)
  {
    id: 'first-exam',
    title: 'Первая контрольная',
    description: 'Сдал первую контрольную работу на время (оценка 3 и выше)',
    icon: '⏱️',
    color: '#9CDCFE',
    conditionText: '1 сданная контрольная',
    check: (p) => Object.values(p.examResults || {}).some((e) => e.grade >= 3),
  },
  {
    id: 'exam-five',
    title: 'Отличник UspehCode',
    description: 'Сдал любую контрольную работу на «5»!',
    icon: '🏅',
    color: '#DCDCAA',
    conditionText: 'Контрольная на 5',
    check: (p) => Object.values(p.examResults || {}).some((e) => e.grade === 5),
  },
  {
    id: 'exam-sprinter',
    title: 'Молниеносный ум',
    description: 'Сдал контрольную на 4 или 5 быстрее половины отведённого времени!',
    icon: '⚡',
    color: '#CE9178',
    conditionText: 'Контрольная за <50% времени',
    check: (p) =>
      Object.values(p.examResults || {}).some(
        (e) => e.grade >= 4 && e.timeSpentSeconds <= e.durationSeconds / 2
      ),
  },
  {
    id: 'exam-all',
    title: 'Магистр Экзаменов',
    description: 'Успешно сдал все 8 контрольных работ курса!',
    icon: '🎖️',
    color: '#C586C0',
    conditionText: 'Все 8 контрольных (оценка ≥3)',
    check: (p, _t, modules) =>
      modules.every((m) => (p.examResults?.[m.exam.id]?.grade ?? 0) >= 3),
  },

  // Мастерство отдельных модулей (25-28)
  {
    id: 'mod1-master',
    title: 'Мастер print()',
    description: 'Решил все 16 задач Модуля 1',
    icon: '🖥️',
    color: '#9CDCFE',
    conditionText: 'Все задачи Модуля 1',
    check: (p, _t, modules) => isModuleTasksDone(p, modules, 'm1'),
  },
  {
    id: 'mod3-master',
    title: 'Властелин Чисел',
    description: 'Решил все 16 задач Модуля 3 (Математика)',
    icon: '🔢',
    color: '#4EC9B0',
    conditionText: 'Все задачи Модуля 3',
    check: (p, _t, modules) => isModuleTasksDone(p, modules, 'm3'),
  },
  {
    id: 'mod5-master',
    title: 'Повелитель Циклов',
    description: 'Решил все 16 задач Модуля 5 (for)',
    icon: '🔁',
    color: '#DCDCAA',
    conditionText: 'Все задачи Модуля 5',
    check: (p, _t, modules) => isModuleTasksDone(p, modules, 'm5'),
  },
  {
    id: 'mod8-master',
    title: 'Архитектор Функций',
    description: 'Решил все 16 задач Модуля 8 (def и словари)',
    icon: '🚀',
    color: '#C586C0',
    conditionText: 'Все задачи Модуля 8',
    check: (p, _t, modules) => isModuleTasksDone(p, modules, 'm8'),
  },

  // Опыт и серии (29-32)
  {
    id: 'xp-500',
    title: '500 XP!',
    description: 'Набрал 500 очков опыта',
    icon: '💎',
    color: '#9CDCFE',
    conditionText: '500 XP',
    check: (p) => p.xp >= 500,
  },
  {
    id: 'xp-2000',
    title: '2000 XP — Профи!',
    description: 'Набрал 2000 очков опыта',
    icon: '💠',
    color: '#007ACC',
    conditionText: '2000 XP',
    check: (p) => p.xp >= 2000,
  },
  {
    id: 'streak-3',
    title: 'Стабильный кодер',
    description: 'Занимался 3 дня подряд',
    icon: '🔥',
    color: '#F44747',
    conditionText: '3 дня подряд',
    check: (p) => p.streakDays >= 3,
  },
  {
    id: 'streak-7',
    title: 'Неделя без перерыва!',
    description: 'Занимался 7 дней подряд!',
    icon: '🌋',
    color: '#CE9178',
    conditionText: '7 дней подряд',
    check: (p) => p.streakDays >= 7,
  },

  // Особые достижения за задачи со звёздочкой ★ (33-35)
  {
    id: 'star-first',
    title: 'Первая Звёздочка ★',
    description: 'Решил свою первую сложную задачу со звёздочкой ★!',
    icon: '⭐',
    color: '#DCDCAA',
    conditionText: '1 задача ★',
    check: (p, tasks) =>
      p.solvedTaskIds.filter((id) => tasks.find((t) => t.id === id)?.isStarred).length >= 1,
  },
  {
    id: 'star-ten',
    title: 'Олимпиадник (10 ★)',
    description: 'Решил 10 сложных задач со звёздочкой ★!',
    icon: '🌠',
    color: '#CE9178',
    conditionText: '10 задач ★',
    check: (p, tasks) =>
      p.solvedTaskIds.filter((id) => tasks.find((t) => t.id === id)?.isStarred).length >= 10,
  },
  {
    id: 'star-twenty-five',
    title: 'Звёздный Гроссмейстер (25 ★)',
    description: 'Решил 25 сложнейших задач со звёздочкой ★!',
    icon: '🌟',
    color: '#C586C0',
    conditionText: '25 задач ★',
    check: (p, tasks) =>
      p.solvedTaskIds.filter((id) => tasks.find((t) => t.id === id)?.isStarred).length >= 25,
  },
  {
    id: 'project-architect',
    title: 'Архитектор Проектов 🛠️',
    description: 'Выполнил все 4 итоговых проекта в Модуле 9!',
    icon: '🛠️',
    color: '#4EC9B0',
    conditionText: 'Все 4 проекта Модуля 9',
    check: (p, _t, modules) => isModuleTasksDone(p, modules, 'm9'),
  },
  {
    id: 'course-zero-master',
    title: 'Мастер Turtle (Zero)',
    description: 'Решил все задачи курса Zero и создал игру «Побег из Лабиринта»!',
    icon: 'palette',
    color: '#4EC9B0',
    conditionText: 'Все задачи курса Zero',
    check: (p, _t, modules) => {
      const zeroMods = modules.filter((m) => m.courseId === 'zero');
      return zeroMods.length > 0 && zeroMods.every((m) => m.tasks.every((t) => p.solvedTaskIds.includes(t.id)));
    },
  },
  {
    id: 'course-pre-master',
    title: 'Мастер Tkinter (Pre-Beginner)',
    description: 'Решил все задачи курса Pre-Beginner и освоил GUI на Tkinter!',
    icon: 'computer',
    color: '#C586C0',
    conditionText: 'Все задачи курса Pre-Beginner',
    check: (p, _t, modules) => {
      const preMods = modules.filter((m) => m.courseId === 'pre-beginner');
      return preMods.length > 0 && preMods.every((m) => m.tasks.every((t) => p.solvedTaskIds.includes(t.id)));
    },
  },
];
