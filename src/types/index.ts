export type CourseId = 'zero' | 'pre-beginner' | 'beginner';

export interface CourseDef {
  id: CourseId;
  title: string;
  shortTitle: string;
  badge: string;
  subtitle: string;
  description: string;
  icon: string;
  accentColor: string;
}

export type TaskCategory = 'math' | 'strings' | 'logic' | 'art' | 'games';

export interface TurtleSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width: number;
}

export interface TurtlePolygon {
  points: [number, number][];
  fillColor: string;
}

export interface TurtleDot {
  x: number;
  y: number;
  size: number;
  color: string;
}

export interface TurtleText {
  x: number;
  y: number;
  text: string;
  color: string;
  align: string;
  fontSize: number;
}

export interface TurtleStamp {
  x: number;
  y: number;
  heading: number;
  shape: string;
  color: string;
  sizeX: number;
  sizeY: number;
}

export interface TurtleActor {
  id: number;
  x: number;
  y: number;
  heading: number;
  shape: string;
  penColor: string;
  fillColor: string;
  visible: boolean;
  sizeX: number;
  sizeY: number;
}

export interface TurtleState {
  active: boolean;
  width: number;
  height: number;
  bgColor: string;
  title: string;
  segments: TurtleSegment[];
  polygons: TurtlePolygon[];
  dots: TurtleDot[];
  texts: TurtleText[];
  stamps: TurtleStamp[];
  turtles: TurtleActor[];
  keyBindings: string[];
}

export interface TkCanvasItem {
  id: number;
  kind: 'rectangle' | 'oval' | 'line' | 'text' | 'polygon';
  coords: number[];
  fill?: string;
  outline?: string;
  width?: number;
  text?: string;
  font?: string;
}

export interface TkWidgetNode {
  id: string;
  kind: string;
  parentId: string | null;
  layout?: {
    manager: 'pack' | 'grid' | 'place';
    side?: string;
    row?: number;
    column?: number;
    columnspan?: number;
    padx?: number;
    pady?: number;
    x?: number;
    y?: number;
    fill?: string;
    anchor?: string;
  };
  props: Record<string, unknown>;
  hasCommand?: boolean;
  canvasItems?: TkCanvasItem[];
}

export interface TkMessageBox {
  kind: 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export interface TkinterState {
  active: boolean;
  title: string;
  width: number;
  height: number;
  bg: string;
  widgets: TkWidgetNode[];
  messageBoxes: TkMessageBox[];
}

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
  runtime?: 'console' | 'turtle' | 'tkinter';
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
  courseId?: CourseId;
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
  courseId?: CourseId;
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
