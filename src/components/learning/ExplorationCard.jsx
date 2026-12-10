// ExplorationCard — A single Journey exploration (legacy cards without a
// template). An exploration is an opportunity for awareness and practice —
// NOT a task.
//
// Uses the same folded card shell as ExplorationEntryCard: the invitation is
// folded behind "About", the purpose one-liner stays visible. The bottom-right
// keeps the legacy Insight three-choice and skip controls — functionally
// unchanged.
//
// Still prohibited:
//   ❌ Percentage     ❌ Progress bar
//   ❌ "Day X of Y"   ❌ Completion rate / streak

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import ExplorationCardShell, { engagementBadge } from './ExplorationCardShell';

const INSIGHT_OPTIONS = [
  { value: 'explored', label: 'Explored' },
  { value: 'partially_explored', label: 'Partially Explored' },
  { value: 'not_sure', label: 'Not Sure' },
];

function ExplorationCard({
  practice,
  engagement = null,
  onInsight,
  onSkip,
  open,
  onToggle,
}) {
  const { order, title, invitation, purpose, durationHint } = practice;
  const [insightOpen, setInsightOpen] = useState(false);
  const isSkipped = engagement?.state === 'skipped';

  const footerRight = (onInsight || onSkip) && (
    <div className="flex items-center gap-2.5 shrink-0">
      {onInsight && (
        <button
          onClick={() => setInsightOpen((v) => !v)}
          aria-expanded={insightOpen}
          className="flex items-center gap-1 text-[12.5px] text-[#a2937a] hover:text-[#8a7a5c] transition-colors cursor-pointer"
        >
          <Sparkles size={13} />
          Insight
        </button>
      )}
      {onSkip && (
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#a2937a]">
            {isSkipped ? 'skipped' : 'skip'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isSkipped}
            onClick={onSkip}
            className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
              isSkipped ? 'bg-[#3d362b]' : 'bg-[#e3d9c6]'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 size-4 rounded-full bg-white transition-transform ${
                isSkipped ? 'translate-x-4' : ''
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <ExplorationCardShell
      order={order}
      title={title}
      days={durationHint}
      purpose={purpose}
      badge={engagementBadge(engagement)}
      open={open}
      onToggle={onToggle}
      footerRight={footerRight}
      footerBelow={
        insightOpen && onInsight ? (
          <div className="flex flex-col gap-1.5 mt-2 ml-8">
            {INSIGHT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onInsight(opt.value);
                  setInsightOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 rounded-lg border border-stone-200 text-sm text-stone-700 hover:border-stone-400 transition-colors"
              >
                {opt.label}
              </button>
            ))}
          </div>
        ) : null
      }
    >
      {invitation}
    </ExplorationCardShell>
  );
}

export default ExplorationCard;
