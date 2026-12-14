// LearningArchive — Personal Tao Journey archive.
// Displays all closed and expired journeys for the current user.
//
// This is the first section of the Member Profile's "Personal Harmony Archive."
// Future modules (Meditate, Sleep, etc.) will add their own sections here.
//
// Key rules:
//   - No ranking, no comparison, no social metrics
//   - Each record is a personal exploration moment
//   - Expired ≠ Failed — just a closed cycle

import { Link } from 'react-router-dom';
import { getArchive } from '../data/journeyStore';
import LearningArchiveCard from '../components/profile/LearningArchiveCard';

function LearningArchive() {
  const archive = getArchive();

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      {/* Back + title */}
      <Link
        to="/learning"
        className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
      >
        &larr; Learning
      </Link>

      <div className="mb-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
          Personal Tao Archive
        </p>
        <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mb-2">
          Your Tao Journeys
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          Each journey represents a moment of exploration and reflection in your
          path toward harmony.
        </p>
      </div>

      {/* Archive cards */}
      {archive.length > 0 ? (
        <div className="flex flex-col gap-3">
          {archive.map((record, i) => (
            <LearningArchiveCard key={i} record={record} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-stone-400 text-sm">
            No journeys in your archive yet.
          </p>
          <p className="text-stone-300 text-xs mt-1 mb-6">
            Each journey you close will appear here as part of your personal Tao
            record.
          </p>
          <Link
            to="/learning"
            className="text-stone-600 text-sm underline hover:text-stone-900"
          >
            Discover your first journey
          </Link>
        </div>
      )}

      {/* Future: other module archives placeholder */}
      <div className="mt-8 pt-6 border-t border-stone-200">
        <p className="text-stone-300 text-xs text-center">
          Meditate &middot; Sleep &middot; Eating &middot; Resonance
        </p>
        <p className="text-stone-300 text-[10px] text-center mt-1">
          Archives from other Taomony modules will appear here over time.
        </p>
      </div>
    </div>
  );
}

export default LearningArchive;
