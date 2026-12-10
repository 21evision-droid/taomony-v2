// ExplorationEntryCard — entry point for the new interactive exploration
// template (screens 1–4). Renders the same card shell as ExplorationCard,
// but replaces the Insight + skip controls with a single "Open exploration"
// action. Used only by cards that have a template in explorationTemplates.js.
//
// ExplorationCard.jsx is intentionally NOT reused here, so its Insight and
// skip controls stay untouched.

const STATE_LABELS = {
  explored: 'Explored',
  partially_explored: 'Partially Explored',
  not_sure: 'Not Sure',
};

function ExplorationEntryCard({ practice, engagement = null, onOpen }) {
  const { order, title, invitation, purpose, durationHint } = practice;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-300">
      <div className="flex items-start gap-3">
        {/* Order indicator — a simple number, not a progress marker */}
        <div className="flex items-center justify-center size-7 rounded-full bg-stone-100 text-stone-500 text-xs font-medium shrink-0">
          {order}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <h3 className="font-medium text-stone-900 text-sm">{title}</h3>
            {engagement && STATE_LABELS[engagement.state] && (
              <span className="shrink-0 text-[10px] font-medium text-stone-500 bg-stone-100 rounded-full px-2.5 py-1">
                {STATE_LABELS[engagement.state]}
              </span>
            )}
          </div>

          {durationHint && (
            <p className="text-stone-300 text-[10px] mb-2">{durationHint}</p>
          )}

          <p className="text-stone-600 text-xs leading-relaxed mb-2 whitespace-pre-line">
            {invitation}
          </p>

          {purpose && (
            <p className="text-stone-400 text-[11px] italic leading-relaxed">
              {purpose}
            </p>
          )}

          {onOpen && (
            <button
              onClick={onOpen}
              className="mt-4 w-full py-3 bg-white border border-stone-200 rounded-xl text-stone-700 font-medium text-sm hover:bg-stone-50 transition-colors"
            >
              Open exploration →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ExplorationEntryCard;
