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
//   contentSections — null | [{ id, title, annotation }] skeleton titles
//   backTo          — link target for the back arrow ('/sleep')
//
// The nightly record is the redesigned light model: each day records ONE
// overall status (Practiced / Partly Practiced / Skipped); Monday shows the
// full routine reminder, Tue–Sun show only the day's status.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  CircleDashed,
  CircleOff,
  Lightbulb,
  Play,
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

  // ── Cycle completed ────────────────────────────────────────
  if (!active && lastCompleted) {
    return (
      <CompletedView
        title={title}
        tier={tier}
        backTo={backTo}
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
        backTo={backTo}
        videoLayout={videoLayout}
        videoSlogan={videoSlogan}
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

      {contentSections && <ContentSkeleton sections={contentSections} />}

      {/* Week header */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-base text-stone-900">
            Week {week.weekNumber} of {WEEKS_PER_CYCLE}
          </h3>
          <span className="text-stone-400 text-xs">
            {checkedDays}/{MIN_CHECKINS} days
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
          weekNumber={week.weekNumber}
          anchorMonday={week.anchorMonday}
          checkins={week.checkins}
          todayIndex={todayIndex}
          editable
          routine={routine}
          dailyQuotes={dailyQuotes}
          onSetStatus={handleSetStatus}
        />
      )}

      {weekOpen && (
        <>
          <button
            onClick={handleSubmit}
            disabled={checkedDays < MIN_CHECKINS}
            className="mt-4 w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Complete Week Check-in
          </button>
          <p className="text-stone-400 text-xs text-center mt-2">
            {checkedDays < MIN_CHECKINS
              ? `Record at least ${MIN_CHECKINS} days (Practiced or Partly Practiced) to finish this week.`
              : 'Submitting early locks in this week; the next begins Monday.'}
          </p>
        </>
      )}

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

function ContentSkeleton({ sections }) {
  return (
    <div className="mb-6">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
        Practice
      </p>
      <div className="flex flex-col gap-2">
        {sections.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-xl border border-stone-100 shadow-sm px-4 py-3"
          >
            <h3 className="font-['Playfair_Display'] text-base text-stone-800">
              {s.title}
            </h3>
            {s.annotation && (
              <p className="text-stone-400 text-xs mt-0.5">{s.annotation}</p>
            )}
            <p className="text-stone-300 text-xs mt-1">Content coming soon</p>
          </div>
        ))}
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
  onToggle,
  onSetStatus,
}) {
  const [routineOpen, setRoutineOpen] = useState(isMonday);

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

          {!isMonday && !routineOpen && (
            <button
              type="button"
              onClick={() => setRoutineOpen(true)}
              className="text-xs text-stone-300 hover:text-stone-500 transition-colors mb-3"
            >
              Review this week&rsquo;s routine ▸
            </button>
          )}

          {routineOpen && <RoutineList routine={routine} />}

          <DayStatusPicker
            value={status}
            editable={editable}
            onChange={onSetStatus}
          />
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
  backTo,
  videoLayout,
  videoSlogan,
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

      {contentSections && <ContentSkeleton sections={contentSections} />}

      {/* How it works — plain text, click to expand */}
      <HowItWorks />

      {/* Weekly preview — locked until the cycle starts */}
      <WeekAccordion
        weekNumber={1}
        anchorMonday={previewAnchor}
        checkins={{}}
        todayIndex={-1}
        editable={false}
        routine={routine}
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

// ── Cycle completed ──────────────────────────────────────────

function CompletedView({ title, tier, backTo, onRestart, error }) {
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

      {/* Harvest — embedded; submit is enabled once the cycle is complete */}
      <HarvestSection tier={tier} />

      {/* Restart options */}
      <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mt-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
          Continue your practice
        </p>
        <button
          onClick={onRestart}
          className="w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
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
