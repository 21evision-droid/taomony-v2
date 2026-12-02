// ── Eating Attempt Store (Phase 1 Mock) ─────────────────────
// Dinner + Breakfast+Dinner sub-module cycle engine. Uses localStorage
// (Phase 1); the API shape maps directly to Supabase tables later:
//   eating_cycles / eating_cycle_weeks / eating_week_checkins.
//
// Cycle model (docs/EATING_MODULE_SPEC.md §6):
//   - 28-day cycle = 4 natural weeks (Mon–Sun)
//   - A cycle starts only on a Monday
//   - One active cycle at a time (across both tiers)
//   - One active week at a time; each week needs MIN_CHECKINS (6) full days
//   - A missed week restarts anchored to the following Monday
//   - 4 completed weeks → cycle complete → Harvest → Reflection
//
// Tiers:
//   - 'dinner':            one root vegetable per day
//   - 'breakfast-dinner':  leafy veg + milk/soy + lunch + root veg + drink
//     (unlocked after ≥1 completed dinner cycle)
//   - 'advanced':           breakfast-dinner + Tao Soup + three daily habits
//     (unlocked after ≥1 completed breakfast-dinner cycle)
//
// checkins[dayIndex] shape:
//   dinner:            { rootVeg, staple } (Mon) or
//                      { status: 'practiced' | 'skipped' } (Tue–Sun)
//   breakfast-dinner:  { leafyVeg, milk, rootVeg, staple } (Mon) or
//                      { status: 'practiced' | 'skipped' } (Tue–Sun)
//   advanced:           { leafyVeg, milk, rootVeg, staple, soup } (Mon) or
//                      { status: 'practiced' | 'skipped' } (Tue–Sun)

import {
  WEEKS_PER_CYCLE,
  MIN_CHECKINS,
  DEFAULT_LEAFY_VEGETABLE,
} from './eatingMock';

const STORAGE_KEY = 'taomony_eating_cycles';
const DAY_MS = 24 * 60 * 60 * 1000;

export const DINNER_TIER = 'dinner';
export const BREAKFAST_DINNER_TIER = 'breakfast-dinner';
export const ADVANCED_TIER = 'advanced';
const TIERS = [DINNER_TIER, BREAKFAST_DINNER_TIER, ADVANCED_TIER];

// Development flag: while false, Breakfast+Dinner is NOT gated behind a
// completed Dinner cycle (so the module can be tested before it ships).
// Flip to true to re-enable the unlock rule.
export const BREAKFAST_DINNER_GATED = false;

// Development flag: while false, Advanced is NOT gated behind a completed
// Breakfast+Dinner cycle. Flip to true to re-enable the unlock rule.
export const ADVANCED_GATED = false;

// ── Internal helpers ────────────────────────────────────────

function empty() {
  return { cycles: [] };
}

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : empty();
    if (!Array.isArray(data.cycles)) data.cycles = [];
    const rolled = autoRollover(data);
    const normalized = normalize(data);
    if (rolled || normalized) write(data);
    return data;
  } catch {
    return empty();
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Migrate pre-tier checkins ({ dayIndex: 'vegId' }) to object form and stamp
// the tier on legacy cycles.
function normalize(data) {
  let changed = false;
  data.cycles.forEach((cycle) => {
    if (cycle.tier == null) {
      cycle.tier = DINNER_TIER;
      changed = true;
    }
    const weeks = [cycle.currentWeek, ...(cycle.weeks || [])].filter(Boolean);
    weeks.forEach((week) => {
      if (!week.checkins) return;
      const next = {};
      Object.entries(week.checkins).forEach(([k, v]) => {
        if (typeof v === 'string') {
          next[k] = { rootVeg: v };
          changed = true;
        } else {
          next[k] = v;
        }
      });
      week.checkins = next;
    });
  });
  return changed;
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

function findActiveCycle(data, tier) {
  for (let i = data.cycles.length - 1; i >= 0; i -= 1) {
    const c = data.cycles[i];
    if (c.status === 'active' && (!tier || c.tier === tier)) return c;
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

// ── Public API ──────────────────────────────────────────────

/** The active (in-progress) cycle — optionally filtered to one tier. */
export function getActiveCycle(tier) {
  return findActiveCycle(read(), tier);
}

/** The most recent completed cycle — optionally filtered to one tier. */
export function getLastCompletedCycle(tier) {
  const data = read();
  for (let i = data.cycles.length - 1; i >= 0; i -= 1) {
    const c = data.cycles[i];
    if (c.status === 'completed' && (!tier || c.tier === tier)) return c;
  }
  return null;
}

/** Number of completed cycles — optionally filtered to one tier. */
export function getCompletedCycleCount(tier) {
  return read().cycles.filter(
    (c) => c.status === 'completed' && (!tier || c.tier === tier)
  ).length;
}

/**
 * Begin a new cycle. Only allowed on a Monday (design §6), one active cycle
 * at a time, and breakfast-dinner additionally requires ≥1 completed dinner
 * cycle. Returns `{ ok: true, cycle }` or `{ ok: false, reason }`.
 */
export function startCycle(tier = DINNER_TIER) {
  if (!isMondayToday()) return { ok: false, reason: 'not_monday' };
  const data = read();
  if (findActiveCycle(data)) return { ok: false, reason: 'already_active' };
  if (!TIERS.includes(tier)) return { ok: false, reason: 'invalid_tier' };
  const dinnerDone = data.cycles.some(
    (c) => c.status === 'completed' && c.tier === DINNER_TIER
  );
  if (tier === BREAKFAST_DINNER_TIER && BREAKFAST_DINNER_GATED && !dinnerDone) {
    return { ok: false, reason: 'locked' };
  }
  const bfDone = data.cycles.some(
    (c) => c.status === 'completed' && c.tier === BREAKFAST_DINNER_TIER
  );
  if (tier === ADVANCED_TIER && ADVANCED_GATED && !bfDone) {
    return { ok: false, reason: 'locked' };
  }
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
  write(data);
  return { ok: true, cycle };
}

/**
 * Set a single-select field on a day. Tapping the chosen value clears the
 * field; tapping a different value when one is set is blocked
 * ('already_selected'); `validate` may add a further hard block.
 * Returns `{ ok: true, cycle }` or `{ ok: false, reason, cycle }`.
 */
function setDayField(dayIndex, field, value, validate) {
  const data = read();
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { ok: false, reason: 'no_active_cycle', cycle: null };
  }
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
    return { ok: false, reason: 'invalid_day', cycle };
  }
  const checkins = cycle.currentWeek.checkins;
  const day = checkins[dayIndex] || {};
  const current = day[field];

  if (current === value) {
    delete day[field];
    cycle.currentWeek.checkins = dropEmptyDay(checkins, dayIndex, day);
    write(data);
    return { ok: true, cycle };
  }
  if (current) {
    return { ok: false, reason: 'already_selected', cycle };
  }
  if (validate) {
    const block = validate({ dayIndex, checkins, value });
    if (block) return { ok: false, reason: block.reason, cycle };
  }
  cycle.currentWeek.checkins = {
    ...checkins,
    [dayIndex]: { ...day, [field]: value },
  };
  write(data);
  return { ok: true, cycle };
}

/** Drop a day entry once its last field has been cleared. */
function dropEmptyDay(checkins, dayIndex, day) {
  const next = { ...checkins };
  if (Object.keys(day).length === 0) delete next[dayIndex];
  else next[dayIndex] = day;
  return next;
}

/**
 * Root vegetable (Dinner tier, and the Dinner section of breakfast-dinner).
 * One per day.
 */
export function setVegetable(dayIndex, vegetableId) {
  return setDayField(dayIndex, 'rootVeg', vegetableId);
}

/** Staple (Bread or Oatmeal / Other Whole Grains) — one per day. */
export function setStaple(dayIndex, stapleId) {
  return setDayField(dayIndex, 'staple', stapleId);
}

/** Leafy vegetable (breakfast) — dropdown single-select, always replaces. */
export function setLeafyVegetable(dayIndex, vegetableId) {
  const data = read();
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { ok: false, reason: 'no_active_cycle', cycle: null };
  }
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
    return { ok: false, reason: 'invalid_day', cycle };
  }
  const checkins = cycle.currentWeek.checkins;
  const day = { ...(checkins[dayIndex] || {}) };
  day.leafyVeg = vegetableId;
  cycle.currentWeek.checkins = { ...checkins, [dayIndex]: day };
  write(data);
  return { ok: true, cycle };
}

/** Milk or soy milk (breakfast) — must differ from the previous day. */
export function setMilk(dayIndex, milkId) {
  return setDayField(dayIndex, 'milk', milkId, ({ dayIndex, checkins, value }) => {
    if (dayIndex === 0) return null; // Monday has no previous day
    return checkins[dayIndex - 1]?.milk === value
      ? { reason: 'milk_consecutive' }
      : null;
  });
}

/**
 * Tao Soup (Advanced, dinner) — dropdown single-select, always replaces.
 * The same combination may not be used in two consecutive natural weeks:
 * if the most recent completed week used it on any day, it is blocked this
 * week ('soup_week_repeat').
 */
export function setSoup(dayIndex, soupId) {
  const data = read();
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { ok: false, reason: 'no_active_cycle', cycle: null };
  }
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
    return { ok: false, reason: 'invalid_day', cycle };
  }
  const prevWeek = cycle.weeks[cycle.weeks.length - 1];
  const usedLastWeek =
    prevWeek &&
    Object.values(prevWeek.checkins).some((d) => d?.soup === soupId);
  if (usedLastWeek) {
    return { ok: false, reason: 'soup_week_repeat', cycle };
  }
  const checkins = cycle.currentWeek.checkins;
  const day = { ...(checkins[dayIndex] || {}) };
  day.soup = soupId;
  cycle.currentWeek.checkins = { ...checkins, [dayIndex]: day };
  write(data);
  return { ok: true, cycle };
}

/**
 * Dinner day status (Practiced / Skipped) — used Tue–Sun where the vegetable
 * detail is collapsed to a binary check-in. Passing the same status again
 * clears the day; a different status replaces it. Practiced counts toward the
 * weekly minimum; Skipped does not.
 */
export function setDayStatus(dayIndex, status) {
  const data = read();
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { ok: false, reason: 'no_active_cycle', cycle: null };
  }
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
    return { ok: false, reason: 'invalid_day', cycle };
  }
  if (!['practiced', 'skipped'].includes(status)) {
    return { ok: false, reason: 'invalid_status', cycle };
  }
  const checkins = cycle.currentWeek.checkins;
  const day = { ...(checkins[dayIndex] || {}) };
  if (day.status === status) delete day.status;
  else day.status = status;
  cycle.currentWeek.checkins = dropEmptyDay(checkins, dayIndex, day);
  write(data);
  return { ok: true, cycle };
}

/**
 * Submit the current week (weekly check-in). ≥ MIN_CHECKINS full days
 * completes the week; fewer fails it and restarts anchored to the next
 * Monday. Returns `{ result: 'week_completed' | 'cycle_completed' |
 * 'week_failed' | 'no_active_cycle', cycle }`.
 */
export function submitWeek() {
  const data = read();
  const cycle = findActiveCycle(data);
  if (!cycle || !cycle.currentWeek) {
    return { result: 'no_active_cycle', cycle: null };
  }

  const week = cycle.currentWeek;
  const checkedCount = fullDayCount(cycle);

  if (checkedCount < MIN_CHECKINS) {
    week.anchorMonday = addDays(week.anchorMonday, 7);
    week.checkins = {};
    write(data);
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
    write(data);
    return { result: 'cycle_completed', cycle };
  }

  cycle.currentWeek = {
    weekNumber: cycle.weeks.length + 1,
    anchorMonday: addDays(week.anchorMonday, 7),
    checkins: {},
  };
  write(data);
  return { result: 'week_completed', cycle };
}

/** Days in the current week that satisfy that tier's full-day requirement. */
function fullDayCount(cycle) {
  const isBf = cycle.tier === BREAKFAST_DINNER_TIER;
  const isAdv = cycle.tier === ADVANCED_TIER;
  return Object.values(cycle.currentWeek.checkins).filter((day) => {
    if (isAdv) {
      return isAdvancedPracticed(day);
    }
    if (isBf) {
      return isBreakfastDinnerPracticed(day);
    }
    return isDinnerPracticed(day);
  }).length;
}

/** A dinner day counts when its staple and vegetable are both set, or it is
 * marked Practiced. */
function isDinnerPracticed(day) {
  return (day.rootVeg && day.staple) || day.status === 'practiced';
}

/** Practiced day count for the dinner tier (weekly progress display). */
export function dinnerPracticedCount(week) {
  return Object.values(week.checkins).filter(isDinnerPracticed).length;
}

/** A breakfast-dinner day counts when its Monday plan is complete, or it is
 * marked Practiced (Tue–Sun). */
function isBreakfastDinnerPracticed(day) {
  return (
    (day.leafyVeg || DEFAULT_LEAFY_VEGETABLE) &&
    day.milk &&
    day.rootVeg &&
    day.staple
  ) || day.status === 'practiced';
}

/** Practiced day count for the breakfast-dinner tier (weekly progress). */
export function breakfastDinnerPracticedCount(week) {
  return Object.values(week.checkins).filter(isBreakfastDinnerPracticed).length;
}

/** An advanced day counts when its Monday plan is complete (base breakfast +
 * dinner and Tao Soup), or it is marked Practiced (Tue–Sun). Moderation,
 * Awareness, and Rhythm are fixed required practices, so they do not gate the
 * day. */
function isAdvancedPracticed(day) {
  return (
    (day.leafyVeg || DEFAULT_LEAFY_VEGETABLE) &&
    day.milk &&
    day.rootVeg &&
    day.staple &&
    day.soup
  ) || day.status === 'practiced';
}

/** Practiced day count for the advanced tier (weekly progress). */
export function advancedPracticedCount(week) {
  return Object.values(week.checkins).filter(isAdvancedPracticed).length;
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
