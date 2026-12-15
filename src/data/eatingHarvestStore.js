// ── Eating Harvest Store (Phase 1 Mock) ─────────────────────
// Stores Harvest selections per completed cycle tier ('dinner' for now).
// Uses localStorage. Harvest content (prompt + preset options) is curated
// later by the content team (design §13); this store persists only which
// options were selected. The Harvest flow continues into Reflection, so
// there is no submit/Resonance state here.
//
// Phase 2: replace with Supabase table eating_harvest_submissions.

const STORAGE_KEY = 'taomony_eating_harvests';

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

/** Get the selected option ids for a tier (empty array when none). */
export function getHarvest(tier) {
  return read()[tier] || [];
}

/**
 * Toggle a Harvest option id on/off for a tier.
 * Returns the updated option-id array.
 */
export function toggleHarvestOption(tier, optionId) {
  const data = read();
  const current = data[tier] || [];
  const next = current.includes(optionId)
    ? current.filter((id) => id !== optionId)
    : [...current, optionId];
  data[tier] = next;
  write(data);
  return next;
}
