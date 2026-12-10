export type TaskCategory = 'math' | 'strings' | 'logic' | 'art' | 'games';

export interface TheoryExample {
  title: string;
  code: string;
  explanation?: string;
}

export interface TheorySection {
  id: string;
  title: string;
  summary: string;
  content: string[];
  cheatSheet?: { code: string; meaning: string }[];
  example: TheoryExample;
  tip?: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: TaskCategory;
  xp: number;
}

export interface TaskTestCase {
  stdin: string; // lines separated by \n fed into input()
  expectedStdout: string;
}

export interface CodingTask {
  id: string;
  moduleId: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  isStarred?: boolean;
  category: TaskCategory;
  isMath: boolean;
  xp: number;
  description: string;
  sampleInput?: string;
  expectedOutputExample: string;
  starterCode: string;
  hints: string[];
  testMode: 'stdout' | 'python' | 'io';
  expectedStdout?: string;
  testCode?: string;
  testCases?: TaskTestCase[];
  solutionCode: string;
}

export interface ModuleExam {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  durationMinutes: number;
  xpReward: number;
  questions: QuizQuestion[];
  tasks: CodingTask[];
}

export interface ExamTaskSubmission {
  code: string;
  passed: boolean;
  stdout: string;
}

export interface ExamAttemptRecord {
  completedAt: string;
  score: number;
  maxScore: number;
  percent: number;
  grade: 2 | 3 | 4 | 5;
  timeSpentSeconds: number;
  durationSeconds: number;
  timedOut: boolean;
  quizAnswers?: Record<string, number>;
  taskSubmissions?: Record<string, ExamTaskSubmission>;
}

export interface LearningModule {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  accentColor: string;
  theory: TheorySection[];
  quizzes: QuizQuestion[];
  tasks: CodingTask[];
  exam: ModuleExam;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  type: 'theory' | 'quiz' | 'task' | 'exam' | 'achievement' | 'playground' | 'admin';
  title: string;
  xpGained: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  pin?: string;
  createdAt: string;
  lastActiveDate: string; // YYYY-MM-DD
  streakDays: number;
  xp: number;
  completedTheoryIds: string[];
  solvedQuizIds: string[];
  quizAttempts: number;
  quizCorrectFirstTry: number;
  solvedTaskIds: string[];
  codeRuns: number;
  savedCode: Record<string, string>;
  examResults: Record<string, ExamAttemptRecord>; // examId -> latest/best attempt
  examRetakeAllowed?: Record<string, boolean>; // examId -> teacher unlocked retake
  examHistory: (ExamAttemptRecord & { examId: string; moduleTitle: string })[];
  unlockedAchievements: string[];
  activityLog: ActivityLogItem[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  conditionText: string;
  check: (profile: StudentProfile, allTasks: CodingTask[], modules: LearningModule[]) => boolean;
}

export interface PlaygroundTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'module'; moduleId: string; tab?: 'theory' | 'quizzes' | 'tasks' | 'exam'; itemId?: string }
  | { page: 'all-tasks' }
  | { page: 'all-quizzes' }
  | { page: 'playground' }
  | { page: 'cabinet' }
  | { page: 'admin' };
