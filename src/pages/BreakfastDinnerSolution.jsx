// BreakfastDinnerSolution — Breakfast + Dinner sub-module.
// Reached from the Eating module onboarding (/tao-weight). Unlocked after at
// least one completed Dinner cycle.
//
// Each day holds four sections: Breakfast (a staple + egg + leafy greens +
// milk or soy), Lunch (meat or fish), Dinner (a staple + one root vegetable),
// and Drink (water only). Monday records the full plan; Tue–Sun collapse to a
// binary Practiced / Skipped check-in, mirroring the Dinner sub-module. A day
// counts toward the weekly ≥6 minimum when Monday's plan is complete or the
// day is marked Practiced.
//
// Flow mirrors Dinner: no cycle → locked preview + Start (Monday-gated);
// active cycle → editable weekly accordion + weekly submit; completed →
// Harvest + restart options.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  CircleOff,
  Lock,
  Square,
  X,
} from 'lucide-react';
import {
  DAY_LABELS,
  VEGETABLES,
  LEAFY_VEGETABLES,
  DEFAULT_LEAFY_VEGETABLE,
  MILK_OPTIONS,
  STAPLES,
  EGG,
  WEEKS_PER_CYCLE,
  MIN_CHECKINS,
} from '../data/eatingMock';
import {
  BREAKFAST_DINNER_TIER,
  BREAKFAST_DINNER_GATED,
  DINNER_TIER,
  getActiveCycle,
  getLastCompletedCycle,
  getCompletedCycleCount,
  startCycle,
  breakfastDinnerPracticedCount,
  setDayStatus,
  setLeafyVegetable,
  setMilk,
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

// Cycle rules — shown collapsed inside "How it works".
const HOW_IT_WORKS = [
  'A staple and one egg every breakfast',
  'Leafy greens — choose one each day',
  'Milk or soy milk — alternate daily',
  'Lunch — meat or fish (protein)',
  'Dinner — a staple + one root vegetable',
  'Zero seasoning',
  'Drink only water',
  'Weekly check-in — at least 6 of 7 days',
  '4 weeks, Monday to Sunday',
  'A missed week restarts the following Monday',
];

const STATUS_ICONS = {
  practiced: CheckCircle2,
  skipped: CircleOff,
};

const STATUS_DOTS = {
  practiced: 'bg-stone-900',
  skipped: 'bg-stone-300',
};

const BF_STATUSES = [
  { id: 'practiced', label: 'Practiced' },
  { id: 'skipped', label: 'Skipped' },
];

export default function BreakfastDinnerSolution() {
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);

  const active = getActiveCycle(BREAKFAST_DINNER_TIER);
  const lastCompleted = getLastCompletedCycle(BREAKFAST_DINNER_TIER);
  const unlocked =
    !BREAKFAST_DINNER_GATED || getCompletedCycleCount(DINNER_TIER) >= 1;
  const [error, setError] = useState(null);
  const [popup, setPopup] = useState(null);

  // ── Cycle completed ────────────────────────────────────────
  if (!active && lastCompleted) {
    return (
      <CompletedView
        onRestart={() => {
          const res = startCycle(BREAKFAST_DINNER_TIER);
          setError(
            res.ok
              ? null
              : res.reason === 'not_monday'
                ? 'A new cycle starts on Monday.'
                : 'Finish your current practice first.'
          );
          refresh();
        }}
        error={error}
      />
    );
  }

  // ── Nothing started yet (locked preview when still gated) ──
  if (!active) {
    return (
      <IntroView
        locked={!unlocked}
        onStart={() => {
          const res = startCycle(BREAKFAST_DINNER_TIER);
          setError(
            res.ok
              ? null
              : res.reason === 'not_monday'
                ? 'A new cycle starts on Monday.'
                : 'Finish your current practice first.'
          );
          refresh();
        }}
        error={error}
      />
    );
  }

  // ── Active cycle ───────────────────────────────────────────
  const week = active.currentWeek;
  const practicedDays = breakfastDinnerPracticedCount(week);
  const weekOpen = isCurrentWeekOpen(active);
  const todayIndex = dayIndexForToday(week.anchorMonday);

  const apply = (fn, dayIndex, value) => {
    const res = fn(dayIndex, value);
    if (res.ok) setError(null);
    else if (res.reason === 'already_selected') {
      setPopup('Only one choice per line. Tap the selected one again to change it.');
    } else if (res.reason === 'milk_consecutive') {
      setError('Milk and soy milk must differ from the previous day.');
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

      <Header title="Breakfast + Dinner" />
      <HowItWorks />

      {/* Week header */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-base text-stone-900">
            Week {week.weekNumber} of {WEEKS_PER_CYCLE}
          </h3>
          <span className="text-stone-400 text-xs">
            {practicedDays}/{MIN_CHECKINS} min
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
        <BreakfastAccordion
          key={week.anchorMonday}
          anchorMonday={week.anchorMonday}
          checkins={week.checkins}
          todayIndex={todayIndex}
          editable
          onFields={{
            setLeafy: (d, id) => apply(setLeafyVegetable, d, id),
            setMilk: (d, id) => apply(setMilk, d, id),
            setStaple: (d, id) => apply(setStaple, d, id),
            setRootVeg: (d, id) => apply(setVegetable, d, id),
          }}
          onSetStatus={handleSetStatus}
        />
      )}

      {weekOpen && (
        <>
          <button
            onClick={handleSubmit}
            disabled={practicedDays < MIN_CHECKINS}
            className="mt-4 w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Complete Week Check-in
          </button>
          <p className="text-stone-400 text-xs text-center mt-2">
            {practicedDays < MIN_CHECKINS
              ? `Practice at least ${MIN_CHECKINS} days to complete this week.`
              : 'Submitting early locks in this week; the next begins Monday.'}
          </p>
        </>
      )}

      {/* Harvest — always visible; read-only until a cycle is completed */}
      <HarvestSection tier={BREAKFAST_DINNER_TIER} disabled={!lastCompleted} />

      {popup && <Popup message={popup} onClose={() => setPopup(null)} />}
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

function BreakfastAccordion({
  anchorMonday,
  checkins,
  todayIndex,
  editable,
  onFields,
  onSetStatus,
}) {
  // Monday (day 0) is open by default; only one day is open at a time.
  const [openDay, setOpenDay] = useState(0);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-[20px] border border-stone-200/60 overflow-hidden">
      {DAY_LABELS.map((label, i) => {
        const date = formatDateKey(dayKeyAt(anchorMonday, i));
        const day = checkins?.[i] || {};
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
            day={day}
            status={day.status}
            isOpen={isOpen}
            isToday={isToday}
            isMonday={isMonday}
            dayIndex={i}
            editable={dayEditable}
            onToggle={() => setOpenDay(isOpen ? null : i)}
            onFields={onFields}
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
  day,
  status,
  isOpen,
  isToday,
  isMonday,
  dayIndex,
  editable,
  onToggle,
  onFields,
  onSetStatus,
}) {
  // Monday records the full plan; Tue–Sun record a single Practiced / Skipped
  // status for that same plan.
  const done = [
    day.leafyVeg || DEFAULT_LEAFY_VEGETABLE,
    day.milk,
    day.rootVeg,
    day.staple,
  ].filter(Boolean).length;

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
            <span className="text-[10px] text-stone-400">{done}/4</span>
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
            <DayContent
              day={day}
              dayIndex={dayIndex}
              editable={editable}
              onToggle={onFields}
            />
          ) : (
            <>
              <p className="text-xs text-stone-400 mb-3">
                Same as Monday&rsquo;s Breakfast + Dinner Solution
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

// ── Day status picker — Practiced / Skipped ─────────────────

function DayStatusPicker({ value, editable, onChange }) {
  return (
    <div className="mt-3">
      <div className="rounded-xl border border-stone-200 overflow-hidden divide-y divide-stone-100">
        {BF_STATUSES.map((s) => {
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

function DayContent({ day, dayIndex, editable, onToggle }) {
  return (
    <div className="px-4 pb-4 border-t border-stone-100 pt-3">
      {/* Breakfast */}
      <SectionLabel>Breakfast</SectionLabel>
      <ChoiceGroup
        prompt="Staple — choose one"
        options={STAPLES}
        checkedId={day.staple}
        editable={editable}
        onSelect={(id) => onToggle.setStaple(dayIndex, id)}
      />
      <ConstRow emoji={EGG.emoji} title={EGG.title} />
      <NoneRow title="Spreads / Sauces" />
      <SelectGroup
        label="Leafy greens"
        options={LEAFY_VEGETABLES}
        value={day.leafyVeg}
        editable={editable}
        onChange={(id) => onToggle.setLeafy(dayIndex, id)}
      />
      <ChoiceGroup
        prompt="Milk or soy — choose one, different from the previous day"
        options={MILK_OPTIONS}
        checkedId={day.milk}
        editable={editable}
        onSelect={(id) => onToggle.setMilk(dayIndex, id)}
      />

      {/* Lunch */}
      <SectionLabel>Lunch</SectionLabel>
      <ConstRow emoji="🥩" title="Must include meat or fish (protein)" />

      {/* Dinner */}
      <SectionLabel>Dinner</SectionLabel>
      <ChoiceGroup
        prompt="Staple — choose one"
        options={STAPLES}
        checkedId={day.staple}
        editable={editable}
        onSelect={(id) => onToggle.setStaple(dayIndex, id)}
      />
      <p className="text-[11px] text-stone-400 py-1">Cooking method</p>
      <ConstRow emoji="🍲" title="Steam or Boil" />
      <NoneRow title="Seasoning" />
      <ChoiceGroup
        prompt="Root vegetables — choose one"
        options={VEGETABLES}
        checkedId={day.rootVeg}
        editable={editable}
        onSelect={(id) => onToggle.setRootVeg(dayIndex, id)}
      />

      {/* Drink */}
      <SectionLabel>Drink</SectionLabel>
      <ConstRow emoji="💧" title="Water only" />
    </div>
  );
}

// ── Daily content row primitives ─────────────────────────────

function SectionLabel({ children }) {
  return (
    <p className="mt-3 mb-1.5 text-xs font-semibold text-stone-800 uppercase tracking-wider">
      {children}
    </p>
  );
}

function ConstRow({ emoji, title }) {
  return (
    <div className="flex items-center gap-3 py-1.5">
      <CheckSquare size={18} className="text-stone-900 shrink-0" />
      <span className="text-base leading-none">{emoji}</span>
      <span className="text-sm text-stone-700">{title}</span>
      <span className="ml-auto text-[10px] font-medium uppercase tracking-wider text-stone-400">
        Required
      </span>
    </div>
  );
}

function NoneRow({ title }) {
  return (
    <div className="flex items-center gap-3 py-1.5">
      <span className="relative flex size-[18px] items-center justify-center shrink-0">
        <Square size={18} className="absolute inset-0 text-stone-300" />
        <X size={10} strokeWidth={3} className="text-stone-300" />
      </span>
      <span className="text-base leading-none">🧂</span>
      <span className="text-sm text-stone-400">{title}</span>
      <span className="ml-auto text-[10px] font-medium uppercase tracking-wider text-stone-400">
        None
      </span>
    </div>
  );
}

function SelectGroup({ label, options, value, editable, onChange }) {
  return (
    <div className="mt-1.5">
      <p className="text-[11px] text-stone-400 py-1">
        {label} <span className="text-stone-300">· choose one</span>
      </p>
      <select
        value={value || options[0].id}
        onChange={(e) => onChange(e.target.value)}
        disabled={!editable}
        className={`w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-sm text-stone-700 focus:outline-none focus:border-stone-400 ${
          editable ? 'cursor-pointer' : 'opacity-60 cursor-not-allowed'
        }`}
      >
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.emoji} {opt.title}
          </option>
        ))}
      </select>
    </div>
  );
}

function ChoiceGroup({ prompt, options, checkedId, editable, onSelect }) {
  return (
    <div className="mt-1 flex flex-col gap-0.5">
      <p className="text-[11px] text-stone-400 py-1">{prompt}</p>
      {options.map((opt) => {
        const checked = checkedId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={!editable}
            onClick={() => onSelect(opt.id)}
            className={`w-full flex items-center gap-3 py-1 text-left ${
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
            <span className="text-base leading-none">{opt.emoji}</span>
            <span className="text-sm text-stone-700">{opt.title}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── Intro: weekly preview + Start (locked preview when gated) ──

function IntroView({ onStart, error, locked }) {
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

      <Header title="Breakfast + Dinner" />

      {/* How it works — plain text, click to expand */}
      <HowItWorks />

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {/* Weekly preview — locked until the cycle starts */}
      <BreakfastAccordion
        anchorMonday={previewAnchor}
        checkins={{}}
        todayIndex={-1}
        editable={false}
        onFields={null}
        onSetStatus={null}
      />

      <p className="text-stone-400 text-xs text-center mt-3 mb-3">
        A cycle can only start on a Monday. Next start:{' '}
        {formatDateKey(previewAnchor)}.
      </p>

      {locked ? (
        <>
          <button
            disabled
            className="w-full py-3.5 rounded-xl bg-stone-300 text-white text-sm font-medium cursor-not-allowed flex items-center justify-center gap-1.5"
          >
            <Lock size={16} />
            Complete a Dinner cycle to unlock
          </button>
          <Link
            to="/tao-weight/dinner"
            className="block text-center text-stone-500 text-sm mt-3 hover:text-stone-700"
          >
            Go to Dinner
          </Link>

          {/* Harvest — read-only preview, same as the unlocked intro */}
          <HarvestSection tier={BREAKFAST_DINNER_TIER} disabled />
        </>
      ) : (
        <>
          <button
            onClick={onStart}
            disabled={!isMonday}
            className="w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Start Breakfast + Dinner
          </button>

          {/* Harvest — read-only until a cycle is completed */}
          <HarvestSection tier={BREAKFAST_DINNER_TIER} disabled />
        </>
      )}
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

// ── Single-choice popup ──────────────────────────────────────

function Popup({ message, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-8">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl p-6 max-w-xs w-full text-center shadow-xl">
        <p className="text-stone-700 text-sm leading-relaxed">{message}</p>
        <button
          onClick={onClose}
          className="mt-4 w-full py-2.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

// ── Cycle completed ──────────────────────────────────────────

function CompletedView({ onRestart, error }) {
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
          Breakfast + Dinner Complete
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
      <HarvestSection tier={BREAKFAST_DINNER_TIER} />

      {/* Restart options */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
          Continue your practice
        </p>
        <button
          onClick={onRestart}
          className="w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
        >
          Restart Breakfast + Dinner
        </button>
      </div>
    </div>
  );
}
