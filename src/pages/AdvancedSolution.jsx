// AdvancedSolution — Advanced sub-module (Breakfast + Dinner + Tao Soup +
// three daily habits). Reached from the Eating module onboarding (/tao-weight).
// Unlocked after at least one completed Breakfast + Dinner cycle.
//
// Each day holds five sections: Breakfast + Dinner (the base), Tao Soup (its
// own practice, the heart of Advanced), Moderation, Awareness, Rhythm. Monday
// records the full plan; Tue–Sun collapse to a binary Practiced / Skipped
// check-in, mirroring Dinner and Breakfast + Dinner. A day counts toward the
// weekly ≥6 minimum when Monday's plan is complete (base breakfast + dinner
// and Tao Soup) or the day is marked Practiced. The three habits are fixed
// required practices.
//
// Flow mirrors Dinner / Breakfast + Dinner: no cycle → locked preview + Start
// (Monday-gated); active cycle → editable weekly accordion + weekly submit;
// completed → Harvest + restart options. "How it works" (collapsed) sits above
// the video, which sits above the weekly accordion.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  CircleOff,
  HelpCircle,
  Lock,
  Play,
  Soup,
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
  SOUP_COMBINATIONS,
  ADVANCED_HABITS,
  WEEKS_PER_CYCLE,
  MIN_CHECKINS,
} from '../data/eatingMock';
import {
  ADVANCED_TIER,
  ADVANCED_GATED,
  BREAKFAST_DINNER_TIER,
  getActiveCycle,
  getLastCompletedCycle,
  getCompletedCycleCount,
  startCycle,
  advancedPracticedCount,
  setDayStatus,
  setLeafyVegetable,
  setMilk,
  setStaple,
  setVegetable,
  setSoup,
  submitWeek,
  nextStartableMonday,
  formatDateKey,
  dayKeyAt,
  isCurrentWeekOpen,
  dayIndexForToday,
} from '../data/eatingStore';
import HarvestSection from '../components/eating/HarvestSection';

const BASE_SUBTITLE = 'Balance & Simplicity, Harmony Within';
const SOUP_SUBTITLE = 'Brings your body and mind back into balance with every bowl of nourishing ingredients.';
const SOUP_NOTE = 'Note: Butternut Pumpkin (AU) = Butternut Squash (US) — same ingredient.';

const STATUS_ICONS = {
  practiced: CheckCircle2,
  skipped: CircleOff,
};

const STATUS_DOTS = {
  practiced: 'bg-stone-900',
  skipped: 'bg-stone-300',
};

const ADV_STATUSES = [
  { id: 'practiced', label: 'Practiced' },
  { id: 'skipped', label: 'Skipped' },
];

// Cycle rules — shown collapsed inside "How it works" (above the video).
const HOW_IT_WORKS = [
  'A staple and one egg every breakfast',
  'Leafy greens — choose one each day',
  'Milk or soy milk — alternate daily',
  'Lunch — meat or fish (protein)',
  'Dinner — a staple + one root vegetable',
  'Zero seasoning',
  'Tao Soup — one combination each day; switch it each week',
  'Eat to 70% full',
  'Chew each bite at least 10 seconds',
  'Keep consistent meal times',
  'Weekly check-in — at least 6 of 7 days',
  '4 weeks, Monday to Sunday',
  'A missed week restarts the following Monday',
];

export default function AdvancedSolution() {
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);

  const active = getActiveCycle(ADVANCED_TIER);
  const lastCompleted = getLastCompletedCycle(ADVANCED_TIER);
  const unlocked =
    !ADVANCED_GATED || getCompletedCycleCount(BREAKFAST_DINNER_TIER) >= 1;
  const [error, setError] = useState(null);
  const [popup, setPopup] = useState(null);

  // ── Cycle completed ────────────────────────────────────────
  if (!active && lastCompleted) {
    return (
      <CompletedView
        onRestart={() => {
          const res = startCycle(ADVANCED_TIER);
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
          const res = startCycle(ADVANCED_TIER);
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
  const practicedDays = advancedPracticedCount(week);
  const weekOpen = isCurrentWeekOpen(active);
  const todayIndex = dayIndexForToday(week.anchorMonday);

  const apply = (fn, dayIndex, value) => {
    const res = fn(dayIndex, value);
    if (res.ok) setError(null);
    else if (res.reason === 'already_selected') {
      setPopup('Only one choice per line. Tap the selected one again to change it.');
    } else if (res.reason === 'milk_consecutive') {
      setError('Milk and soy milk must differ from the previous day.');
    } else if (res.reason === 'soup_week_repeat') {
      setError('You used this soup combination last week. Choose a different one this week.');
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

      <Header title="Advanced" />
      <HowItWorks />
      <VideoPlaceholder />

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
        <AdvancedAccordion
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
            setSoup: (d, id) => apply(setSoup, d, id),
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
      <HarvestSection tier={ADVANCED_TIER} disabled={!lastCompleted} />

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

// ── Video placeholder (top of page) ──────────────────────────

function VideoPlaceholder() {
  return (
    <div className="mb-6 bg-stone-900 rounded-2xl overflow-hidden relative aspect-video flex items-center justify-center">
      <div className="text-center">
        <Play size={40} className="mx-auto mb-2 text-stone-300" />
        <p className="text-sm text-stone-200 font-['Playfair_Display']">
          Advanced · Tao Soup
        </p>
        <p className="text-[11px] text-stone-400 mt-1">Video coming soon</p>
      </div>
    </div>
  );
}

// ── Weekly task-list accordion ───────────────────────────────

function AdvancedAccordion({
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
    day.soup,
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
            <span className="text-[10px] text-stone-400">{done}/5</span>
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
                Same as Monday&rsquo;s Advanced Solution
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
        {ADV_STATUSES.map((s) => {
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
  // Breakfast + Dinner starts collapsed; the three habits stay visible.
  const [bfOpen, setBfOpen] = useState(false);
  // Which soup's preparation method is expanded (one at a time; null = none).
  const [openSoupMethod, setOpenSoupMethod] = useState(null);

  return (
    <div className="px-4 pb-4 border-t border-stone-100 pt-3">
      {/* 1. Breakfast + Dinner — collapsed by default, click to expand */}
      <button
        type="button"
        onClick={() => setBfOpen((v) => !v)}
        className="mt-4 mb-2 w-full flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <span>
          <span className="block font-['Playfair_Display'] text-sm text-stone-900">
            Breakfast + Dinner
          </span>
          <span className="block text-[11px] text-stone-400 mt-0.5">
            {BASE_SUBTITLE}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`text-stone-400 shrink-0 transition-transform duration-200 ${
            bfOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {bfOpen && (
        <>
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

          <SectionLabel>Lunch</SectionLabel>
          <ConstRow emoji="🥩" title="Must include meat or fish (protein)" />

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
        </>
      )}

      {/* 2. Tao Soup — its own practice, the heart of Advanced */}
      <SectionHeader title="Tao Soup" subtitle={SOUP_SUBTITLE} />
      <div className="flex items-center gap-3 py-1.5">
        <CheckSquare size={18} className="text-stone-900 shrink-0" />
        <Soup size={24} className="text-stone-900 shrink-0" />
        <span className="text-sm text-stone-700">Tao Soup</span>
      </div>
      <p className="text-[10px] text-stone-400 mb-1 leading-relaxed">
        {SOUP_NOTE}
      </p>
      <div className="mt-1 flex flex-col gap-0.5">
        {SOUP_COMBINATIONS.map((opt) => {
          const selected = day.soup === opt.id;
          const methodOpen = openSoupMethod === opt.id;
          return (
            <div key={opt.id}>
              <div className="flex items-start gap-2">
                <button
                  type="button"
                  disabled={!editable}
                  onClick={() => onToggle.setSoup(dayIndex, opt.id)}
                  className={`flex-1 flex items-start gap-3 py-1 text-left ${
                    editable
                      ? 'cursor-pointer'
                      : 'cursor-not-allowed opacity-60'
                  }`}
                >
                  {selected ? (
                    <CheckSquare
                      size={18}
                      className="text-stone-900 shrink-0 mt-0.5"
                    />
                  ) : (
                    <Square
                      size={18}
                      className="text-stone-400 shrink-0 mt-0.5"
                    />
                  )}
                  <span className="text-base leading-none mt-0.5">
                    {opt.emoji}
                  </span>
                  <span className="text-sm text-stone-700 leading-relaxed">
                    {opt.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenSoupMethod(methodOpen ? null : opt.id)
                  }
                  aria-label={`How to prepare: ${opt.title}`}
                  className="shrink-0 py-1 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
                >
                  <HelpCircle size={16} />
                </button>
              </div>
              {methodOpen && (
                <div className="pl-10 pr-7 pb-2 text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                  {opt.method}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3–5. Moderation / Awareness / Rhythm — fixed required practices */}
      {ADVANCED_HABITS.map((habit) => (
        <div key={habit.id}>
          <SectionHeader title={habit.title} subtitle={habit.subtitle} />
          <HabitRow habit={habit} times={habit.times} />
        </div>
      ))}
    </div>
  );
}

// ── Daily content row primitives ─────────────────────────────

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mt-4 mb-2">
      <h4 className="font-['Playfair_Display'] text-sm text-stone-900">
        {title}
      </h4>
      <p className="text-[11px] text-stone-400 mt-0.5">{subtitle}</p>
    </div>
  );
}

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

function HabitRow({ habit, times }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1 flex items-center gap-3 py-1.5 text-left">
        <CheckSquare size={18} className="text-stone-900 shrink-0" />
        <span className="text-base leading-none">{habit.emoji}</span>
        <span className="text-sm text-stone-700">{habit.title}</span>
      </div>
      {times && (
        <div className="text-right text-[11px] leading-relaxed text-stone-500 pt-1.5">
          {times.map((t) => (
            <div key={t}>{t}</div>
          ))}
        </div>
      )}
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

      <Header title="Advanced" />
      <HowItWorks />
      <VideoPlaceholder />

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {/* Weekly preview — locked until the cycle starts */}
      <AdvancedAccordion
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
            Complete a Breakfast + Dinner cycle to unlock
          </button>
          <Link
            to="/tao-weight/breakfast-dinner"
            className="block text-center text-stone-500 text-sm mt-3 hover:text-stone-700"
          >
            Go to Breakfast + Dinner
          </Link>

          {/* Harvest — read-only preview, same as the unlocked intro */}
          <HarvestSection tier={ADVANCED_TIER} disabled />
        </>
      ) : (
        <>
          <button
            onClick={onStart}
            disabled={!isMonday}
            className="w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Start Advanced
          </button>

          {/* Harvest — read-only until a cycle is completed */}
          <HarvestSection tier={ADVANCED_TIER} disabled />
        </>
      )}
    </div>
  );
}

// ── How it works — plain text, click-to-expand (above the video) ──

function HowItWorks() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4 text-center">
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
          Advanced Complete
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          You finished all {WEEKS_PER_CYCLE} weeks of the practice.
        </p>
      </div>

      <div className="size-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6">
        <span className="text-2xl">🍲</span>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {/* Harvest — interactive once a cycle is completed */}
      <HarvestSection tier={ADVANCED_TIER} />

      {/* Restart options */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
          Continue your practice
        </p>
        <button
          onClick={onRestart}
          className="w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
        >
          Restart Advanced
        </button>
      </div>
    </div>
  );
}
