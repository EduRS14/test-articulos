import type {
  ActiveQuestion,
  AnswerRecord,
  AttemptSummary,
  Question,
  QuizMode,
  ShuffledOption,
} from '../types/quiz';

export const QUIZ_LENGTH = 15;
export const READING_SECONDS = 5;
export const ANSWERING_SECONDS = 30;
export const BETWEEN_SECONDS = 4;

const DISPLAY_LETTERS: ReadonlyArray<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

/**
 * Fisher-Yates unbiased shuffle returning a new array.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates a fresh quiz of `count` unique random questions from the full bank,
 * shuffling both the question selection and the 4 answer options per question.
 */
export function generateRandomQuiz(
  bank: readonly Question[],
  count: number = QUIZ_LENGTH
): ActiveQuestion[] {
  const selected = shuffleArray(bank).slice(0, Math.min(count, bank.length));

  return selected.map((q) => {
    const shuffledOptions: ShuffledOption[] = shuffleArray(q.options).map((opt, idx) => ({
      ...opt,
      displayLetter: DISPLAY_LETTERS[idx],
    }));

    return {
      ...q,
      options: shuffledOptions,
    };
  });
}

export function buildAttemptSummary(
  answers: readonly AnswerRecord[],
  mode: QuizMode
): AttemptSummary {
  const totalQuestions = answers.length;
  const correctCount = answers.filter((a) => a.status === 'correct').length;
  const timeoutCount = answers.filter((a) => a.status === 'timeout').length;
  const incorrectCount = answers.filter((a) => a.status === 'incorrect').length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const totalTime = answers.reduce((acc, a) => acc + a.timeSpentSeconds, 0);
  const averageTimeSeconds =
    totalQuestions > 0 ? Number((totalTime / totalQuestions).toFixed(1)) : 0;

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    dateIso: new Date().toISOString(),
    mode,
    totalQuestions,
    correctCount,
    incorrectCount,
    timeoutCount,
    percentage,
    averageTimeSeconds,
  };
}
