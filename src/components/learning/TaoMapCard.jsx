// TaoMapCard — "Tao Map" card at the bottom of the Learning module.
// Shows one ended Tao Journey as a single narrative unit:
//   specific challenge → journey → 4 micro-tasks + results → Harvest → Reflection
//
// Collapsed by default: only the title + subtitle are visible, with an
// expand icon in the bottom-right corner. Expanding reveals the full unit
// (and a collapse icon in the same spot).
//
// Anti-gamification rules still apply here:
//   - results are plain text, not scores
//   - no streaks, progress bars, percentages, or color-coded evaluation
//   - expired is a closed cycle, not a failure

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getArchive } from '../../data/journeyStore';
import { getHarvestSelection } from '../../data/harvestStore';
import { TAO_JOURNEYS, SCENARIO_TAGS } from '../../data/learningMock';

const RESULT_LABELS = {
  explored: 'Explored',
  partially_explored: 'Partially Explored',
  not_sure: 'Not Sure',
  skipped: 'Skipped',
};

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Map each ended record into one narrative unit. `getArchive()` returns
// records newest-first, so `units[0]` is the most recent ended journey.
function buildUnits(archive) {
  return archive.map((record) => {
    const journey = TAO_JOURNEYS.find((j) => j.id === record.journeyId);
    const scenario = journey
      ? SCENARIO_TAGS.find((s) => s.id === journey.scenarioId)
      : null;

    const practices = journey?.content?.practices || [];
    const tasks = practices.map((p) => ({
      order: p.order,
      title: p.title,
      state: record.engagements?.[p.order]?.state, // undefined → not explored
    }));

    // Harvest only exists for journeys that reached the close stage — an
    // expired journey can never have a harvest selection.
    let harvest = [];
    if (record.status === 'closed' && journey?.content?.harvest) {
      harvest = getHarvestSelection(record.journeyId)
        .map((id) => journey.content.harvest.options.find((o) => o.id === id))
        .filter(Boolean)
        .map((o) => o.text);
    }

    return {
      id: `${record.journeyId}-${record.attempt}`,
      challenge: scenario?.titleEn,
      title: journey?.titleEn || 'Unknown Journey',
      end: record.closedAt || record.expiredAt,
      status: record.status,
      tasks,
      harvest,
      reflection: record.reflection?.text,
    };
  });
}

function TaoMapCard() {
  const units = buildUnits(getArchive());
  const [selectedId, setSelectedId] = useState(units[0]?.id ?? null);
  const [expanded, setExpanded] = useState(false);
  const selected = units.find((u) => u.id === selectedId) || units[0] || null;

  return (
    <section className="bg-white rounded-xl p-5 border border-stone-100 shadow-sm">
      {/* Header — title + subtitle; time-based selector only when expanded */}
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-['Playfair_Display'] text-lg text-stone-900">
            Tao Map
          </h2>
          <p className="text-stone-400 text-xs mt-0.5">
            Your Tao Journey through Practice
          </p>
        </div>
        {expanded && units.length > 1 && (
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            aria-label="Select a journey by date"
            className="shrink-0 max-w-[140px] text-xs text-stone-600 bg-stone-50 border border-stone-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-stone-400"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {fmtDate(u.end)} · {u.title}
              </option>
            ))}
          </select>
        )}
      </header>

      {expanded &&
        (selected ? (
          <div className="mt-4 pt-4 border-t border-stone-100">
            {/* Unit header — the challenge this journey responded to */}
            {selected.challenge && (
              <p className="text-stone-400 text-[10px] uppercase tracking-wider mb-1">
                {selected.challenge}
              </p>
            )}
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-['Playfair_Display'] text-base text-stone-900">
                {selected.title}
              </h3>
              <p className="shrink-0 text-[10px] text-stone-400">
                {fmtDate(selected.end)}
              </p>
            </div>
            <span
              className={`inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-full ${
                selected.status === 'closed'
                  ? 'text-stone-600 bg-stone-100'
                  : 'text-stone-400 bg-stone-50 border border-stone-200'
              }`}
            >
              {selected.status === 'closed' ? 'Encountered' : 'Expired'}
            </span>

            {/* Micro-tasks — each practice and its personal result */}
            <ul className="mt-4 flex flex-col gap-2">
              {selected.tasks.map((task) => (
                <li
                  key={task.order}
                  className="flex items-start justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <span className="flex items-center justify-center size-5 rounded-full bg-stone-100 text-stone-400 text-[10px] shrink-0">
                      {task.order}
                    </span>
                    <span className="text-stone-700 leading-relaxed">
                      {task.title}
                    </span>
                  </div>
                  <span className="shrink-0 text-stone-400 text-right">
                    {RESULT_LABELS[task.state] || 'Not explored'}
                  </span>
                </li>
              ))}
            </ul>

            {/* Harvest — what the user took from this journey (always shown) */}
            <div className="mt-4 pt-4 border-t border-stone-100">
              <p className="text-stone-400 text-[10px] uppercase tracking-wider mb-2">
                Harvest
              </p>
              {selected.harvest.length > 0 ? (
                <ul className="flex flex-col gap-1.5">
                  {selected.harvest.map((text) => (
                    <li
                      key={text}
                      className="text-stone-600 text-xs leading-relaxed"
                    >
                      {text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-stone-400 text-xs">
                  Nothing was recorded here.
                </p>
              )}
            </div>

            {/* Reflection — the full written reflection (always shown) */}
            <div className="mt-4 pt-4 border-t border-stone-100">
              <p className="text-stone-400 text-[10px] uppercase tracking-wider mb-2">
                Reflection
              </p>
              {selected.reflection ? (
                <p className="text-stone-600 text-xs leading-relaxed whitespace-pre-line italic">
                  {selected.reflection}
                </p>
              ) : (
                <p className="text-stone-400 text-xs">
                  Nothing was recorded here.
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="mt-4 pt-4 border-t border-stone-100 text-stone-400 text-xs text-center py-6">
            Your Tao Map will appear here after you close your first journey.
          </p>
        ))}

      {/* Expand / collapse toggle — bottom-right corner */}
      <div className="flex justify-end mt-3">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse Tao Map' : 'Expand Tao Map'}
          className="flex items-center justify-center size-7 rounded-full text-stone-400 hover:text-stone-600 hover:bg-stone-50 transition-colors"
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
    </section>
  );
}

export default TaoMapCard;
