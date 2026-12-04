import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Home,
  RotateCcw,
  TimerOff,
  XCircle,
} from 'lucide-react';
import type { AnswerRecord, AttemptSummary } from '../types/quiz';

interface ResultsScreenProps {
  answers: AnswerRecord[];
  summary: AttemptSummary;
  onRetrySameMode: () => void;
  onBackToStart: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'correct';

function getFeedbackMessage(percentage: number): { title: string; subtitle: string; tone: string } {
  if (percentage >= 90) {
    return {
      title: '¡Excelente dominio!',
      subtitle: 'Demuestras un conocimiento sobresaliente de las fuentes científicas.',
      tone: 'is-good',
    };
  }
  if (percentage >= 70) {
    return {
      title: '¡Buen resultado!',
      subtitle: 'Tienes una base sólida; revisa las preguntas falladas para pulir detalles.',
      tone: 'is-good',
    };
  }
  if (percentage >= 50) {
    return {
      title: 'Resultado intermedio',
      subtitle: 'Repasa las justificaciones científicas de los módulos con errores e intenta de nuevo.',
      tone: 'is-mid',
    };
  }
  return {
    title: 'Necesitas reforzar el repaso',
    subtitle: 'Usa la revisión detallada inferior para estudiar cada concepto y vuelve a practicar.',
    tone: 'is-low',
  };
}

export function ResultsScreen({
  answers,
  summary,
  onRetrySameMode,
  onBackToStart,
}: ResultsScreenProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const feedback = getFeedbackMessage(summary.percentage);
  const wrongTotal = summary.incorrectCount + summary.timeoutCount;

  const filteredAnswers = useMemo(() => {
    return answers
      .map((record, index) => ({ record, index }))
      .filter(({ record }) => {
        if (filter === 'correct') return record.status === 'correct';
        if (filter === 'wrong') return record.status !== 'correct';
        return true;
      });
  }, [answers, filter]);

  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference * (1 - summary.percentage / 100);

  return (
    <div className="page-shell">
      <main className="container results-layout">
        <section className="results-hero">
          <div className="results-hero-top">
            <div className="score-ring-wrap" aria-label={`Puntaje: ${summary.percentage}%`}>
              <svg className="score-ring" viewBox="0 0 120 120" aria-hidden="true">
                <circle className="score-ring-bg" cx="60" cy="60" r="52" />
                <circle
                  className={`score-ring-fg ${feedback.tone}`}
                  cx="60"
                  cy="60"
                  r="52"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="score-ring-label">
                <span className="score-pct">{summary.percentage}%</span>
                <span className="score-frac">
                  {summary.correctCount}/{summary.totalQuestions}
                </span>
              </div>
            </div>

            <div className="results-summary-copy">
              <div className="eyebrow">
                <Award size={15} aria-hidden="true" />
                <span>
                  Resultado · {summary.mode === 'timed' ? 'Modo Cronometrado' : 'Modo Sin Cronómetro'}
                </span>
              </div>
              <h1 className="results-title">{feedback.title}</h1>
              <p className="results-subtitle">{feedback.subtitle}</p>

              <div className="results-actions">
                <button type="button" className="btn btn-primary" onClick={onRetrySameMode}>
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Nuevo intento aleatorio</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={onBackToStart}>
                  <Home size={16} aria-hidden="true" />
                  <span>Cambiar modo / Inicio</span>
                </button>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-box is-good">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span className="stat-value">{summary.correctCount}</span>
              <span className="stat-label">Correctas</span>
            </div>
            <div className="stat-box is-bad">
              <XCircle size={18} aria-hidden="true" />
              <span className="stat-value">{summary.incorrectCount}</span>
              <span className="stat-label">Incorrectas</span>
            </div>
            <div className="stat-box is-timeout">
              <TimerOff size={18} aria-hidden="true" />
              <span className="stat-value">{summary.timeoutCount}</span>
              <span className="stat-label">Tiempo agotado</span>
            </div>
            <div className="stat-box is-neutral">
              <Clock size={18} aria-hidden="true" />
              <span className="stat-value">{summary.averageTimeSeconds}s</span>
              <span className="stat-label">Promedio / pregunta</span>
            </div>
          </div>
        </section>

        <section className="review-section" aria-labelledby="review-heading">
          <div className="review-header">
            <h2 id="review-heading">Revisión de respuestas</h2>

            <div className="filter-tabs" role="tablist" aria-label="Filtrar revisión">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                Todas ({summary.totalQuestions})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'wrong'}
                className={`filter-tab ${filter === 'wrong' ? 'is-active' : ''}`}
                onClick={() => setFilter('wrong')}
              >
                Falladas ({wrongTotal})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'correct'}
                className={`filter-tab ${filter === 'correct' ? 'is-active' : ''}`}
                onClick={() => setFilter('correct')}
              >
                Correctas ({summary.correctCount})
              </button>
            </div>
          </div>

          {filteredAnswers.length === 0 ? (
            <div className="empty-review">
              No hay preguntas en esta categoría.
            </div>
          ) : (
            <ol className="review-list">
              {filteredAnswers.map(({ record, index }) => {
                const { question, selectedOptionId, status, timeSpentSeconds } = record;
                const correctOpt = question.options.find(
                  (o) => o.id === question.correctOptionId
                );
                const selectedOpt = selectedOptionId
                  ? question.options.find((o) => o.id === selectedOptionId)
                  : null;

                return (
                  <li key={`${question.id}-${index}`} className={`review-card is-${status}`}>
                    <div className="review-card-top">
                      <div className="review-meta-left">
                        <span className="review-num">Pregunta {index + 1}</span>
                        <span className="review-module">
                          Artículo: “{question.articleTitle}” ({question.authors})
                        </span>
                      </div>

                      <div className="review-meta-right">
                        <span className="review-time">{timeSpentSeconds}s</span>
                        <span className={`status-chip is-${status}`}>
                          {status === 'correct' && (
                            <>
                              <CheckCircle2 size={14} aria-hidden="true" />
                              <span>Correcta</span>
                            </>
                          )}
                          {status === 'incorrect' && (
                            <>
                              <XCircle size={14} aria-hidden="true" />
                              <span>Incorrecta</span>
                            </>
                          )}
                          {status === 'timeout' && (
                            <>
                              <TimerOff size={14} aria-hidden="true" />
                              <span>Tiempo agotado</span>
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    <h3 className="review-question">{question.question}</h3>

                    <div className="review-answers">
                      {status !== 'correct' && (
                        <div className="answer-box is-user-wrong">
                          <span className="answer-box-label">Tu respuesta:</span>
                          <p>
                            {selectedOpt
                              ? `${selectedOpt.displayLetter}) ${selectedOpt.text}`
                              : 'No respondiste antes de que se agotaran los 30 segundos.'}
                          </p>
                        </div>
                      )}

                      {correctOpt && (
                        <div className="answer-box is-correct">
                          <span className="answer-box-label">
                            {status === 'correct' ? 'Tu respuesta (Correcta):' : 'Respuesta correcta:'}
                          </span>
                          <p>
                            {correctOpt.displayLetter}) {correctOpt.text}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="justification-box">
                      <div className="justification-title">
                        <BookOpen size={14} aria-hidden="true" />
                        <span>Justificación científica</span>
                      </div>
                      <p>{question.justification}</p>
                      <p className="reference-line">{question.reference}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </main>
    </div>
  );
}
