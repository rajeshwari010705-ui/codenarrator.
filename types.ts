
export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export enum Style {
  KIDS = 'Kids',
  FUNNY = 'Funny',
  PROFESSIONAL = 'Professional'
}

export enum Role {
  TEACHER = 'Teacher',
  MANAGER = 'Manager',
  CHILD = 'Child',
  ROBOT = 'Robot'
}

export enum Language {
  ENGLISH = 'English',
  TAMIL = 'Tamil'
}

export interface CodeAnalysis {
  difficulty: Difficulty;
  summary: string;
  variables: Array<{ name: string; value: string }>;
  constructs: string[];
  story: string;
  lineByLine: Array<{ line: number; code: string; explanation: string }>;
  whatIf: string;
  failureAnalysis: string;
  visualLogic: Array<{ type: 'storage' | 'decision' | 'loop' | 'output'; description: string }>;
}

export interface AppState {
  code: string;
  style: Style;
  role: Role;
  language: Language;
  analysis: CodeAnalysis | null;
  isAnalyzing: boolean;
  error: string | null;
}
