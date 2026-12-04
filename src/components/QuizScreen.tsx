import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Eye,
  Infinity as InfinityIcon,
  LogOut,
  TimerOff,
} from 'lucide-react';
import type { ActiveQuestion, AnswerRecord, OptionId, QuizMode, TimedPhase } from '../types/quiz';
import {
  ANSWERING_SECONDS,
  BETWEEN_SECONDS,
  READING_SECONDS,
} from '../utils/quizEngine';
import { usePhaseTimer } from '../hooks/useQuestionTimer';

interface QuizScreenProps {
  questions: ActiveQuestion[];
  mode: QuizMode;
  onFinish: (answers: AnswerRecord[]) => void;
  onExit: () => void;
}

export function QuizScreen({ questions, mode, onFinish, onExit }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [phase, setPhase] = useState<TimedPhase>(mode === 'timed' ? 'reading' : 'answering');
  const [lastOutcome, setLastOutcome] = useState<'answered' | 'timeout' | null>(null);

  const untimedStartRef = useRef<number>(Date.now());
  const lockedRef = useRef<boolean>(false);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  // Reset per-question untimed timestamp and lock whenever question changes
  useEffect(() => {
    lockedRef.current = false;
    untimedStartRef.current = Date.now();
  }, [currentIndex]);

  const advanceToNextOrFinish = useCallback(
    (nextAnswers: AnswerRecord[]) => {
      if (currentIndex + 1 >= questions.length) {
        onFinish(nextAnswers);
      } else {
        setCurrentIndex((prev) => prev + 1);
        setLastOutcome(null);
        setPhase(mode === 'timed' ? 'reading' : 'answering');
      }
    },
    [currentIndex, questions.length, onFinish, mode]
  );

  // Duration for the active timed phase
  const phaseDuration =
    mode !== 'timed'
      ? 0
      : phase === 'reading'
      ? READING_SECONDS
      : phase === 'answering'
      ? ANSWERING_SECONDS
      : BETWEEN_SECONDS;

  const handlePhaseComplete = useCallback(() => {
    if (mode !== 'timed') return;

    if (phase === 'reading') {
      setPhase('answering');
      return;
    }

    if (phase === 'answering') {
      if (lockedRef.current) return;
      lockedRef.current = true;

      const record: AnswerRecord = {
        question: currentQuestion,
        selectedOptionId: null,
        status: 'timeout',
        timeSpentSeconds: ANSWERING_SECONDS,
      };
      const nextAnswers = [...answers, record];
      setAnswers(nextAnswers);
      setLastOutcome('timeout');

      if (isLastQuestion) {
        onFinish(nextAnswers);
      } else {
        setPhase('between');
      }
      return;
    }

    if (phase === 'between') {
      advanceToNextOrFinish(answers);
    }
  }, [mode, phase, currentQuestion, answers, isLastQuestion, onFinish, advanceToNextOrFinish]);

  const timer = usePhaseTimer({
    durationSeconds: phaseDuration,
    active: mode === 'timed',
    phaseKey: `${currentIndex}-${phase}`,
    onComplete: handlePhaseComplete,
  });

  const handleSelectOption = useCallback(
    (optionId: OptionId) => {
      if (lockedRef.current) return;
      if (mode === 'timed' && phase !== 'answering') return;

      lockedRef.current = true;
      const isCorrect = optionId === currentQuestion.correctOptionId;
      const timeSpent =
        mode === 'timed'
          ? Math.max(0.2, timer.elapsedSeconds)
          : Number(((Date.now() - untimedStartRef.current) / 1000).toFixed(1));

      const record: AnswerRecord = {
        question: currentQuestion,
        selectedOptionId: optionId,
        status: isCorrect ? 'correct' : 'incorrect',
        timeSpentSeconds: timeSpent,
      };

      const nextAnswers = [...answers, record];
      setAnswers(nextAnswers);
      setLastOutcome('answered');

      if (mode === 'timed') {
        if (isLastQuestion) {
          onFinish(nextAnswers);
        } else {
          setPhase('between');
        }
      } else {
        advanceToNextOrFinish(nextAnswers);
      }
    },
    [
      mode,
      phase,
      currentQuestion,
      timer.elapsedSeconds,
      answers,
      isLastQuestion,
      onFinish,
      advanceToNextOrFinish,
    ]
  );

  // Keyboard shortcuts: A-D or 1-4 when options are visible
  useEffect(() => {
    const canAnswer = mode === 'untimed' || phase === 'answering';
    if (!canAnswer) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      const map: Record<string, number> = {
        '1': 0,
        a: 0,
        '2': 1,
        b: 1,
        '3': 2,
        c: 2,
        '4': 3,
        d: 3,
      };
      const idx = map[key];
      if (idx !== undefined && currentQuestion.options[idx]) {
        e.preventDefault();
        handleSelectOption(currentQuestion.options[idx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, phase, currentQuestion, handleSelectOption]);

  const handleExitClick = () => {
    if (window.confirm('¿Deseas abandonar este intento? Se perderá el progreso actual.')) {
      onExit();
    }
  };

  const overallProgress = ((currentIndex + (phase === 'between' ? 1 : 0)) / questions.length) * 100;

  const timerTone =
    phase === 'answering'
      ? timer.remainingSecondsCeil <= 5
        ? 'is-danger'
        : timer.remainingSecondsCeil <= 10
        ? 'is-warning'
        : 'is-normal'
      : 'is-reading';

  return (
    <div className="page-shell">
      <header className="quiz-topbar">
        <div className="container quiz-topbar-inner">
          <div className="quiz-progress-meta">
            <span className="progress-counter">
              Pregunta <strong>{currentIndex + 1}</strong> de {questions.length}
            </span>
            <span className="mode-pill">
              {mode === 'timed' ? (
                <>
                  <Clock size={13} aria-hidden="true" />
                  <span>Cronometrado</span>
                </>
              ) : (
                <>
                  <InfinityIcon size={13} aria-hidden="true" />
                  <span>Sin cronómetro</span>
                </>
              )}
            </span>
          </div>

          <button type="button" className="btn btn-ghost btn-sm" onClick={handleExitClick}>
            <LogOut size={15} aria-hidden="true" />
            <span>Salir</span>
          </button>
        </div>

        <div
          className="overall-progress-track"
          role="progressbar"
          aria-label="Progreso del test"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={questions.length}
        >
          <div className="overall-progress-fill" style={{ width: `${overallProgress}%` }} />
        </div>
      </header>

      <main className="container quiz-main">
        {mode === 'timed' && phase === 'between' ? (
          <section className="between-card" aria-live="polite">
            <div className={`between-icon ${lastOutcome === 'timeout' ? 'is-timeout' : 'is-saved'}`}>
              {lastOutcome === 'timeout' ? (
                <TimerOff size={32} aria-hidden="true" />
              ) : (
                <Bookmark size={30} aria-hidden="true" />
              )}
            </div>

            <h1 className="between-title">
              {lastOutcome === 'timeout'
                ? 'Tiempo agotado en esta pregunta'
                : 'Respuesta registrada'}
            </h1>
            <p className="between-subtitle">
              {lastOutcome === 'timeout'
                ? 'Se marcó como no respondida. Podrás ver la respuesta correcta y su justificación al finalizar el test.'
                : 'Toma un breve respiro antes de la siguiente pregunta.'}
            </p>

            <div className="between-countdown">
              <span>
                Siguiente pregunta ({currentIndex + 2}/{questions.length}) en{' '}
                <strong>{timer.remainingSecondsCeil}s</strong>
              </span>
              <div className="phase-bar-track">
                <div
                  className="phase-bar-fill is-between"
                  style={{ width: `${timer.progressPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => advanceToNextOrFinish(answers)}
            >
              <span>Continuar ahora</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </section>
        ) : (
          <article className="question-card">
            <div className="question-card-top">
              <div className="article-source-box">
                <div className="article-source-label">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Pregunta del artículo</span>
                </div>
                <p className="article-source-title">“{currentQuestion.articleTitle}”</p>
                <span className="article-source-authors">
                  {currentQuestion.authors} · Módulo {currentQuestion.moduleId}
                </span>
              </div>

              {mode === 'timed' && (
                <div className={`timer-badge ${timerTone}`} aria-live="off">
                  {phase === 'reading' ? (
                    <>
                      <Eye size={16} aria-hidden="true" />
                      <span>Lectura: {timer.remainingSecondsCeil}s</span>
                    </>
                  ) : (
                    <>
                      <Clock size={16} aria-hidden="true" />
                      <span>{timer.remainingSecondsCeil}s</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {mode === 'timed' && (
              <div className="phase-bar-track" aria-hidden="true">
                <div
                  className={`phase-bar-fill ${timerTone}`}
                  style={{ width: `${timer.progressPercent}%` }}
                />
              </div>
            )}

            <h1 className="question-stem">{currentQuestion.question}</h1>

            {mode === 'timed' && phase === 'reading' ? (
              <div className="reading-notice" role="status" aria-live="polite">
                <Eye size={20} aria-hidden="true" />
                <div>
                  <strong>Lee el enunciado con atención</strong>
                  <p>
                    Las opciones de respuesta aparecerán en{' '}
                    <strong>{timer.remainingSecondsCeil}s</strong> y entonces comenzarán los{' '}
                    {ANSWERING_SECONDS} segundos del cronómetro.
                  </p>
                </div>
              </div>
            ) : (
              <div className="options-stack">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="option-btn"
                    onClick={() => handleSelectOption(opt.id)}
                  >
                    <span className="option-letter" aria-hidden="true">
                      {opt.displayLetter}
                    </span>
                    <span className="option-text">{opt.text}</span>
                  </button>
                ))}
                <p className="keyboard-hint">
                  Atajo de teclado: presiona <kbd>A</kbd>–<kbd>D</kbd> o <kbd>1</kbd>–<kbd>4</kbd>{' '}
                  para responder.
                </p>
              </div>
            )}
          </article>
        )}
      </main>
    </div>
  );
}
