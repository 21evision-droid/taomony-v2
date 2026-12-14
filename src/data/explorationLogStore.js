// ── Exploration Log Store (Phase 1) ─────────────────────────
// Local persistence for the interactive exploration flows.
//
// Two responsibilities, held under one localStorage key:
//   1. cards   — the daily pacing memory behind the "3 a day" soft limit
//      (how many sentences a card claimed today + whether "Keep going anyway"
//      was chosen; both reset at local midnight)
//   2. entries — the append-only record of finished explorations
//      (journey, title, completion date, claimed sentences, sentence↔reply pairs)
//
// Storage shape: { cards: { "journeyId:order": {day, claimedToday, bypassed} },
//                  entries: [ ...records ] }
// A legacy flat shape (cards only, no entries array) is migrated in place.

const STORAGE_KEY = 'taomony_learning_exploration_log';
export const DAILY_LIMIT = 3;

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function cardKey(journeyId, order) {
  return `${journeyId}:${order}`;
}

// Phase 1 restructure: the single 'embrace-your-nature' journey's four
// explorations became four separate challenges. Map old order → new slug.
const LEGACY_JOURNEY_MAP = {
  'embrace-your-nature': {
    1: 'self-acceptance',
    2: 'perfectionism',
    3: 'identity',
    4: 'personal-transformation',
  },
};

function migrateLegacyJourneys(data) {
  let changed = false;

  if (Array.isArray(data.entries)) {
    data.entries = data.entries.map((entry) => {
      const map = LEGACY_JOURNEY_MAP[entry.journeyId];
      if (map && map[entry.order]) {
        changed = true;
        return { ...entry, journeyId: map[entry.order], order: 1 };
      }
      return entry;
    });
  }

  const nextCards = {};
  for (const [key, value] of Object.entries(data.cards || {})) {
    const [journeyId, orderStr] = key.split(':');
    const map = LEGACY_JOURNEY_MAP[journeyId];
    const order = Number(orderStr);
    if (map && map[order]) {
      changed = true;
      nextCards[`${map[order]}:1`] = value;
    } else {
      nextCards[key] = value;
    }
  }
  data.cards = nextCards;

  return changed;
}

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cards: {}, entries: [] };
    const data = JSON.parse(raw);
    // Legacy flat shape (cards only, no entries) migrates in place too.
    const result = Array.isArray(data.entries)
      ? { cards: data.cards || {}, entries: data.entries }
      : { cards: data, entries: [] };
    if (migrateLegacyJourneys(result)) {
      write(result);
    }
    return result;
  } catch {
    return { cards: {}, entries: [] };
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ── Daily pacing (cards) ─────────────────────────────────────

/**
 * Per-card state for today, resetting stale entries at local midnight.
 * Returns { day, claimedToday, bypassed }.
 */
export function getDailyClaimState(journeyId, order) {
  const key = cardKey(journeyId, order);
  const stored = read().cards[key];
  const today = todayKey();
  if (!stored || stored.day !== today) {
    return { day: today, claimedToday: 0, bypassed: false };
  }
  return stored;
}

function saveDailyClaimState(journeyId, order, state) {
  const data = read();
  data.cards[cardKey(journeyId, order)] = state;
  write(data);
}

/** Add `count` claimed sentences to today's tally for a card. */
export function recordDailyClaims(journeyId, order, count) {
  const state = getDailyClaimState(journeyId, order);
  state.claimedToday += count;
  saveDailyClaimState(journeyId, order, state);
  return state;
}

/** Remember that the user chose "Keep going anyway" today. */
export function setDailyBypass(journeyId, order) {
  const state = getDailyClaimState(journeyId, order);
  state.bypassed = true;
  saveDailyClaimState(journeyId, order, state);
  return state;
}

// ── Finished-exploration records (entries) ───────────────────

/**
 * Append a finished-exploration record. Records are append-only —
 * redoing an exploration adds a new record and never overwrites an old one.
 * Returns the appended record.
 */
export function appendExplorationRecord(record) {
  const data = read();
  data.entries.push(record);
  write(data);
  return record;
}

/**
 * All finished-exploration records for a journey, newest first.
 */
export function getExplorationRecords(journeyId) {
  return read()
    .entries.filter((e) => e.journeyId === journeyId)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
}

/**
 * Every finished-exploration record across all journeys, newest first.
 */
export function getAllExplorationRecords() {
  return read()
    .entries.slice()
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
}
