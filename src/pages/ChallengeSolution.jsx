// ChallengeSolution — the Challenge sub-module (private N-of-1 experiment).
// A single 28-day cycle on one of our two plans (Plan A = Breakfast + Dinner,
// Plan B = Advanced). The run ends with a 4-dimension result checklist, then a
// reflection (Share → Resonance) and close.
//
// Phases: active → result → review → done.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeftRight, ArrowRight, Check, CheckSquare, ChevronDown, Circle, CircleDot, Info, Lock, Square } from 'lucide-react';
import {
  PLAN_A,
  PLAN_B,
  checklistFor,
  RESULT_DIMENSIONS,
} from '../data/challengeMock';
import {
  getActiveRun,
  getCompletedRuns,
  startChallenge,
  toggleItem,
  checkedDayCount,
  submitWeek,
  saveResultChecklist,
  closeChallenge,
  nextStartableMonday,
  isWeekOpen,
  dayIndexForToday,
  dayKeyAt,
  formatDateKey,
} from '../data/challengeStore';
import { getActiveCycle } from '../data/eatingStore';
import { DAY_LABELS, WEEKS_PER_CYCLE, MIN_CHECKINS } from '../data/eatingMock';
import { saveReflection } from '../data/reflectionStore';
import ReflectionSpace from '../components/learning/ReflectionSpace';

// Cycle rules — shown collapsed inside "How it works".
const HOW_IT_WORKS = [
  'Plan A — Breakfast + Dinner Solution Plus Meditation (Goal: lose 3 kg in 4 weeks).',
  'Plan B — Advanced Solution Plus Meditation (Goal: lose 5 kg in 4 weeks).',
  'Follow your chosen plan for 4 weeks.',
  'Check in at least 6 of 7 days each week.',
  'A Challenge can only start on a Monday.',
  'Finish with a 4-dimension result and a reflection.',
];

export default function ChallengeSolution() {
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);
  const run = getActiveRun();

  if (!run) return <IntroView onRefresh={refresh} />;
  if (run.phase === 'active') return <CheckInView run={run} onRefresh={refresh} />;
  if (run.phase === 'result') return <ResultChecklistView run={run} onRefresh={refresh} />;
  if (run.phase === 'review') return <ReviewView run={run} onRefresh={refresh} />;
  return <IntroView onRefresh={refresh} />;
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

// ── Intro: plan pick + preview + Start + history ────────────

function IntroView({ onRefresh }) {
  const eatingActive = !!getActiveCycle();
  const completedRuns = getCompletedRuns();
  const [planPick, setPlanPick] = useState('A');
  const [error, setError] = useState(null);
  const isMonday = new Date().getDay() === 1;
  const previewAnchor = nextStartableMonday();
  const previewPlan = planPick === 'A' ? PLAN_A : PLAN_B;

  const start = () => {
    const res = startChallenge(planPick);
    if (res.ok) {
      setError(null);
      onRefresh();
    } else if (res.reason === 'not_monday') {
      setError('A Challenge can only start on a Monday.');
    } else if (res.reason === 'eating_active') {
      setError('Finish your current practice first.');
    } else {
      setError('Could not start. Please try again.');
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <Header title="Challenge" />

      <HowItWorks />

      <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
        Choose your plan
      </p>
      <button
        type="button"
        onClick={() => setPlanPick(planPick === 'A' ? 'B' : 'A')}
        className="w-full rounded-xl border border-stone-100 bg-white shadow-sm p-4 text-left cursor-pointer mb-4"
      >
        <span className="flex items-center gap-3">
          <span className="flex-1">
            <span className="flex items-center gap-1.5 flex-wrap">
              <span className="font-['Playfair_Display'] text-sm text-stone-900">
                {planPick === 'A' ? PLAN_A.name : PLAN_B.name}
              </span>
              <ArrowRight size={14} className="text-stone-400 shrink-0" />
              <span className="text-[11px] font-medium text-stone-600">
                {planPick === 'A' ? PLAN_A.goal : PLAN_B.goal}
              </span>
            </span>
            <span className="block text-[11px] text-stone-400 mt-0.5">
              {planPick === 'A' ? PLAN_A.planName : PLAN_B.planName}
            </span>
          </span>
          <ArrowLeftRight size={16} className="text-stone-400 shrink-0" />
        </span>
        <span className="block text-[11px] text-stone-400 mt-2">
          Tap to switch to {planPick === 'A' ? PLAN_B.name : PLAN_A.name}
        </span>
      </button>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      <ChecklistAccordion
        plan={previewPlan}
        anchorMonday={previewAnchor}
        checkins={{}}
        todayIndex={-1}
        editable={false}
        onToggle={null}
      />

      <p className="text-stone-400 text-xs text-center mt-3 mb-3">
        A Challenge can only start on a Monday. Next start:{' '}
        {formatDateKey(previewAnchor)}.
      </p>

      {eatingActive ? (
        <button
          disabled
          className="w-full py-3.5 rounded-xl bg-stone-300 text-white text-sm font-medium cursor-not-allowed flex items-center justify-center gap-1.5"
        >
          <Lock size={16} />
          Finish your current practice first
        </button>
      ) : (
        <button
          onClick={start}
          disabled={!isMonday}
          className="w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
        >
          Start Challenge
        </button>
      )}

      {completedRuns.length > 0 && <HistoryList runs={completedRuns} />}
    </div>
  );
}

// ── Active cycle: weekly checklist accordion + submit ───────

function CheckInView({ run, onRefresh }) {
  const [error, setError] = useState(null);
  const plan = checklistFor(run.planChoice);
  const week = run.currentWeek;
  const checked = checkedDayCount(run);
  const weekOpen = isWeekOpen(week.anchorMonday);
  const todayIndex = dayIndexForToday(week.anchorMonday);

  const handleToggle = (dayIndex, itemId) => {
    toggleItem(dayIndex, itemId);
    onRefresh();
  };

  const handleSubmit = () => {
    const res = submitWeek();
    if (res.result === 'cycle_completed' || res.result === 'week_completed') {
      setError(null);
    } else {
      setError(`This week needs at least ${MIN_CHECKINS} checked days.`);
    }
    onRefresh();
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <Header title="Challenge" />

      <div className="bg-stone-900 text-white rounded-xl p-4 mb-3">
        <p className="text-[10px] uppercase tracking-wider text-stone-300 mb-1">
          Challenge
        </p>
        <p className="font-['Playfair_Display'] text-base">{plan.name}</p>
        <p className="text-xs text-stone-300 mt-0.5">{plan.planName}</p>
      </div>

      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-base text-stone-900">
            Week {week.weekNumber} of {WEEKS_PER_CYCLE}
          </h3>
          <span className="text-stone-400 text-xs">
            {checked}/{MIN_CHECKINS} min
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
        <ChecklistAccordion
          key={week.anchorMonday}
          plan={plan}
          anchorMonday={week.anchorMonday}
          checkins={week.checkins}
          todayIndex={todayIndex}
          editable
          onToggle={handleToggle}
        />
      )}

      {weekOpen && (
        <>
          <button
            onClick={handleSubmit}
            disabled={checked < MIN_CHECKINS}
            className="mt-4 w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Complete Week Check-in
          </button>
          <p className="text-stone-400 text-xs text-center mt-2">
            {checked < MIN_CHECKINS
              ? `Check at least ${MIN_CHECKINS} days to finish this week.`
              : 'Submitting early locks in this week; the next begins Monday.'}
          </p>
        </>
      )}
    </div>
  );
}

// ── Weekly checklist accordion (one day open at a time) ─────

function ChecklistAccordion({ plan, anchorMonday, checkins, todayIndex, editable, onToggle }) {
  const [openDay, setOpenDay] = useState(0);
  const [infoItem, setInfoItem] = useState(null);

  return (
    <>
    <div className="flex flex-col gap-2">
      {plan.note && (
        <p className="text-[11px] text-stone-400 px-1 -mt-1">{plan.note}</p>
      )}
      {DAY_LABELS.map((label, i) => {
        const date = formatDateKey(dayKeyAt(anchorMonday, i));
        const day = checkins?.[i] || {};
        const isOpen = openDay === i;
        const isToday = i === todayIndex;
        const dayEditable = editable && i <= todayIndex;
        const done = Object.keys(day).length;

        return (
          <div
            key={label}
            className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenDay(isOpen ? null : i)}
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
                {done > 0 && <Check size={14} className="text-stone-900" />}
                <ChevronDown
                  size={16}
                  className={`text-stone-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            {isOpen && (
              <div className="px-4 pb-4 border-t border-stone-100 pt-3">
                {plan.sections.map((section) => (
                  <div key={section.title} className="mb-2">
                    <p className="mt-2 mb-1.5 text-xs font-semibold text-stone-800 uppercase tracking-wider">
                      {section.title}
                    </p>
                    {section.groups.map((group, gi) => {
                      const isSingle = !!group.label;
                      return (
                        <div
                          key={group.label + group.items[0].id}
                          className={
                            !isSingle && gi > 0
                              ? 'mt-2 pt-2 border-t border-stone-100'
                              : ''
                          }
                        >
                          {group.label && (
                            <p className="text-[11px] text-stone-400 py-1">
                              {group.label}
                            </p>
                          )}
                          {group.items.map((item) => {
                            if (item.to) {
                              return (
                                <div
                                  key={item.id}
                                  className="w-full flex items-center gap-1 py-1"
                                >
                                  <Link
                                    to={item.to}
                                    className="flex flex-1 items-center gap-3 text-left"
                                  >
                                    <CheckSquare
                                      size={18}
                                      className="text-stone-900 shrink-0"
                                    />
                                    <span className="flex-1 min-w-0">
                                      <span className="block text-sm text-stone-700">
                                        {item.label}
                                      </span>
                                      {item.subtitle && (
                                        <span className="block text-[11px] text-stone-400">
                                          {item.subtitle}
                                        </span>
                                      )}
                                    </span>
                                    <ArrowRight
                                      size={16}
                                      className="text-stone-400 shrink-0"
                                    />
                                  </Link>
                                </div>
                              );
                            }
                            const checked = !!day[item.id];
                            return (
                              <div
                                key={item.id}
                                className={`w-full flex items-center gap-1 py-1 ${
                                  dayEditable
                                    ? ''
                                    : 'opacity-60'
                                }`}
                              >
                                <button
                                  type="button"
                                  disabled={!dayEditable}
                                  onClick={() => onToggle(i, item.id)}
                                  className={`flex items-center gap-3 text-left ${
                                    dayEditable
                                      ? 'cursor-pointer'
                                      : 'cursor-not-allowed'
                                  }`}
                                >
                                  {isSingle ? (
                                    checked ? (
                                      <CircleDot size={18} className="text-stone-900 shrink-0" />
                                    ) : (
                                      <Circle size={18} className="text-stone-400 shrink-0" />
                                    )
                                  ) : checked ? (
                                    <CheckSquare size={18} className="text-stone-900 shrink-0" />
                                  ) : (
                                    <Square size={18} className="text-stone-400 shrink-0" />
                                  )}
                                  <span className="text-sm text-stone-700">
                                    {item.label}
                                  </span>
                                </button>
                                {item.info && (
                                  <button
                                    type="button"
                                    onClick={() => setInfoItem(item)}
                                    aria-label={`More about ${item.label}`}
                                    className="shrink-0 text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
                                  >
                                    <Info size={15} />
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
    {infoItem && (
      <InfoPopup
        title={infoItem.label}
        items={infoItem.info}
        onClose={() => setInfoItem(null)}
      />
    )}
    </>
  );
}

// ── Info popup (e.g. "Others" cooking methods) ───────────────

function InfoPopup({ title, items, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-8">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl p-6 max-w-xs w-full shadow-xl">
        <p className="font-['Playfair_Display'] text-sm text-stone-900 mb-3">
          {title}
        </p>
        <ul className="flex flex-col gap-1.5">
          {items.map((it) => (
            <li key={it} className="text-stone-600 text-sm whitespace-pre-line">
              {it}
            </li>
          ))}
        </ul>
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

// ── Cycle-end result checklist (4-dimension self-rating) ────

function buildResult(form) {
  const result = {};
  RESULT_DIMENSIONS.forEach((dim) => {
    if (dim.fields) {
      dim.fields.forEach((f) => {
        result[f.id] = form[f.id];
      });
    } else {
      result[dim.id] = form[dim.id];
    }
  });
  return result;
}

function ResultChecklistView({ run, onRefresh }) {
  const [form, setForm] = useState({});
  const plan = checklistFor(run.planChoice);
  const setValue = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const allFilled = RESULT_DIMENSIONS.every((dim) => {
    if (dim.fields) return dim.fields.every((f) => form[f.id]);
    return !!form[dim.id];
  });

  const save = () => {
    const res = saveResultChecklist(buildResult(form));
    if (res.ok) onRefresh();
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <Header
        title="Your Result"
        subtitle={`${plan.name} · ${plan.planName} — how did it work for you?`}
      />

      {RESULT_DIMENSIONS.map((dim) => (
        <div
          key={dim.id}
          className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-3"
        >
          <h3 className="font-['Playfair_Display'] text-sm text-stone-900">
            {dim.title}
          </h3>
          <p className="text-[11px] text-stone-400 mt-0.5 mb-2">{dim.subtitle}</p>

          {dim.fields ? (
            dim.fields.map((field) => (
              <div key={field.id} className="mb-2 last:mb-0">
                <p className="text-[11px] text-stone-400 py-1">{field.label}</p>
                <div className="flex flex-col gap-0.5">
                  {field.options.map((opt) => {
                    const selected = form[field.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setValue(field.id, opt.id)}
                        className="w-full flex items-center gap-3 py-1 text-left cursor-pointer"
                      >
                        {selected ? (
                          <CheckSquare size={18} className="text-stone-900 shrink-0" />
                        ) : (
                          <Square size={18} className="text-stone-400 shrink-0" />
                        )}
                        <span className="text-sm text-stone-700">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col gap-0.5">
              {dim.options.map((opt) => {
                const selected = form[dim.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setValue(dim.id, opt.id)}
                    className="w-full flex items-center gap-3 py-1 text-left cursor-pointer"
                  >
                    {selected ? (
                      <CheckSquare size={18} className="text-stone-900 shrink-0" />
                    ) : (
                      <Square size={18} className="text-stone-400 shrink-0" />
                    )}
                    <span className="text-sm text-stone-700">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ))}

      <button
        onClick={save}
        disabled={!allFilled}
        className="mt-2 w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
      >
        Continue
      </button>
    </div>
  );
}

// ── Review: result + reflection + close ─────────────────────

function resultToDisplay(result) {
  if (!result) return [];
  return RESULT_DIMENSIONS.map((dim) => {
    if (dim.fields) {
      return {
        title: dim.title,
        lines: dim.fields.map((f) => {
          const opt = f.options.find((o) => o.id === result[f.id]);
          return `${f.label}: ${opt ? opt.label : '—'}`;
        }),
      };
    }
    const opt = dim.options.find((o) => o.id === result[dim.id]);
    return { title: dim.title, lines: [opt ? opt.label : '—'] };
  });
}

function ResultSummary({ result }) {
  const dims = resultToDisplay(result);
  return (
    <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
      {dims.map((dim) => (
        <div
          key={dim.title}
          className="p-3 border-b border-stone-100 last:border-b-0"
        >
          <p className="text-[10px] uppercase tracking-wider text-stone-400">
            {dim.title}
          </p>
          {dim.lines.map((l) => (
            <p key={l} className="text-xs text-stone-700 mt-0.5">
              {l}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

function ReviewView({ run, onRefresh }) {
  const navigate = useNavigate();
  const [reflectionText, setReflectionText] = useState('');
  const [shareToResonance, setShareToResonance] = useState(true);
  const plan = checklistFor(run.planChoice);

  const handleClose = async () => {
    const content = reflectionText.trim();
    if (shareToResonance && content) {
      await saveReflection({
        source: 'eating',
        sourceDetail: `Challenge: ${plan.name} · ${plan.planName}`,
        content,
      });
    }
    closeChallenge(content);
    navigate('/tao-weight');
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to="/tao-weight"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Tao Weight
      </Link>

      <Header
        title="Your Result"
        subtitle={`${plan.name} · ${plan.planName} — four weeks, captured.`}
      />

      <ResultSummary result={run.result} />

      <div className="mt-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
          Reflection
        </p>
        <p className="text-stone-500 text-sm leading-relaxed mb-4">
          How did this plan work for you? Could you keep living with it?
        </p>
        <ReflectionSpace
          reflectionText={reflectionText}
          onReflectionChange={setReflectionText}
          shareToResonance={shareToResonance}
          onShareToggle={() => setShareToResonance((v) => !v)}
        />
      </div>

      <button
        onClick={handleClose}
        className="w-full py-3.5 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
      >
        Close Challenge
      </button>
    </div>
  );
}

// ── History: completed runs, expandable to their result ─────

function HistoryList({ runs }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="mt-6">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
        Past Challenges
      </p>
      <div className="flex flex-col gap-2">
        {runs.map((run) => {
          const plan = checklistFor(run.planChoice);
          const isOpen = openId === run.id;
          return (
            <div
              key={run.id}
              className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : run.id)}
                className="w-full flex items-center justify-between px-4 py-3 cursor-pointer"
              >
                <span className="text-sm text-stone-700">
                  {plan.name} · {plan.planName}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-stone-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-3 pb-3">
                  <ResultSummary result={run.result} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
