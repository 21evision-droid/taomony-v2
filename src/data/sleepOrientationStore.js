// ── Sleep Orientation Store (Phase 1 Mock) ─────────────────
// One-time gate for the Sleep module. Opening the Orientation flashcard
// deck (the single collapsible card) latches `completed: true` permanently —
// reopening never resets it. Stored separately from the cycle records so the
// practice history is untouched.
//
// Phase 2: replace with a Supabase table (sleep_orientation_progress).

const STORAGE_KEY = 'taomony_sleep_orientation';

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    return JSON.parse(raw).completed === true;
  } catch {
    return false;
  }
}

/** Whether Orientation has been completed (permanent once true). */
export function isOrientationComplete() {
  return read();
}

/** Mark Orientation complete. Idempotent; latches permanently. */
export function markOrientationComplete() {
  if (read()) return true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed: true }));
  return true;
}
