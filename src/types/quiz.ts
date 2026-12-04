export type OptionId = 'a' | 'b' | 'c' | 'd';

export interface QuestionOption {
  id: OptionId;
  text: string;
}

export interface Question {
  id: string;
  moduleId: number;
  questionNumber: number;
  authors: string;
  articleTitle?: string;
  reference: string;
  question: string;
  options: QuestionOption[];
  correctOptionId: OptionId;
  justification: string;
}

export interface ModuleInfo {
  id: number;
  title: string;
  authors: string;
  reference: string;
}

export type QuizMode = 'timed' | 'untimed';

export type TimedPhase = 'reading' | 'answering' | 'between';

export interface ShuffledOption extends QuestionOption {
  displayLetter: 'A' | 'B' | 'C' | 'D';
}

export interface ActiveQuestion extends Omit<Question, 'options'> {
  options: ShuffledOption[];
}

export type AnswerStatus = 'correct' | 'incorrect' | 'timeout';

export interface AnswerRecord {
  question: ActiveQuestion;
  selectedOptionId: OptionId | null;
  status: AnswerStatus;
  timeSpentSeconds: number;
}

export interface AttemptSummary {
  id: string;
  dateIso: string;
  mode: QuizMode;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  timeoutCount: number;
  percentage: number;
  averageTimeSeconds: number;
}
