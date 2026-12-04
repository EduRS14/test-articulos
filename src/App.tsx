import { useState } from 'react';
import { MODULES, QUESTION_BANK } from './data';
import { StartScreen } from './components/StartScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import type { ActiveQuestion, AnswerRecord, AttemptSummary, QuizMode } from './types/quiz';
import { buildAttemptSummary, generateRandomQuiz, QUIZ_LENGTH } from './utils/quizEngine';
import { clearAttemptHistory, loadAttemptHistory, saveAttemptSummary } from './utils/storage';

type Screen = 'start' | 'quiz' | 'results';

export function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [selectedMode, setSelectedMode] = useState<QuizMode>('timed');
  const [activeQuestions, setActiveQuestions] = useState<ActiveQuestion[]>([]);
  const [attemptAnswers, setAttemptAnswers] = useState<AnswerRecord[]>([]);
  const [attemptSummary, setAttemptSummary] = useState<AttemptSummary | null>(null);
  const [history, setHistory] = useState<AttemptSummary[]>(() => loadAttemptHistory());
  const [quizSessionId, setQuizSessionId] = useState(0);

  const startNewQuiz = (modeToUse: QuizMode = selectedMode) => {
    const freshQuestions = generateRandomQuiz(QUESTION_BANK, QUIZ_LENGTH);
    setActiveQuestions(freshQuestions);
    setAttemptAnswers([]);
    setAttemptSummary(null);
    setQuizSessionId((prev) => prev + 1);
    setSelectedMode(modeToUse);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishQuiz = (answers: AnswerRecord[]) => {
    const summary = buildAttemptSummary(answers, selectedMode);
    const updatedHistory = saveAttemptSummary(summary);
    setAttemptAnswers(answers);
    setAttemptSummary(summary);
    setHistory(updatedHistory);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    clearAttemptHistory();
    setHistory([]);
  };

  if (screen === 'quiz' && activeQuestions.length > 0) {
    return (
      <QuizScreen
        key={quizSessionId}
        questions={activeQuestions}
        mode={selectedMode}
        onFinish={handleFinishQuiz}
        onExit={() => setScreen('start')}
      />
    );
  }

  if (screen === 'results' && attemptSummary) {
    return (
      <ResultsScreen
        answers={attemptAnswers}
        summary={attemptSummary}
        onRetrySameMode={() => startNewQuiz(selectedMode)}
        onBackToStart={() => setScreen('start')}
      />
    );
  }

  return (
    <StartScreen
      totalBankQuestions={QUESTION_BANK.length}
      totalModules={MODULES.length}
      selectedMode={selectedMode}
      onSelectMode={setSelectedMode}
      onStartQuiz={() => startNewQuiz(selectedMode)}
      history={history}
      onClearHistory={handleClearHistory}
    />
  );
}

export default App;
