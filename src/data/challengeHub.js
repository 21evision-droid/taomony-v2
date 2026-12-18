// ── Challenge Hub Mock Data (Phase 1) ────────────────────────
// The public Challenge hub: a 16-seat table that fills continuously. When a
// table fills, a new one opens — there is always a seat. Each person's 28 days
// run from their own join date. Results publish in real time as each person
// finishes: check-in days always; weight-loss kg only if shared.
//
// Phase 1 is front-end only: the tables below are mock data expressing the
// multi-table model (one filling, one rolling, one archived). The user's own
// join lives in localStorage; real accounts/backend come later.

const JOIN_KEY = 'taomony_challenge_join';
const DAY_MS = 24 * 60 * 60 * 1000;

export const TOTAL_SEATS = 16;
export const TOTAL_DAYS = 28;
export const USERNAME = 'yun.shu';

// The table currently filling (13). `members` are the seats already taken by
// others; the user is appended on top of these when they join.
export const FILLING_TABLE = {
  id: 13,
  members: [
    'qingfeng',
    'mo_xian',
    'riverwalk',
    'quietpine',
    'mei.lin',
    'pinecone',
    'mistwalker',
    'cedar.song',
    'brookfield',
    'oldbridge',
    'northwind',
  ],
};

// The table rolling through its 28 days (12). `completed` are the people who
// have already reached Day 28; the rest are still in progress.
export const ROLLING_TABLE = {
  id: 12,
  completed: [
    { name: 'stonepath', days: 28, kg: -6.0 },
    { name: 'littleowl', days: 28, kg: -4.9 },
    { name: 'fern.gully', days: 28, kg: null },
  ],
};

// Archived tables (all 16 results kept, including unshared weight loss).
export const PAST_TABLES = [
  {
    id: 11,
    rows: [
      { name: 'pinecone', days: 28, kg: -2.1 },
      { name: 'yun.shu', days: 28, kg: -2.8, you: true },
      { name: 'mistwalker', days: 28, kg: null },
      { name: 'cedar.song', days: 22, kg: -4.2 },
      { name: 'brookfield', days: 28, kg: -4.9 },
      { name: 'stonepath', days: 28, kg: -5.6 },
      { name: 'littleowl', days: 16, kg: null },
      { name: 'fern.gully', days: 28, kg: -3.0 },
      { name: 'oldbridge', days: 28, kg: -3.7 },
      { name: 'quietpine', days: 27, kg: -4.4 },
      { name: 'riverwalk', days: 28, kg: null },
      { name: 'mei.lin', days: 28, kg: -5.8 },
      { name: 'qingfeng', days: 21, kg: -2.5 },
      { name: 'mo_xian', days: 28, kg: -3.2 },
      { name: 'northwind', days: 28, kg: null },
      { name: 'teahouse', days: 15, kg: -4.6 },
    ],
  },
  {
    id: 10,
    rows: [
      { name: 'pinecone', days: 28, kg: -2.2 },
      { name: 'yun.shu', days: 28, kg: -2.9 },
      { name: 'mistwalker', days: 28, kg: null },
      { name: 'cedar.song', days: 22, kg: -4.3 },
      { name: 'brookfield', days: 28, kg: -5.0 },
      { name: 'stonepath', days: 28, kg: -5.7 },
      { name: 'littleowl', days: 16, kg: null },
      { name: 'fern.gully', days: 28, kg: -3.1 },
      { name: 'oldbridge', days: 28, kg: -3.8 },
      { name: 'quietpine', days: 27, kg: -4.5 },
      { name: 'riverwalk', days: 28, kg: null },
      { name: 'mei.lin', days: 28, kg: -5.9 },
      { name: 'qingfeng', days: 21, kg: -2.6 },
      { name: 'mo_xian', days: 28, kg: -3.3 },
      { name: 'northwind', days: 28, kg: null },
      { name: 'teahouse', days: 15, kg: -4.7 },
    ],
  },
];

/** The user's stored join, or null when not joined yet. */
export function getJoin() {
  try {
    const raw = localStorage.getItem(JOIN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Join the filling table on a plan. Persisted to localStorage. */
export function joinChallenge(planChoice) {
  const join = {
    tableId: FILLING_TABLE.id,
    planChoice,
    joinedAt: new Date().toISOString(),
  };
  localStorage.setItem(JOIN_KEY, JSON.stringify(join));
  return join;
}

/** Day of 28 for a join (1 on join day), clamped to the 28-day window. */
export function dayOfChallenge(join) {
  if (!join?.joinedAt) return 1;
  const elapsed = Math.floor(
    (Date.now() - new Date(join.joinedAt).getTime()) / DAY_MS
  );
  return Math.min(Math.max(elapsed + 1, 1), TOTAL_DAYS);
}
