// JourneyStatus — Displays the Journey's lifecycle state.
// Shows dates and status — NOT progress, NOT streaks, NOT Day X/Y.
//
// Prohibited:
//   ❌ Day 3 / 7       ❌ 43% complete
//   ❌ Streak count    ❌ Progress bar

import { CYCLE_DAYS } from '../../data/journeyStore';

function JourneyStatus({
  status = 'active',
  durationDays,
  startedAt,
  expiresAt,
  endedAt,
}) {
  // Format: "Aug 7, 2026"
  const fmt = (date) =>
    date
      ? date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      : '';

  if (status === 'closed') {
    return (
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-1.5 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-emerald-600 font-medium">Closed</span>
        </span>
        <span className="text-stone-400 text-xs">
          Started {fmt(startedAt)} &middot; Closed {fmt(endedAt)}
        </span>
      </div>
    );
  }

  if (status === 'expired') {
    return (
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-1.5 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
          <span className="text-stone-500 font-medium">Expired</span>
        </span>
        <span className="text-stone-400 text-xs">
          Started {fmt(startedAt)} &middot; Expired {fmt(endedAt)}
        </span>
      </div>
    );
  }

  // active (default) — "Exploring", not "In Progress"
  return (
    <div className="flex flex-col gap-1">
      <span className="inline-flex items-center gap-1.5 text-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <span className="text-emerald-600 font-medium">Exploring</span>
      </span>

      {/* Dates — informational, not countdown */}
      <span className="text-stone-400 text-xs">
        Started {fmt(startedAt)} &middot; Available until {fmt(expiresAt)}
      </span>
      <span className="text-stone-400 text-xs">
        {durationDays}-day exploration &middot; {CYCLE_DAYS}-day cycle
      </span>
    </div>
  );
}

export default JourneyStatus;
