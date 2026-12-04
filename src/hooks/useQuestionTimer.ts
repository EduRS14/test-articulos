import { useEffect, useRef, useState } from 'react';

interface UsePhaseTimerOptions {
  /** Total duration in seconds for the current phase. */
  durationSeconds: number;
  /** Whether the countdown is actively running. */
  active: boolean;
  /** Unique key that resets the timer whenever it changes (e.g. `${questionIndex}-${phase}`). */
  phaseKey: string;
  /** Fired once when the timer reaches 0. */
  onComplete: () => void;
}

interface UsePhaseTimerResult {
  remainingMs: number;
  remainingSecondsCeil: number;
  elapsedSeconds: number;
  progressPercent: number;
}

export function usePhaseTimer({
  durationSeconds,
  active,
  phaseKey,
  onComplete,
}: UsePhaseTimerOptions): UsePhaseTimerResult {
  const totalMs = Math.max(0, durationSeconds * 1000);
  const [remainingMs, setRemainingMs] = useState<number>(totalMs);
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    completedRef.current = false;
    setRemainingMs(totalMs);

    if (!active || totalMs <= 0) {
      return;
    }

    const endTime = Date.now() + totalMs;

    const tick = () => {
      const left = Math.max(0, endTime - Date.now());
      setRemainingMs(left);
      if (left <= 0 && !completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
    };

    const intervalId = window.setInterval(tick, 50);
    return () => window.clearInterval(intervalId);
  }, [active, totalMs, phaseKey]);

  const remainingSecondsCeil = Math.ceil(remainingMs / 1000);
  const elapsedSeconds = Number(((totalMs - remainingMs) / 1000).toFixed(1));
  const progressPercent = totalMs > 0 ? Math.max(0, Math.min(100, (remainingMs / totalMs) * 100)) : 0;

  return {
    remainingMs,
    remainingSecondsCeil,
    elapsedSeconds,
    progressPercent,
  };
}
