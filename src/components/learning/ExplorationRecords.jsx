// ExplorationRecords — the append-only log of finished explorations.
//
// Shown on JourneyView in both the active and closed/expired states.
// Newest first; each entry shows the completion date and exploration title,
// and expands to the claimed sentences with the platform's replies.
// This block has no sample — it uses the app's existing visual language.

import { useState } from 'react';
import { getExplorationRecords } from '../../data/explorationLogStore';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function ExplorationRecords({ journeyId }) {
  const [records] = useState(() => getExplorationRecords(journeyId));
  const [open, setOpen] = useState(() => new Set());

  if (!records.length) return null;

  const toggle = (i) => {
    const next = new Set(open);
    if (next.has(i)) {
      next.delete(i);
    } else {
      next.add(i);
    }
    setOpen(next);
  };

  return (
    <div className="mb-6">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
        Exploration records
      </p>
      <div className="flex flex-col gap-2">
        {records.map((record, i) => {
          const isOpen = open.has(i);
          return (
            <div
              key={record.completedAt}
              className="bg-white rounded-xl p-4 shadow-sm border border-stone-100"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-start justify-between gap-3 text-left"
              >
                <span className="text-stone-700 text-sm font-medium">
                  {record.title}
                </span>
                <span className="shrink-0 text-stone-400 text-xs">
                  {formatDate(record.completedAt)}
                </span>
              </button>

              {isOpen && (
                <div className="mt-3 border-t border-stone-100 pt-3 flex flex-col gap-3">
                  {record.pairs.map((pair, j) => (
                    <div key={j}>
                      <p className="text-stone-500 text-xs italic mb-1">
                        “{pair.sentence}”
                      </p>
                      <p className="text-stone-600 text-xs leading-relaxed">
                        {pair.response}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExplorationRecords;
