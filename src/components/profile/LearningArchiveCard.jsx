// LearningArchiveCard — Single journey record in the archive.
// Displays: journey title, scenario name, status, dates, reflection preview.
//
// This is a PERSONAL archive card — not a social post, not a ranking entry.

import { Link } from 'react-router-dom';
import { TAO_JOURNEYS, SCENARIO_TAGS } from '../../data/learningMock';

function LearningArchiveCard({ record }) {
  const journey = TAO_JOURNEYS.find((j) => j.id === record.journeyId);
  const scenario = journey
    ? SCENARIO_TAGS.find((s) => s.id === journey.scenarioId)
    : null;

  const fmt = (iso) =>
    new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  const isExpired = record.status === 'expired';

  return (
    <Link
      to={`/learning/journey/${record.journeyId}`}
      className="block bg-white rounded-xl p-4 border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all"
    >
      {/* Journey title */}
      <h3 className="font-['Playfair_Display'] text-sm text-stone-900 mb-1">
        {journey?.titleEn || 'Unknown Journey'}
      </h3>

      {/* Scenario context */}
      {scenario && (
        <p className="text-stone-400 text-xs mb-2">
          {scenario.titleEn}
        </p>
      )}

      {/* Status + dates */}
      <div className="flex items-center gap-2 text-xs mb-2">
        {isExpired ? (
          <span className="text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">
            Expired
          </span>
        ) : (
          <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            Closed
          </span>
        )}
        <span className="text-stone-300">
          {isExpired
            ? `Expired ${fmt(record.expiredAt)}`
            : `Closed ${fmt(record.closedAt)}`}
        </span>
      </div>

      {/* Reflection preview — if available */}
      {record.reflection?.text && (
        <p className="text-stone-400 text-xs leading-relaxed line-clamp-2 italic">
          &ldquo;{record.reflection.text}&rdquo;
        </p>
      )}

      {/* Attempt counter for repeat journeys */}
      {record.attempt > 1 && (
        <p className="text-stone-300 text-[10px] mt-1">
          Attempt {record.attempt}
        </p>
      )}
    </Link>
  );
}

export default LearningArchiveCard;
