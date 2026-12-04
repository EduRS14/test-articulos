import { BookOpen, Clock, Infinity as InfinityIcon, Play, RotateCcw, Shuffle, Trash2 } from 'lucide-react';
import type { AttemptSummary, QuizMode } from '../types/quiz';
import {
  ANSWERING_SECONDS,
  BETWEEN_SECONDS,
  QUIZ_LENGTH,
  READING_SECONDS,
} from '../utils/quizEngine';

interface StartScreenProps {
  totalBankQuestions: number;
  totalModules: number;
  selectedMode: QuizMode;
  onSelectMode: (mode: QuizMode) => void;
  onStartQuiz: () => void;
  history: AttemptSummary[];
  onClearHistory: () => void;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function StartScreen({
  totalBankQuestions,
  totalModules,
  selectedMode,
  onSelectMode,
  onStartQuiz,
  history,
  onClearHistory,
}: StartScreenProps) {
  return (
    <div className="page-shell">
      <main className="container start-layout">
        <header className="hero-card">
          <div className="eyebrow">
            <BookOpen size={15} aria-hidden="true" />
            <span>
              Banco de {totalBankQuestions} preguntas · {totalModules} módulos científicos
            </span>
          </div>

          <h1 className="hero-title">
            Test de Práctica: Capital Psicológico, Engagement y Desempeño Laboral
          </h1>

          <p className="hero-subtitle">
            Cada intento selecciona <strong>{QUIZ_LENGTH} preguntas totalmente al azar</strong> de
            las {totalBankQuestions} disponibles y baraja el orden de las 4 alternativas. Al
            finalizar recibirás tu puntaje y la revisión completa con la justificación científica.
          </p>

          <section aria-labelledby="mode-heading" className="mode-section">
            <h2 id="mode-heading" className="section-label">
              Elige el modo de práctica
            </h2>

            <div className="mode-grid" role="radiogroup" aria-labelledby="mode-heading">
              <button
                type="button"
                role="radio"
                aria-checked={selectedMode === 'timed'}
                className={`mode-card ${selectedMode === 'timed' ? 'is-selected' : ''}`}
                onClick={() => onSelectMode('timed')}
              >
                <div className="mode-card-header">
                  <span className="mode-icon mode-icon-timed" aria-hidden="true">
                    <Clock size={20} />
                  </span>
                  <span className="mode-badge">Simulacro</span>
                </div>
                <strong className="mode-title">Modo Cronometrado</strong>
                <p className="mode-desc">
                  Primero tienes <strong>{READING_SECONDS}s para leer la pregunta</strong> sin
                  opciones, luego <strong>{ANSWERING_SECONDS}s para responder</strong> y{' '}
                  <strong>{BETWEEN_SECONDS}s de pausa</strong> entre cada pregunta.
                </p>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={selectedMode === 'untimed'}
                className={`mode-card ${selectedMode === 'untimed' ? 'is-selected' : ''}`}
                onClick={() => onSelectMode('untimed')}
              >
                <div className="mode-card-header">
                  <span className="mode-icon mode-icon-untimed" aria-hidden="true">
                    <InfinityIcon size={20} />
                  </span>
                  <span className="mode-badge">Estudio libre</span>
                </div>
                <strong className="mode-title">Modo Sin Cronómetro</strong>
                <p className="mode-desc">
                  La pregunta y las 4 opciones aparecen de inmediato. Sin límite de tiempo ni pausas
                  forzadas, ideal para repasar a tu propio ritmo.
                </p>
              </button>
            </div>
          </section>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onStartQuiz}>
              <Play size={18} aria-hidden="true" />
              <span>
                Iniciar test ({selectedMode === 'timed' ? 'Cronometrado' : 'Sin cronómetro'})
              </span>
            </button>

            <div className="hero-meta">
              <Shuffle size={15} aria-hidden="true" />
              <span>Preguntas y opciones aleatorias en cada intento</span>
            </div>
          </div>
        </header>

        {history.length > 0 && (
          <section className="history-card" aria-labelledby="history-heading">
            <div className="history-header">
              <div className="history-title-wrap">
                <RotateCcw size={17} aria-hidden="true" />
                <h2 id="history-heading">Intentos recientes</h2>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={onClearHistory}
                aria-label="Borrar historial de intentos"
              >
                <Trash2 size={14} aria-hidden="true" />
                <span>Limpiar</span>
              </button>
            </div>

            <ul className="history-list">
              {history.map((item) => (
                <li key={item.id} className="history-item">
                  <div className="history-main">
                    <span
                      className={`score-pill ${
                        item.percentage >= 80
                          ? 'is-good'
                          : item.percentage >= 60
                          ? 'is-mid'
                          : 'is-low'
                      }`}
                    >
                      {item.correctCount}/{item.totalQuestions} ({item.percentage}%)
                    </span>
                    <span className="history-mode">
                      {item.mode === 'timed' ? 'Cronometrado' : 'Sin cronómetro'}
                    </span>
                  </div>
                  <div className="history-meta">
                    <span>Prom. {item.averageTimeSeconds}s/preg</span>
                    <span>·</span>
                    <time dateTime={item.dateIso}>{formatDate(item.dateIso)}</time>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
