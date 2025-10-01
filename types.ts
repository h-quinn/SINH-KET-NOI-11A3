
export interface LessonSection {
  title: string;
  content: string[];
}

export interface Lesson {
  id: number;
  title: string;
  sections: {
    concept: LessonSection;
    mechanism: LessonSection;
    application: LessonSection;
  };
}

export interface CrosswordClue {
  clue: string;
  answer: string;
  position: [number, number];
  direction: 'across' | 'down';
}

export interface CrosswordData {
  rows: number;
  cols: number;
  clues: CrosswordClue[];
  mainKeywordPosition: { col: number; letters: number[] };
}

export interface MCQQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface FillInQuestion {
  type: 'true-false' | 'fill-blank';
  question: string;
  answer: string | boolean;
  explanation?: string;
}

export interface GameData {
  8: CrosswordData;
  9: MCQQuestion[];
  10: FillInQuestion[];
}

export interface ReportData {
  lessonId: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracy: number;
  feedback: string;
}

export type View = 
  | 'home'
  | 'lesson8' | 'game8' | 'report8'
  | 'lesson9' | 'game9' | 'report9'
  | 'lesson10' | 'game10' | 'report10'
  | 'summary';
