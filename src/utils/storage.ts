import type { AttemptSummary } from '../types/quiz';

const STORAGE_KEY = 'psycap_quiz_history_v1';
const MAX_HISTORY_ITEMS = 10;

export function loadAttemptHistory(): AttemptSummary[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as AttemptSummary[];
  } catch {
    return [];
  }
}

export function saveAttemptSummary(summary: AttemptSummary): AttemptSummary[] {
  const current = loadAttemptHistory();
  const updated = [summary, ...current].slice(0, MAX_HISTORY_ITEMS);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota/storage errors in restricted browsers
  }
  return updated;
}

export function clearAttemptHistory(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
