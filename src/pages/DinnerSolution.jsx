// DinnerSolution — Dinner sub-module (weekly task-list check-in).
// Reached from the Eating module onboarding (/tao-weight).
//
// The task-list interface shows a full week of daily panels (Mon–Sun).
// Monday holds the full dinner checklist (Bread + choose one vegetable);
// Tue–Sun collapse to a binary Practiced / Skipped check-in. Monday's
// vegetable choice and a Practiced status both count toward the week.
//
// Flow: no cycle → locked weekly preview + Start (Monday-gated); active
// cycle → editable weekly accordion + weekly submit; completed → Harvest +
// restart options.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, CheckSquare, ChevronDown, CircleOff, Square, X } from 'lucide-react';
import {
  DAY_LABELS,
  VEGETABLES,
  STAPLES,
  WEEKS_PER_CYCLE,
  MIN_CHECKINS,
  getVegetableById,
} from '../data/eatingMock';
import {
  DINNER_TIER,
  dinnerPracticedCount,
  getActiveCycle,
  getLastCompletedCycle,
  startCycle,
  setDayStatus,
  setStaple,
  setVegetable,
  submitWeek,
  nextStartableMonday,
  formatDateKey,
  dayKeyAt,
  isCurrentWeekOpen,
  dayIndexForToday,
} from '../data/eatingStore';
import HarvestSection from '../components/eating/HarvestSection';

const STATUS_ICONS = {
  practiced: CheckCircle2,
  skipped: CircleOff,
};

const STATUS_DOTS = {
  practiced: 'bg-stone-900',
  skipped: 'bg-stone-300',
};

const DINNER_DAY_STATUSES = [
  { id: 'practiced', label: 'Practiced' },
  { id: 'skipped', label: 'Skipped' },
];

// Cycle rules — shown collapsed inside "How it works".
const HOW_IT_WORKS = [
  'Root vegetables only.',
  'A staple every evening — bread, or oatmeal / other whole grains',
  'Zero seasoning',
  'Weekly check-in — at least 6 of 7 days',
  '4 weeks, Monday to Sunday',
  'A missed week restarts the following Monday',
  'Finish all 4 weeks to unlock Harvest & Reflection',
];

export default function DinnerSolution() {
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);

  const active = getActiveCycle(DINNER_TIER);
  const lastCompleted = getLastCompletedCycle(DINNER_TIER);
  const [error, setError] = useState(null);

  // ── Cycle completed ────────────────────────────────────────
  if (!active && lastCompleted) {
    return (
      <CompletedView
        onRestart={() => {
          const res = startCycle(DINNER_TIER);
          if (!res.ok) setError('A new cycle starts on Monday.');
          else setError(null);
          refresh();
        }}
        error={error}
      />
    );
  }

  // ── Nothing started yet ────────────────────────────────────
  if (!active) {
    return (
      <IntroView
        onStart={() => {
          startCycle(DINNER_TIER);
          refresh();
        }}
      />
    );
  }

  // ── Active cycle ───────────────────────────────────────────
  const week = active.currentWeek;
  const checkedCount = dinnerPracticedCount(week);
  const weekOpen = isCurrentWeekOpen(active);
  const todayIndex = dayIndexForToday(week.anchorMonday);

  const handleToggleVeg = (dayIndex, vegId) => {
    const res = setVegetable(dayIndex, vegId);
    if (!res.ok) {
      if (res.reason === 'already_selected') {
        setError(
          'You can only choose one vegetable per day. Tap the selected one again to change it.'
        );
      }
    } else {
      setError(null);
    }
    refresh();
  };

  const handleToggleStaple = (dayIndex, stapleId) => {
    const res = setStaple(dayIndex, stapleId);
    if (!res.ok) {
      if (res.reason === 'already_selected') {
        setError(
          'You can only choose one staple per day. Tap the selected one again to change it.'
        );
      }
    } else {
      setError(null);
    }
    refresh();
  };

  const handleSetStatus = (dayIndex, status) => {
    setDayStatus(dayIndex, status);
    setError(null);
    refresh();
  };

  const handleSubmit = () => {
    const res = submitWeek();
    if (res.result === 'cycle_completed' || res.result === 'week_completed') {
      setError(null);
    } else {
      setError(`This week needs at least ${MIN_CHECKINS} practiced days.`);
    }
    refresh();
  };

  return (
    <div className="flex flex-col min-h-full px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <Header
        title="Dinner"
        subtitle="A staple + one vegetable a day, zero seasoning."
      />

      {/* Week header */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-base text-stone-900">
            Week {week.weekNumber} of {WEEKS_PER_CYCLE}
          </h3>
          <span className="text-stone-400 text-xs">
            {checkedCount}/{MIN_CHECKINS} min
          </span>
        </div>
        <p className="text-stone-500 text-xs">
          {weekOpen
            ? `Week of ${formatDateKey(week.anchorMonday)}`
            : `Begins ${formatDateKey(week.anchorMonday)}`}
        </p>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {!weekOpen ? (
        <div className="bg-white rounded-xl p-5 border border-stone-100 shadow-sm text-center">
          <p className="text-stone-500 text-sm">
            Week {week.weekNumber} begins on{' '}
            <span className="font-medium text-stone-800">
              {formatDateKey(week.anchorMonday)}
            </span>
            .
          </p>
          <p className="text-stone-400 text-xs mt-2">
            The next week always starts on a Monday.
          </p>
        </div>
      ) : (
        <WeekAccordion
          key={week.anchorMonday}
          anchorMonday={week.anchorMonday}
          checkins={week.checkins}
          todayIndex={todayIndex}
          editable
          onToggleStaple={handleToggleStaple}
          onToggleVeg={handleToggleVeg}
          onSetStatus={handleSetStatus}
        />
      )}

      {weekOpen && (
        <>
          <button
            onClick={handleSubmit}
            disabled={checkedCount < MIN_CHECKINS}
            className="mt-4 w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Complete Week Check-in
          </button>
          <p className="text-stone-400 text-xs text-center mt-2">
            {checkedCount < MIN_CHECKINS
              ? `Practice at least ${MIN_CHECKINS} days to complete this week.`
              : 'Submitting early locks in this week; the next begins Monday.'}
          </p>
        </>
      )}

      {/* Harvest — always visible; read-only until a cycle is completed */}
      <HarvestSection tier={DINNER_TIER} disabled={!lastCompleted} />
    </div>
  );
}

// ── Header ───────────────────────────────────────────────────

function Header({ title, subtitle }) {
  return (
    <div className="mt-4 mb-6 text-center">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
        Boring Recipes
      </p>
      <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-2">
        {title}
      </h1>
      {subtitle && (
        <p className="text-stone-500 text-sm leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

// ── Weekly task-list accordion ───────────────────────────────

function WeekAccordion({
  anchorMonday,
  checkins,
  todayIndex,
  editable,
  onToggleStaple,
  onToggleVeg,
  onSetStatus,
}) {
  // Monday (day 0) is open by default; only one day is open at a time.
  const [openDay, setOpenDay] = useState(0);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-[20px] border border-stone-200/60 overflow-hidden">
      {DAY_LABELS.map((label, i) => {
        const date = formatDateKey(dayKeyAt(anchorMonday, i));
        const vegId = checkins?.[i]?.rootVeg;
        const stapleId = checkins?.[i]?.staple;
        const status = checkins?.[i]?.status;
        const isOpen = openDay === i;
        const isToday = i === todayIndex;
        const isMonday = i === 0;
        // Only today and earlier days are editable; future days are read-only.
        const dayEditable = editable && i <= todayIndex;

        return (
          <DayPanel
            key={label}
            label={label}
            date={date}
            vegId={vegId}
            stapleId={stapleId}
            status={status}
            isOpen={isOpen}
            isToday={isToday}
            isMonday={isMonday}
            dayIndex={i}
            editable={dayEditable}
            onToggle={() => setOpenDay(isOpen ? null : i)}
            onToggleStaple={onToggleStaple}
            onToggleVeg={onToggleVeg}
            onSetStatus={onSetStatus}
          />
        );
      })}
    </div>
  );
}

function DayPanel({
  label,
  date,
  vegId,
  stapleId,
  status,
  isOpen,
  isToday,
  isMonday,
  dayIndex,
  editable,
  onToggle,
  onToggleStaple,
  onToggleVeg,
  onSetStatus,
}) {
  // Monday records the chosen vegetable; Tue–Sun record a single Practiced /
  // Skipped status for that same dinner.

  return (
    <div className="border-b border-stone-200/60 last:border-b-0">
      {/* Day header */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-4 py-3 cursor-pointer"
      >
        <span className="text-xs font-semibold text-stone-700 w-9 text-left">
          {label}
        </span>
        <span className="text-xs text-stone-400">{date}</span>
        {isToday && (
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-stone-900 text-white">
            Today
          </span>
        )}
        <span className="ml-auto flex items-center gap-1.5">
          {isMonday ? (
            vegId && (
              <span className="text-[10px] text-stone-400">
                {getVegetableById(vegId)?.title}
              </span>
            )
          ) : (
            status && (
              <span className={`size-2 rounded-full ${STATUS_DOTS[status]}`} />
            )
          )}
          <ChevronDown
            size={16}
            className={`text-stone-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </span>
      </button>

      {/* Day content */}
      {isOpen && (
        <div className="px-4 pb-4 border-t border-stone-100 pt-3">
          {isMonday ? (
            <DinnerChecklist
              vegId={vegId}
              stapleId={stapleId}
              editable={editable}
              onToggleStaple={(staple) => onToggleStaple?.(dayIndex, staple)}
              onToggleVeg={(veg) => onToggleVeg?.(dayIndex, veg)}
            />
          ) : (
            <>
              <p className="text-xs text-stone-400 mb-3">
                Same as Monday&rsquo;s Dinner Solution
              </p>
              <DayStatusPicker
                value={status}
                editable={editable}
                onChange={(s) => onSetStatus?.(dayIndex, s)}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ── The dinner checklist (Monday's interactive check-in) ─────

function DinnerChecklist({ vegId, stapleId, editable, onToggleStaple, onToggleVeg }) {
  return (
    <div>
      {/* Staple — choose one (required every day) */}
      <div className="flex flex-col gap-1">
        {STAPLES.map((staple) => {
          const checked = stapleId === staple.id;
          return (
            <button
              key={staple.id}
              type="button"
              disabled={!editable}
              onClick={() => onToggleStaple?.(staple.id)}
              className={`w-full flex items-center gap-3 py-1.5 text-left ${
                editable
                  ? 'cursor-pointer'
                  : 'cursor-not-allowed opacity-60'
              }`}
            >
              {checked ? (
                <CheckSquare size={18} className="text-stone-900 shrink-0" />
              ) : (
                <Square size={18} className="text-stone-400 shrink-0" />
              )}
              <span className="text-base leading-none">{staple.emoji}</span>
              <span className="text-sm text-stone-700">{staple.title}</span>
            </button>
          );
        })}
      </div>

      {/* Cooking method — steam, boil, or raw (required) */}
      <p className="text-[11px] text-stone-400 py-1">Cooking method</p>
      <div className="flex items-center gap-3 py-1.5">
        <CheckSquare size={18} className="text-stone-900 shrink-0" />
        <span className="text-base leading-none">🍲</span>
        <span className="text-sm text-stone-700">Steam, Boil, or Raw</span>
        <span className="ml-auto text-[10px] font-medium uppercase tracking-wider text-stone-400">
          Required
        </span>
      </div>

      {/* Seasoning — none (rule reminder, never checked) */}
      <div className="flex items-center gap-3 py-1.5">
        <span className="relative flex size-[18px] items-center justify-center shrink-0">
          <Square size={18} className="absolute inset-0 text-stone-300" />
          <X size={10} strokeWidth={3} className="text-stone-300" />
        </span>
        <span className="text-base leading-none">🧂</span>
        <span className="text-sm text-stone-400">Seasoning</span>
        <span className="ml-auto text-[10px] font-medium uppercase tracking-wider text-stone-400">
          None
        </span>
      </div>

      {/* Vegetables — choose one (Monday only) */}
      <div className="mt-1 flex flex-col gap-1">
        {VEGETABLES.map((veg) => {
          const checked = vegId === veg.id;
          return (
            <button
              key={veg.id}
              type="button"
              disabled={!editable}
              onClick={() => onToggleVeg?.(veg.id)}
              className={`w-full flex items-center gap-3 py-1.5 text-left ${
                editable
                  ? 'cursor-pointer'
                  : 'cursor-not-allowed opacity-60'
              }`}
            >
              {checked ? (
                <CheckSquare size={18} className="text-stone-900 shrink-0" />
              ) : (
                <Square size={18} className="text-stone-400 shrink-0" />
              )}
              <span className="text-base leading-none">{veg.emoji}</span>
              <span className="text-sm text-stone-700">{veg.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Day status picker — Practiced / Skipped ─────────────────

function DayStatusPicker({ value, editable, onChange }) {
  return (
    <div className="mt-3">
      <div className="rounded-xl border border-stone-200 overflow-hidden divide-y divide-stone-100">
        {DINNER_DAY_STATUSES.map((s) => {
          const Icon = STATUS_ICONS[s.id];
          const selected = value === s.id;
          return (
            <button
              key={s.id}
              type="button"
              disabled={!editable}
              onClick={() => onChange(s.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                selected
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 hover:bg-stone-50'
              }`}
            >
              <Icon
                size={18}
                className={selected ? 'text-white' : 'text-stone-400'}
              />
              <span className="text-sm font-medium">{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Intro: locked weekly preview + Start ─────────────────────

function IntroView({ onStart }) {
  const isMonday = new Date().getDay() === 1;
  const previewAnchor = nextStartableMonday();

  return (
    <div className="flex flex-col min-h-full px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <Header title="Dinner" />

      {/* How it works — plain text, click to expand */}
      <HowItWorks />

      {/* Weekly preview — locked until the cycle starts */}
      <WeekAccordion
        anchorMonday={previewAnchor}
        checkins={{}}
        todayIndex={-1}
        editable={false}
        onToggleStaple={null}
        onToggleVeg={null}
        onSetStatus={null}
      />

      <p className="text-stone-400 text-xs text-center mt-3 mb-3">
        A cycle can only start on a Monday. Next start:{' '}
        {formatDateKey(previewAnchor)}.
      </p>

      <button
        onClick={onStart}
        disabled={!isMonday}
        className="w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
      >
        Start Dinner Practice
      </button>

      {/* Harvest — read-only until a cycle is completed */}
      <HarvestSection tier={DINNER_TIER} disabled />
    </div>
  );
}

// ── How it works — plain text, click-to-expand ─────────────

function HowItWorks() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-6 text-center">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 text-stone-500 text-sm hover:text-stone-700 transition-colors cursor-pointer"
      >
        How it works
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <ul className="mt-3 text-left text-stone-500 text-sm space-y-1.5">
          {HOW_IT_WORKS.map((rule) => (
            <li key={rule}>• {rule}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── Cycle completed ──────────────────────────────────────────

function CompletedView({ onRestart, error }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-full px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <div className="mt-4 mb-6 text-center">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
          Boring Recipes
        </p>
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-2">
          Dinner Complete
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          You finished all {WEEKS_PER_CYCLE} weeks of the practice.
        </p>
      </div>

      <div className="size-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6">
        <span className="text-2xl">🌿</span>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {/* Harvest — interactive once a cycle is completed */}
      <HarvestSection tier={DINNER_TIER} />

      {/* Restart options */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
          Continue your practice
        </p>
        <button
          onClick={onRestart}
          className="w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
        >
          Restart Dinner
        </button>
        <button
          onClick={() => navigate('/tao-weight/breakfast-dinner')}
          className="mt-2 w-full py-3 rounded-xl bg-stone-100 text-stone-700 text-sm font-medium hover:bg-stone-200 transition-colors cursor-pointer"
        >
          Breakfast + Dinner
        </button>
      </div>
    </div>
  );
}
