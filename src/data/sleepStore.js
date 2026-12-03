// ── Sleep Attempt Store (Phase 1 Mock) ─────────────────────
// Sleep cycle engine for Basic and Advanced. Uses localStorage (Phase 1);
// the API shape maps directly to Supabase tables later:
//   sleep_cycles / sleep_cycle_weeks / sleep_week_checkins.
//
// Cycle model (mirrors Eating, docs/EATING_MODULE_SPEC.md §6):
//   - 28-day cycle = 4 natural weeks (Mon–Sun)
//   - A cycle starts only on a Monday
//   - One active cycle at a time (per tier)
//   - One active week at a time; each week needs MIN_CHECKINS (5) checked-in days
//   - A missed week restarts anchored to the following Monday
//   - 4 completed weeks → cycle complete → Harvest → Reflection
//
// Tiers ('basic' | 'advanced') are stored in SEPARATE localStorage keys so
// Basic and Advanced keep independent records and may each run one active
// cycle simultaneously.
//
// checkins[dayIndex] is a single status string:
//   'practiced' | 'partly' | 'skipped' (absent = not recorded)
// A day counts toward the weekly minimum when its status is Practiced or
// Partly Practiced (CHECKED_IN_STATUSES).

import { WEEKS_PER_CYCLE, MIN_CHECKINS, CHECKED_IN_STATUSES } from './sleepMock';

const DAY_MS = 24 * 60 * 60 * 1000;

export const BASIC_TIER = 'basic';
export const ADVANCED_TIER = 'advanced';

const STORAGE_KEYS = {
  [BASIC_TIER]: 'taomony_sleep_cycles_v2',
  [ADVANCED_TIER]: 'taomony_sleep_cycles_v2_advanced',
};

// ── Internal helpers ────────────────────────────────────────

function empty() {
  return { cycles: [] };
}

function read(tier) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[tier]);
    const data = raw ? JSON.parse(raw) : empty();
    if (!Array.isArray(data.cycles)) data.cycles = [];
    const rolled = autoRollover(data);
    if (rolled) write(tier, data);
    return data;
  } catch {
    return empty();
  }
}

function write(tier, data) {
  localStorage.setItem(STORAGE_KEYS[tier], JSON.stringify(data));
}

/** Monday of a given date (local time), as a 'YYYY-MM-DD' key. */
function toMondayKey(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const offset = (d.getDay() + 6) % 7; // 0 = Monday
  d.setDate(d.getDate() - offset);
  return dateKey(d);
}

function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(key, n) {
  const d = parseKey(key);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}

function todayKey() {
  return dateKey(new Date());
}

function isMondayToday() {
  return new Date().getDay() === 1;
}

function findActiveCycle(data) {
  for (let i = data.cycles.length - 1; i >= 0; i -= 1) {
    const c = data.cycles[i];
    if (c.status === 'active') return c;
  }
  return null;
}

// Auto-rollover: once the open week's Sunday has fully passed, the week was
// missed → restart it anchored to the following Monday (design §6.2). The
// user discovers the miss at their next check-in, not via a daily nag.
function autoRollover(data) {
  const now = todayKey();
  let changed = false;
  data.cycles.forEach((cycle) => {
    if (cycle.status !== 'active' || !cycle.currentWeek) return;
    while (addDays(cycle.currentWeek.anchorMonday, 7) <= now) {
      cycle.currentWeek.anchorMonday = addDays(
        cycle.currentWeek.anchorMonday,
        7
      );
      cycle.currentWeek.checkins = {};
      changed = true;
    }
  });
  return changed;
}

// ── Public API (tier-scoped) ────────────────────────────────

/** The active (in-progress) cycle for a tier. */
export function getActiveCycle(tier) {
  return findActiveCycle(read(tier));
}

/** The most recent completed cycle for a tier. */
export function getLastCompletedCycle(tier) {
  const data = read(tier);
  for (let i = data.cycles.length - 1; i >= 0; i -= 1) {
    const c = data.cycles[i];
    if (c.status === 'completed') return c;
  }
  return null;
}

/** Number of completed cycles for a tier. */
export function getCompletedCycleCount(tier) {
  return read(tier).cycles.filter((c) => c.status === 'completed').length;
}

/**
 * Begin a new cycle for a tier. Only allowed on a Monday (design §6) and one
 * active cycle per tier. Returns `{ ok: true, cycle }` or
 * `{ ok: false, reason }`.
 */
export function startCycle(tier) {
  if (!isMondayToday()) return { ok: false, reason: 'not_monday' };
  const data = read(tier);
  if (findActiveCycle(data)) return { ok: false, reason: 'already_active' };
  const cycle = {
    id: `cycle-${Date.now()}`,
    number: data.cycles.length + 1,
    tier,
    startedAt: new Date().toISOString(),
    status: 'active',
    closedAt: null,
    weeks: [], // completed weeks, oldest first
    currentWeek: {
      weekNumber: 1,
      anchorMonday: toMondayKey(new Date()),
      checkins: {},
    },
  };
  data.cycles.push(cycle);
  write(tier, data);
  return { ok: true, cycle };
}

/**
 * Set a day's overall status. Passing the same status again clears the day
 * back to unrecorded. Returns `{ ok: true, cycle }` or
 * `{ ok: false, reason, cycle }`.
 */
export function setDayStatus(tier, dayIndex, status) {
  const data = read(tier);
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { ok: false, reason: 'no_active_cycle', cycle: null };
  }
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
    return { ok: false, reason: 'invalid_day', cycle };
  }
  if (!CHECKED_IN_STATUSES.includes(status) && status !== 'skipped') {
    return { ok: false, reason: 'invalid_status', cycle };
  }

  const checkins = cycle.currentWeek.checkins;
  if (checkins[dayIndex] === status) {
    delete checkins[dayIndex];
  } else {
    checkins[dayIndex] = status;
  }
  write(tier, data);
  return { ok: true, cycle };
}

/**
 * Submit the current week (weekly check-in). ≥ MIN_CHECKINS checked-in days
 * completes the week; fewer fails it and restarts anchored to the next
 * Monday. Returns `{ result: 'week_completed' | 'cycle_completed' |
 * 'week_failed' | 'no_active_cycle', cycle }`.
 */
export function submitWeek(tier) {
  const data = read(tier);
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { result: 'no_active_cycle', cycle: null };
  }

  const week = cycle.currentWeek;
  const checkedCount = checkedInDayCount(cycle);

  if (checkedCount < MIN_CHECKINS) {
    week.anchorMonday = addDays(week.anchorMonday, 7);
    week.checkins = {};
    write(tier, data);
    return { result: 'week_failed', cycle };
  }

  cycle.weeks.push({
    weekNumber: week.weekNumber,
    anchorMonday: week.anchorMonday,
    completedAt: new Date().toISOString(),
    checkins: { ...week.checkins },
  });

  if (cycle.weeks.length >= WEEKS_PER_CYCLE) {
    cycle.status = 'completed';
    cycle.closedAt = new Date().toISOString();
    cycle.currentWeek = null;
    write(tier, data);
    return { result: 'cycle_completed', cycle };
  }

  cycle.currentWeek = {
    weekNumber: cycle.weeks.length + 1,
    anchorMonday: addDays(week.anchorMonday, 7),
    checkins: {},
  };
  write(tier, data);
  return { result: 'week_completed', cycle };
}

/** Days in the current week marked Practiced or Partly Practiced. */
function checkedInDayCount(cycle) {
  return Object.values(cycle.currentWeek.checkins).filter((status) =>
    CHECKED_IN_STATUSES.includes(status)
  ).length;
}

// ── Date helpers (UI) ───────────────────────────────────────

/** The Monday on/after today — the earliest day a cycle may start. */
export function nextStartableMonday() {
  const d = parseKey(toMondayKey(new Date()));
  if (!isMondayToday()) d.setDate(d.getDate() + 7);
  return dateKey(d);
}

/** True when the cycle's current week has actually begun (anchor reached). */
export function isCurrentWeekOpen(cycle) {
  if (!cycle?.currentWeek) return false;
  return cycle.currentWeek.anchorMonday <= todayKey();
}

/** Day index (0=Mon … 6=Sun) of today within a week, or -1 when outside. */
export function dayIndexForToday(anchorMonday) {
  const start = parseKey(anchorMonday);
  const now = parseKey(todayKey());
  const diff = Math.round((now - start) / DAY_MS);
  return diff >= 0 && diff < 7 ? diff : -1;
}

/** 'YYYY-MM-DD' key of the given day index (0=Mon … 6=Sun) within a week. */
export function dayKeyAt(anchorMonday, dayIndex) {
  return addDays(anchorMonday, dayIndex);
}

/** 'YYYY-MM-DD' → 'Mon, Sep 28' (en-US, short). */
export function formatDateKey(key) {
  return parseKey(key).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}
