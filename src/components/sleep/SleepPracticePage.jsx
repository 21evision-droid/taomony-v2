// SleepPracticePage — shared practice page for the Sleep module's Basic and
// Advanced sub-modules. Both follow the same top-to-bottom architecture:
//   title (title + one-line intro) → categorized guidance videos →
//   optional content skeleton → execution record (weekly accordion + nightly
//   3-way status + weekly submit + Harvest).
//
// Config props:
//   tier            — 'basic' | 'advanced' (scopes the cycle store + harvest)
//   title           — page title ('Basic' | 'Advanced')
//   subtitle        — one-line intro under the title
//   videos          — [{ id, title, videoUrl }] category slots
//   routine         — { part1, part2 } reminder list items (Monday view)
//   contentSections — null | [{ id, title, tabs? }] section cards; tabs are
//                     [{ id, title, subtitle, content? }] sub-accordions; the
//                     'steps' tab hosts the weekly cycle
//   mondaySteps     — null | { intro, steps[] }; the 'steps' tab's Monday
//                     panel shows this full practice instead of the routine
//   backTo          — link target for the back arrow ('/sleep')
//
// The nightly record is the redesigned light model: each day records ONE
// overall status (Practiced / Partly Practiced / Skipped); Monday shows the
// full routine reminder, Tue–Sun show only the day's status.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BedDouble,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  CircleDashed,
  CircleOff,
  Eye,
  Info,
  Lightbulb,
  ListOrdered,
  Play,
  Square,
  Sun,
} from 'lucide-react';
import {
  DAY_LABELS,
  DAY_STATUSES,
  DAILY_QUOTES,
  WEEKS_PER_CYCLE,
  MIN_CHECKINS,
  CHECKED_IN_STATUSES,
} from '../../data/sleepMock';
import {
  getActiveCycle,
  getLastCompletedCycle,
  startCycle,
  setDayStatus,
  submitWeek,
  nextStartableMonday,
  formatDateKey,
  dayKeyAt,
  isCurrentWeekOpen,
  dayIndexForToday,
} from '../../data/sleepStore';
import { isOrientationComplete } from '../../data/sleepOrientationStore';
import HarvestSection from './HarvestSection';
import MeditationVideoPlayer from '../meditation/MeditationVideoPlayer';

const STATUS_ICONS = {
  practiced: CheckCircle2,
  partly: CircleDashed,
  skipped: CircleOff,
};

const STATUS_DOTS = {
  practiced: 'bg-stone-900',
  partly: 'bg-amber-400',
  skipped: 'bg-stone-300',
};

// Cycle rules — shown collapsed inside "How it works".
const HOW_IT_WORKS = [
  'Six gentle steps — five before bed, one in bed',
  'Each night, simply note how it went',
  'Practiced, Partly Practiced, or Skipped — your call',
  'Weekly check-in — at least 5 of 7 days',
  '4 weeks, Monday to Sunday',
  'A missed week restarts the following Monday',
  'Finish all 4 weeks to unlock Harvest & Reflection',
];

export default function SleepPracticePage({
  tier,
  title,
  subtitle,
  videos,
  routine,
  contentSections,
  mondaySteps = null,
  backTo,
  videoLayout = 'stack',
  videoSlogan = null,
  dailyQuotes = DAILY_QUOTES,
}) {
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);

  const active = getActiveCycle(tier);
  const lastCompleted = getLastCompletedCycle(tier);
  const [error, setError] = useState(null);
  const [videoItem, setVideoItem] = useState(null);
  const orientationDone = isOrientationComplete();

  // ── Cycle completed ────────────────────────────────────────
  if (!active && lastCompleted) {
    return (
      <CompletedView
        title={title}
        tier={tier}
        backTo={backTo}
        orientationDone={orientationDone}
        onRestart={() => {
          const res = startCycle(tier);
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
        tier={tier}
        title={title}
        subtitle={subtitle}
        videos={videos}
        routine={routine}
        contentSections={contentSections}
        mondaySteps={mondaySteps}
        backTo={backTo}
        videoLayout={videoLayout}
        videoSlogan={videoSlogan}
        orientationDone={orientationDone}
        onStart={() => {
          startCycle(tier);
          refresh();
        }}
        videoItem={videoItem}
        onWatch={setVideoItem}
      />
    );
  }

  // ── Active cycle ───────────────────────────────────────────
  const week = active.currentWeek;
  const checkedDays = Object.values(week.checkins).filter((status) =>
    CHECKED_IN_STATUSES.includes(status)
  ).length;
  const weekOpen = isCurrentWeekOpen(active);
  const todayIndex = dayIndexForToday(week.anchorMonday);

  const handleSetStatus = (dayIndex, status) => {
    setDayStatus(tier, dayIndex, status);
    refresh();
  };

  const handleSubmit = () => {
    const res = submitWeek(tier);
    if (res.result === 'cycle_completed' || res.result === 'week_completed') {
      setError(null);
    } else {
      setError(
        `Record at least ${MIN_CHECKINS} days (Practiced or Partly Practiced) to finish this week.`
      );
    }
    refresh();
  };

  const hasStepsTab = !!contentSections?.some((s) =>
    s.tabs?.some((t) => t.id === 'steps')
  );

  const cycleRecord = {
    weekNumber: week.weekNumber,
    anchorMonday: week.anchorMonday,
    checkins: week.checkins,
    checkedDays,
    todayIndex,
    weekOpen,
    editable: orientationDone,
    orientationDone,
    error,
    routine,
    mondaySteps,
    dailyQuotes,
    onSetStatus: handleSetStatus,
    onSubmit: handleSubmit,
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to={backTo}
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Taomony Sleep
      </Link>

      <Header title={title} subtitle={subtitle} />

      <VideoSection
        videos={videos}
        layout={videoLayout}
        slogan={videoSlogan}
        onWatch={setVideoItem}
      />

      {contentSections && (
        <ContentSkeleton sections={contentSections} cycle={cycleRecord} />
      )}

      {!hasStepsTab && <WeeklyRecord record={cycleRecord} />}

      {videoItem && (
        <MeditationVideoPlayer
          title={videoItem.title}
          videoUrl={videoItem.videoUrl}
          durationSeconds={30}
          mode="preview"
          onClose={() => setVideoItem(null)}
        />
      )}
    </div>
  );
}

// ── Weekly execution record ──────────────────────────────────
// The active week's record: week header, error / orientation notices, the
// Mon–Sun accordion, and the week submit button. Rendered in the main flow
// (Basic) or inside the 'steps' tab of a Practice card (Advanced).

function WeeklyRecord({ record }) {
  const {
    weekNumber,
    anchorMonday,
    checkins,
    checkedDays,
    todayIndex,
    weekOpen,
    editable,
    orientationDone,
    error,
    routine,
    mondaySteps,
    dailyQuotes,
    onSetStatus,
    onSubmit,
  } = record;

  return (
    <>
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-base text-stone-900">
            Week {weekNumber} of {WEEKS_PER_CYCLE}
          </h3>
          <span className="text-stone-400 text-xs">
            {checkedDays}/{MIN_CHECKINS} days
          </span>
        </div>
        <p className="text-stone-500 text-xs">
          {weekOpen
            ? `Week of ${formatDateKey(anchorMonday)}`
            : `Begins ${formatDateKey(anchorMonday)}`}
        </p>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {!orientationDone && (
        <OrientationNotice text="Complete Orientation to record your practice." />
      )}

      {!weekOpen ? (
        <div className="bg-white rounded-xl p-5 border border-stone-100 shadow-sm text-center">
          <p className="text-stone-500 text-sm">
            Week {weekNumber} begins on{' '}
            <span className="font-medium text-stone-800">
              {formatDateKey(anchorMonday)}
            </span>
            .
          </p>
          <p className="text-stone-400 text-xs mt-2">
            The next week always starts on a Monday.
          </p>
        </div>
      ) : (
        <WeekAccordion
          key={anchorMonday}
          weekNumber={weekNumber}
          anchorMonday={anchorMonday}
          checkins={checkins}
          todayIndex={todayIndex}
          editable={editable}
          routine={routine}
          mondaySteps={mondaySteps}
          dailyQuotes={dailyQuotes}
          onSetStatus={onSetStatus}
        />
      )}

      {weekOpen && (
        <>
          <button
            onClick={onSubmit}
            disabled={checkedDays < MIN_CHECKINS || !orientationDone}
            className="mt-4 w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Complete Week Check-in
          </button>
          <p className="text-stone-400 text-xs text-center mt-2">
            {!orientationDone
              ? 'Complete Orientation to submit your week.'
              : checkedDays < MIN_CHECKINS
              ? `Record at least ${MIN_CHECKINS} days (Practiced or Partly Practiced) to finish this week.`
              : 'Submitting early locks in this week; the next begins Monday.'}
          </p>
        </>
      )}
    </>
  );
}

// ── Header ───────────────────────────────────────────────────

function Header({ title, subtitle }) {
  return (
    <div className="mt-4 mb-6 text-center">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
        Taomony Sleep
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

// ── Categorized guidance videos ─────────────────────────────

function VideoSection({ videos, layout, slogan, onWatch }) {
  if (!videos || videos.length === 0) return null;

  if (layout === 'tabs') {
    return <VideoTabs videos={videos} slogan={slogan} onWatch={onWatch} />;
  }

  const compact = layout === 'row';
  return (
    <div
      className={
        compact
          ? 'grid grid-cols-2 gap-3 mb-6'
          : 'flex flex-col gap-3 mb-6'
      }
    >
      {videos.map((video) => (
        <VideoSlot
          key={video.id}
          video={video}
          slogan={slogan}
          compact={compact}
          onWatch={onWatch}
        />
      ))}
    </div>
  );
}

// Tabs layout — one video at a time; the category tabs above switch between them.
function VideoTabs({ videos, slogan, onWatch }) {
  const [activeId, setActiveId] = useState(videos[0].id);
  const active = videos.find((v) => v.id === activeId) || videos[0];

  return (
    <div className="mb-6">
      <div className="flex gap-2 mb-3">
        {videos.map((v) => {
          const isActive = v.id === active.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setActiveId(v.id)}
              className={`flex-1 py-2 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
              }`}
            >
              {v.title}
            </button>
          );
        })}
      </div>
      <VideoSlot
        video={active}
        slogan={slogan}
        compact={false}
        showTitle={false}
        onWatch={onWatch}
      />
    </div>
  );
}

function VideoSlot({ video, slogan, compact, onWatch, showTitle = true }) {
  return (
    <button
      type="button"
      onClick={() => onWatch(video)}
      className="w-full bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden text-left cursor-pointer hover:shadow-md hover:border-stone-200 transition-all"
    >
      {showTitle && (
        <div className={compact ? 'px-3 py-2' : 'px-4 py-3'}>
          <p
            className={`${
              compact ? 'text-xs' : 'text-sm'
            } font-medium text-stone-800`}
          >
            {video.title}
          </p>
        </div>
      )}
      <div className="relative w-full bg-[#2c2416] pb-[56.25%]">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3 text-center">
          <Play size={compact ? 14 : 22} className="text-[#faf6ef]" />
          {slogan ? (
            slogan.map((line) => (
              <p
                key={line}
                className={`${
                  compact ? 'text-[10px]' : 'text-xs'
                } text-[#faf6ef] leading-snug`}
              >
                {line}
              </p>
            ))
          ) : (
            <p className="text-[#cbbf9e] text-xs">
              Silent demonstration video — coming soon
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

// ── Content skeleton (Advanced only) ────────────────────────

function ContentSkeleton({ sections, cycle }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="mb-6">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
        Practice
      </p>
      <div className="flex flex-col gap-2">
        {sections.map((s) => {
          const isOpen = openId === s.id;
          const hasTabs = !!s.tabs;
          return (
            <div
              key={s.id}
              className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden"
            >
              {hasTabs ? (
                <>
                  <div className="px-4 pt-3">
                    <h3 className="font-['Playfair_Display'] text-base text-stone-800">
                      {s.title}
                    </h3>
                  </div>
                  <div className="px-4 py-3">
                    <SectionContent section={s} cycle={cycle} />
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : s.id)}
                    className="w-full flex items-center justify-between px-4 py-3 cursor-pointer"
                  >
                    <h3 className="font-['Playfair_Display'] text-base text-stone-800">
                      {s.title}
                    </h3>
                    <ChevronDown
                      size={16}
                      className={`text-stone-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 border-t border-stone-100 pt-3">
                      <SectionContent section={s} cycle={cycle} />
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// SectionContent — body of an expanded Practice card. Cards that define
// `tabs` render as stacked sub-accordions; cards without content show a
// placeholder.
function SectionContent({ section, cycle }) {
  if (section.tabs) {
    return <TabbedContent tabs={section.tabs} cycle={cycle} />;
  }
  return <p className="text-stone-300 text-xs">Content coming soon</p>;
}

// Icons shown on the left of each Practice sub-tab, keyed by tab id.
const TAB_ICONS = {
  about: Info,
  steps: ListOrdered,
};

// Icons shown beside each The Steps item, keyed by the step's `icon` field.
const STEP_ICONS = {
  eye: Eye,
  sun: Sun,
  bed: BedDouble,
};

// TabbedContent — stacked sub-tabs (e.g. About / The Steps). Each tab shows
// an icon + title + subtitle and expands in place; only one tab is open at a
// time.
function TabbedContent({ tabs, cycle }) {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="flex flex-col gap-2">
      {tabs.map((tab) => {
        const isOpen = activeId === tab.id;
        const Icon = TAB_ICONS[tab.id] ?? Info;
        return (
          <div
            key={tab.id}
            className="border border-stone-100 rounded-lg overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setActiveId(isOpen ? null : tab.id)}
              className="w-full flex items-center justify-between px-3 py-2.5 cursor-pointer text-left"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon size={18} className="text-stone-400 shrink-0" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-stone-800">
                    {tab.title}
                  </span>
                  {tab.subtitle && (
                    <span className="block text-xs text-stone-400 mt-0.5">
                      {tab.subtitle}
                    </span>
                  )}
                </span>
              </span>
              <ChevronDown
                size={16}
                className={`text-stone-400 transition-transform duration-200 shrink-0 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-3 pb-3 border-t border-stone-100 pt-2.5">
                <TabBody tab={tab} cycle={cycle} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// TabBody — content of an expanded sub-tab. The 'steps' tab hosts the weekly
// cycle; anything else with `content` renders as prose (About).
function TabBody({ tab, cycle }) {
  if (tab.id === 'steps') {
    return <StepsCycleBody cycle={cycle} />;
  }
  if (!tab.content) {
    return <p className="text-stone-300 text-xs">Content coming soon</p>;
  }
  return <AboutBody content={tab.content} />;
}

// StepsCycleBody — the 'steps' tab body. With an active record it renders the
// full weekly execution record; in the Intro preview it renders the locked
// Mon–Sun accordion.
function StepsCycleBody({ cycle }) {
  if (!cycle) {
    return <p className="text-stone-300 text-xs">Content coming soon</p>;
  }
  if (cycle.onSubmit) {
    return <WeeklyRecord record={cycle} />;
  }
  return (
    <WeekAccordion
      weekNumber={cycle.weekNumber}
      anchorMonday={cycle.anchorMonday}
      checkins={cycle.checkins}
      todayIndex={cycle.todayIndex}
      editable={cycle.editable}
      routine={cycle.routine}
      mondaySteps={cycle.mondaySteps}
      dailyQuotes={cycle.dailyQuotes}
      onSetStatus={cycle.onSetStatus}
    />
  );
}

// AboutBody — heading + long prose body. The body is clamped to a short
// preview by default; "Show more" reveals the full text.
function AboutBody({ content }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <h4 className="text-sm font-medium text-stone-800">
        {content.heading}
      </h4>
      <p
        className={`text-sm text-stone-500 leading-relaxed mt-1.5 whitespace-pre-line ${
          expanded ? '' : 'line-clamp-3'
        }`}
      >
        {content.body}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="mt-2 text-xs font-medium text-stone-500 underline hover:text-stone-700 transition-colors cursor-pointer"
      >
        {expanded ? 'Show less' : 'Show more'}
      </button>
    </div>
  );
}

// StepsBody — intro line + ordered steps. Each step carries a tappable
// checkbox and a step icon on its left, mirroring the Tao Weight item rows.
function StepsBody({ content }) {
  const [checked, setChecked] = useState({});

  return (
    <div>
      {content.intro && (
        <p className="text-sm text-stone-500 leading-relaxed mb-3">
          {content.intro}
        </p>
      )}
      <div className="flex flex-col gap-3">
        {content.steps.map((step) => {
          const Icon = STEP_ICONS[step.icon] ?? Eye;
          const isChecked = !!checked[step.id];
          return (
            <div key={step.id} className="flex items-start gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setChecked((c) => ({ ...c, [step.id]: !c[step.id] }))
                }
                aria-pressed={isChecked}
                aria-label={`Mark "${step.title}" as done`}
                className="shrink-0 mt-0.5 cursor-pointer text-stone-400 hover:text-stone-700 transition-colors"
              >
                {isChecked ? (
                  <CheckSquare size={18} className="text-stone-900" />
                ) : (
                  <Square size={18} />
                )}
              </button>
              <Icon size={18} className="text-stone-900 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h5 className="text-sm font-medium text-stone-800 leading-snug">
                  {step.title}
                </h5>
                <p className="text-sm text-stone-500 leading-relaxed mt-1">
                  {step.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Weekly task-list accordion ───────────────────────────────

function WeekAccordion({
  weekNumber,
  anchorMonday,
  checkins,
  todayIndex,
  editable,
  routine,
  mondaySteps,
  dailyQuotes,
  onSetStatus,
}) {
  // Monday (day 0) is open by default; only one day is open at a time.
  const [openDay, setOpenDay] = useState(0);

  return (
    <div className="flex flex-col gap-2">
      {DAY_LABELS.map((label, i) => {
        const date = formatDateKey(dayKeyAt(anchorMonday, i));
        const status = checkins?.[i];
        const isOpen = openDay === i;
        const isToday = i === todayIndex;
        const quote = dailyQuotes
          ? dailyQuotes[(weekNumber - 1) * 7 + i] || ''
          : '';

        return (
          <DayPanel
            key={label}
            label={label}
            date={date}
            quote={quote}
            status={status}
            isOpen={isOpen}
            isToday={isToday}
            isMonday={i === 0}
            editable={editable && i <= todayIndex}
            routine={routine}
            mondaySteps={mondaySteps}
            onToggle={() => setOpenDay(isOpen ? null : i)}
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
  quote,
  status,
  isOpen,
  isToday,
  isMonday,
  editable,
  routine,
  mondaySteps,
  onToggle,
  onSetStatus,
}) {
  const [routineOpen, setRoutineOpen] = useState(isMonday);
  const hasRoutine =
    (routine?.part1?.length || 0) + (routine?.part2?.length || 0) > 0;

  return (
    <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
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
          {status && (
            <span className={`size-2 rounded-full ${STATUS_DOTS[status]}`} />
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
          {quote && <p className="text-xs italic text-stone-500 mb-3">{quote}</p>}

          {isMonday && mondaySteps ? (
            <StepsBody content={mondaySteps} />
          ) : (
            <>
              {!isMonday && hasRoutine && !routineOpen && (
                <button
                  type="button"
                  onClick={() => setRoutineOpen(true)}
                  className="text-xs text-stone-300 hover:text-stone-500 transition-colors mb-3"
                >
                  Review this week&rsquo;s routine ▸
                </button>
              )}

              {(isMonday || routineOpen) && hasRoutine && (
                <RoutineList routine={routine} />
              )}
            </>
          )}

          {!(isMonday && mondaySteps) && (
            <DayStatusPicker
              value={status}
              editable={editable}
              onChange={onSetStatus}
            />
          )}
        </div>
      )}
    </div>
  );
}

// ── The routine reminder list (no checkboxes) ───────────────

function RoutineList({ routine }) {
  const part1 = routine?.part1 || [];
  const part2 = routine?.part2 || [];
  const title = routine?.title;
  const isEmpty = part1.length === 0 && part2.length === 0;

  if (isEmpty) {
    return (
      <p className="text-xs italic text-stone-400 mb-3">
        Guidance for this practice is coming soon.
      </p>
    );
  }

  return (
    <div>
      {title && (
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={14} className="text-stone-400 shrink-0" />
          <p className="font-['Playfair_Display'] text-sm text-stone-900">
            {title}
          </p>
        </div>
      )}

      {part1.length > 0 && (
        <>
          <p className="text-[11px] text-stone-400 uppercase tracking-wider mb-1">
            Before lying down
          </p>
          <div className="flex flex-col">
            {part1.map((item) => (
              <RoutineItem key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {part2.length > 0 && (
        <>
          <p className="text-[11px] text-stone-400 uppercase tracking-wider mt-3 mb-1">
            After lying down
          </p>
          <div className="flex flex-col">
            {part2.map((item) => (
              <RoutineItem key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function RoutineItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-2">
      <div className="flex items-center gap-2">
        <span className="text-sm text-stone-700 flex-1">{item.title}</span>
        {item.description && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Collapse steps' : 'Expand steps'}
            className="shrink-0 text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
          >
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}
      </div>
      {open && item.description && (
        <p className="text-xs text-stone-500 leading-relaxed mt-1.5 whitespace-pre-line">
          {item.description}
        </p>
      )}
    </div>
  );
}

// ── Day status picker — one vertical 3-way choice ───────────

function DayStatusPicker({ value, editable, onChange }) {
  return (
    <div className="mt-3">
      <div className="rounded-xl border border-stone-200 overflow-hidden divide-y divide-stone-100">
        {DAY_STATUSES.map((s) => {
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

function IntroView({
  tier,
  title,
  subtitle,
  videos,
  routine,
  contentSections,
  mondaySteps,
  backTo,
  videoLayout,
  videoSlogan,
  orientationDone,
  onStart,
  videoItem,
  onWatch,
}) {
  const isMonday = new Date().getDay() === 1;
  const previewAnchor = nextStartableMonday();

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to={backTo}
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Taomony Sleep
      </Link>

      <Header title={title} subtitle={subtitle} />

      <VideoSection
        videos={videos}
        layout={videoLayout}
        slogan={videoSlogan}
        onWatch={onWatch}
      />

      {contentSections && (
        <ContentSkeleton
          sections={contentSections}
          cycle={{
            weekNumber: 1,
            anchorMonday: previewAnchor,
            checkins: {},
            todayIndex: -1,
            editable: false,
            routine,
            mondaySteps,
            onSetStatus: null,
          }}
        />
      )}

      {/* How it works — plain text, click to expand */}
      <HowItWorks />

      <p className="text-stone-400 text-xs text-center mt-3 mb-3">
        A cycle can only start on a Monday. Next start:{' '}
        {formatDateKey(previewAnchor)}.
      </p>

      {!orientationDone && (
        <OrientationNotice text="Complete Orientation to start your practice." />
      )}

      <button
        onClick={onStart}
        disabled={!isMonday || !orientationDone}
        className="w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
      >
        Start Sleep Practice
      </button>

      {/* Harvest — options visible, but submit is gated on cycle completion */}
      <HarvestSection tier={tier} disabled />

      {videoItem && (
        <MeditationVideoPlayer
          title={videoItem.title}
          videoUrl={videoItem.videoUrl}
          durationSeconds={30}
          mode="preview"
          onClose={() => onWatch(null)}
        />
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

// ── Orientation gate notice ──────────────────────────────────

function OrientationNotice({
  text = 'Complete Orientation to unlock practice.',
}) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
      {text}{' '}
      <Link to="/sleep/orientation" className="font-medium underline">
        Go to Orientation
      </Link>
    </div>
  );
}

// ── Cycle completed ──────────────────────────────────────────

function CompletedView({ title, tier, backTo, orientationDone, onRestart, error }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to={backTo}
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Taomony Sleep
      </Link>

      <div className="mt-4 mb-6 text-center">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
          Taomony Sleep
        </p>
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-2">
          {title} Complete
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          You finished all {WEEKS_PER_CYCLE} weeks of the practice.
        </p>
      </div>

      <div className="size-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-6">
        <span className="text-2xl">🌙</span>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800 mb-3">
          {error}
        </div>
      )}

      {!orientationDone && (
        <OrientationNotice text="Complete Orientation to submit your Harvest and restart." />
      )}

      {/* Harvest — embedded; submit is enabled once the cycle is complete */}
      <HarvestSection
        tier={tier}
        disabled={!orientationDone}
        disabledHint="Complete Orientation to submit your Harvest."
      />

      {/* Restart options */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mt-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
          Continue your practice
        </p>
        <button
          onClick={onRestart}
          disabled={!orientationDone}
          className="w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
        >
          Restart {title}
        </button>
        <button
          onClick={() => navigate(backTo)}
          className="mt-2 w-full py-3 rounded-xl bg-stone-100 text-stone-700 text-sm font-medium hover:bg-stone-200 transition-colors cursor-pointer"
        >
          Back to Sleep
        </button>
      </div>
    </div>
  );
}
