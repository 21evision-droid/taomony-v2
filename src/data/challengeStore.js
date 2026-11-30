// ── Challenge Store (Phase 1 Mock) ──────────────────────────
// The Challenge is a single 28-day run on one of our two plans (Plan A/B).
// Self-contained (does not reuse eatingStore's tier engine); it only checks
// eatingStore for exclusivity (one active practice at a time).
//
// Run shape:
//   {
//     id, planChoice ('A'|'B'), startedAt,
//     phase: 'active' | 'result' | 'review',
//     currentWeek: { weekNumber, anchorMonday, checkins } | null,
//     weeks: [ { weekNumber, anchorMonday, completedAt, checkins } ],
//     result, status, closedAt, reflection
//   }
// checkins[dayIndex] = { [itemId]: true } — a day is "checked in" when it has
// at least one item toggled (the 6-day rule uses this).

import { WEEKS_PER_CYCLE, MIN_CHECKINS } from './eatingMock';
import { getActiveCycle as getActiveEatingCycle } from './eatingStore';
import { checklistFor } from './challengeMock';

const STORAGE_KEY = 'taomony_challenge_runs';
// Bump whenever the plan checklist item IDs change. On mismatch, any
// in-progress run is dropped so the user restarts from the new checklist.
const CHALLENGE_VERSION = 1;
const DAY_MS = 24 * 60 * 60 * 1000;

// ── Local date helpers (self-contained) ─────────────────────

function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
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

function toMondayKey(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const offset = (d.getDay() + 6) % 7; // 0 = Monday
  d.setDate(d.getDate() - offset);
  return dateKey(d);
}

function isMondayToday() {
  return new Date().getDay() === 1;
}

// ── Persistence ─────────────────────────────────────────────

function empty() {
  return { active: null, history: [], version: CHALLENGE_VERSION };
}

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : empty();
    if (!data || typeof data !== 'object') return empty();

    // Stale checklist format: drop the in-progress run (its item IDs no longer
    // match the plan) and let the user restart. Completed history is kept — it
    // only renders the plan name and result, which are unaffected.
    if (data.version !== CHALLENGE_VERSION) {
      const fresh = empty();
      if (Array.isArray(data.history)) fresh.history = data.history;
      write(fresh);
      return fresh;
    }

    if (data.active && autoRollover(data.active)) write(data);
    if (!Array.isArray(data.history)) data.history = [];
    return data;
  } catch {
    return empty();
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Once a run's open week Sunday has fully passed, the week was missed → move
// its anchor to the following Monday and clear its check-ins (mirrors the
// eating module's missed-week behaviour).
function autoRollover(run) {
  if (!run.currentWeek) return false;
  const now = todayKey();
  let changed = false;
  while (addDays(run.currentWeek.anchorMonday, 7) <= now) {
    run.currentWeek.anchorMonday = addDays(run.currentWeek.anchorMonday, 7);
    run.currentWeek.checkins = {};
    changed = true;
  }
  return changed;
}

// ── Public API ──────────────────────────────────────────────

/** The active (in-progress) run, or null. */
export function getActiveRun() {
  return read().active;
}

/** Completed runs, newest first. */
export function getCompletedRuns() {
  return [...read().history].reverse();
}

/**
 * Begin a Challenge run. Monday-gated, one run at a time, and blocked while a
 * normal eating cycle is active. Returns `{ ok: true, run }` or `{ ok, reason }`.
 */
export function startChallenge(planChoice) {
  if (!isMondayToday()) return { ok: false, reason: 'not_monday' };
  const data = read();
  if (data.active) return { ok: false, reason: 'already_active' };
  if (getActiveEatingCycle()) return { ok: false, reason: 'eating_active' };
  if (planChoice !== 'A' && planChoice !== 'B') {
    return { ok: false, reason: 'invalid_plan' };
  }
  const run = {
    id: `challenge-${Date.now()}`,
    planChoice,
    startedAt: new Date().toISOString(),
    phase: 'active',
    currentWeek: {
      weekNumber: 1,
      anchorMonday: toMondayKey(new Date()),
      checkins: {},
    },
    weeks: [],
    result: null,
    status: 'active',
    closedAt: null,
    reflection: null,
  };
  data.active = run;
  write(data);
  return { ok: true, run };
}

/** Toggle a checklist item on/off for a day of the current week. */
export function toggleItem(dayIndex, itemId) {
  const data = read();
  const run = data.active;
  if (!run || !run.currentWeek) return { ok: false, reason: 'no_active_run' };
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
    return { ok: false, reason: 'invalid_day' };
  }
  const plan = checklistFor(run.planChoice);
  const siblings = singleSelectSiblings(plan, itemId);
  const checkins = run.currentWeek.checkins;
  const day = { ...(checkins[dayIndex] || {}) };
  if (siblings) {
    // Single-select group: clear its siblings, then set (or unset) this item.
    const wasChecked = !!day[itemId];
    siblings.forEach((id) => delete day[id]);
    if (!wasChecked) day[itemId] = true;
  } else if (day[itemId]) {
    delete day[itemId];
  } else {
    day[itemId] = true;
  }
  run.currentWeek.checkins = { ...checkins, [dayIndex]: day };
  write(data);
  return { ok: true, run };
}

// A group with a `label` is single-select; an empty-label group is a boolean
// toggle. Returns the sibling item ids for a single-select item, else null.
function singleSelectSiblings(plan, itemId) {
  for (const section of plan.sections) {
    for (const group of section.groups) {
      if (group.label && group.items.some((it) => it.id === itemId)) {
        return group.items.map((it) => it.id);
      }
    }
  }
  return null;
}

/** Number of days in the current week with at least one item checked. */
export function checkedDayCount(run) {
  if (!run?.currentWeek) return 0;
  return Object.values(run.currentWeek.checkins).filter(
    (day) => day && Object.keys(day).length > 0
  ).length;
}

/**
 * Submit the current week. ≥ MIN_CHECKINS checked days completes the week;
 * fewer fails it and restarts on the following Monday. On the 4th completed
 * week the phase moves to the cycle-end result checklist.
 */
export function submitWeek() {
  const data = read();
  const run = data.active;
  if (!run || !run.currentWeek) return { result: 'no_active_run', run: null };

  const week = run.currentWeek;
  const checked = checkedDayCount(run);

  if (checked < MIN_CHECKINS) {
    week.anchorMonday = addDays(week.anchorMonday, 7);
    week.checkins = {};
    write(data);
    return { result: 'week_failed', run };
  }

  run.weeks.push({
    weekNumber: week.weekNumber,
    anchorMonday: week.anchorMonday,
    completedAt: new Date().toISOString(),
    checkins: { ...week.checkins },
  });

  if (run.weeks.length >= WEEKS_PER_CYCLE) {
    run.currentWeek = null;
    run.phase = 'result';
    write(data);
    return { result: 'cycle_completed', run };
  }

  run.currentWeek = {
    weekNumber: run.weeks.length + 1,
    anchorMonday: addDays(week.anchorMonday, 7),
    checkins: {},
  };
  write(data);
  return { result: 'week_completed', run };
}

/**
 * Save the cycle-end result checklist, then move to the review phase.
 */
export function saveResultChecklist(result) {
  const data = read();
  const run = data.active;
  if (!run) return { ok: false, reason: 'no_active_run' };
  if (run.phase !== 'result') return { ok: false, reason: 'wrong_phase' };

  run.result = result;
  run.phase = 'review';
  run.currentWeek = null;

  write(data);
  return { ok: true, run };
}

/**
 * Close the completed Challenge (after the comparison + reflection): move the
 * run to history. `reflection` is the optional free-text reflection.
 */
export function closeChallenge(reflection = null) {
  const data = read();
  const run = data.active;
  if (!run || run.phase !== 'review') return { ok: false, reason: 'wrong_phase' };
  run.reflection = reflection;
  run.status = 'completed';
  run.closedAt = new Date().toISOString();
  data.history.push(run);
  data.active = null;
  write(data);
  return { ok: true, run };
}

// ── Date helpers (UI) ───────────────────────────────────────

/** The Monday on/after today — the earliest day a run may start. */
export function nextStartableMonday() {
  const d = parseKey(toMondayKey(new Date()));
  if (!isMondayToday()) d.setDate(d.getDate() + 7);
  return dateKey(d);
}

/** True when a week whose anchor is `anchorMonday` has actually begun. */
export function isWeekOpen(anchorMonday) {
  return anchorMonday <= todayKey();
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
