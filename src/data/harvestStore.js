// ── Harvest Selection Store (Phase 1 Mock) ──────────────────
// Stores the user's selected Harvest phrases per journey.
// Uses localStorage for persistence across page refreshes.
//
// Data shape: { [journeyId]: [optionId, ...] }
//
// Harvest content (prompt + preset phrases) is curated later by the
// product/content team — this store only persists WHICH options the
// user selected, never the phrases themselves.
//
// Phase 2: replace with a Supabase table.

const STORAGE_KEY = 'taomony_learning_harvests';

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/** Get the selected Harvest option ids for a journey (array). */
export function getHarvestSelection(journeyId) {
  return read()[journeyId] || [];
}

/**
 * Toggle a Harvest option id on/off for a journey.
 * Returns the updated array of selected option ids.
 */
export function toggleHarvestOption(journeyId, optionId) {
  const data = read();
  const current = data[journeyId] || [];
  const next = current.includes(optionId)
    ? current.filter((id) => id !== optionId)
    : [...current, optionId];
  data[journeyId] = next;
  write(data);
  return next;
}
