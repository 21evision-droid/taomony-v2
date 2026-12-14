// JourneyIntroduction — Journey preview card + Begin/Continue action.
// Displays the Tao Journey title, duration, and the action button.
//
// States handled:
//   1. No active journey         → "Begin Journey"
//   2. This journey is active    → "Continue Your Journey"
//   3. Another journey is active → Warning + blocked button

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CYCLE_DAYS } from '../../data/journeyStore';
import { TAO_JOURNEYS, SCENARIO_TAGS } from '../../data/learningMock';
import { useAuth } from '../../contexts/AuthContext';

function JourneyIntroduction({
  journey,
  activeJourneyId,
  onBegin,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [showCurrentJourney, setShowCurrentJourney] = useState(false);

  if (!journey) return null;

  const isThisJourneyActive = activeJourneyId === journey.id;
  const hasOtherActiveJourney =
    activeJourneyId !== null && activeJourneyId !== journey.id;

  // Current (other) journey for the "?" help popup — only shown when blocked.
  const currentJourney = TAO_JOURNEYS.find((j) => j.id === activeJourneyId);
  const currentScenario = currentJourney
    ? SCENARIO_TAGS.find((s) => s.id === currentJourney.scenarioId)
    : null;

  return (
    <div className="mt-auto">
      {/* Journey card */}
      <div className="bg-stone-900 text-white rounded-xl p-5 mb-4">
        <p className="text-white/60 text-xs uppercase tracking-wider mb-2">
          Tao Journey
        </p>
        <h3 className="font-['Playfair_Display'] text-lg mb-1">
          {journey.titleEn}
        </h3>
        <p className="text-white/50 text-xs">
          {journey.durationDays} days of exploration &middot; {CYCLE_DAYS}-day cycle
        </p>
      </div>

      {/* Action button — varies by state */}
      {hasOtherActiveJourney ? (
        <div>
          <div className="flex gap-2">
            <button
              disabled
              className="flex-1 py-3.5 bg-stone-200 text-stone-400 rounded-xl font-medium text-sm cursor-not-allowed"
            >
              Close Your Current Journey First
            </button>
            <button
              onClick={() => setShowCurrentJourney(true)}
              aria-label="Show my current journey"
              title="What is my current journey?"
              className="w-12 shrink-0 rounded-xl border border-stone-300 bg-white text-stone-500 text-sm font-medium hover:bg-stone-50 transition-colors"
            >
              ?
            </button>
          </div>
          <p className="text-stone-400 text-xs text-center mt-2">
            You are currently exploring another journey. Close it before starting
            a new one.
          </p>
        </div>
      ) : isThisJourneyActive ? (
        <button
          onClick={() => navigate(`/learning/journey/${journey.id}`)}
          className="w-full py-3.5 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
        >
          Continue Your Journey
        </button>
      ) : (
        <button
          onClick={() => {
            if (!user) {
              navigate(
                `/login?redirect=${encodeURIComponent(location.pathname)}`
              );
              return;
            }
            onBegin(journey.id, journey.durationDays);
            navigate(`/learning/journey/${journey.id}`);
          }}
          className="w-full py-3.5 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
        >
          Begin Journey
        </button>
      )}

      {/* Current journey popup — shown via the "?" help button */}
      {showCurrentJourney && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowCurrentJourney(false)}
          />
          <div className="relative bg-white rounded-xl p-6 w-full max-w-sm shadow-lg">
            <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
              Your Current Journey
            </p>
            <h3 className="font-['Playfair_Display'] text-lg text-stone-900 mb-1">
              {currentJourney?.titleEn}
            </h3>
            {currentScenario && (
              <p className="text-stone-500 text-xs mb-5">
                {currentScenario.titleEn} &middot;{' '}
                {currentJourney?.durationDays} days of exploration
              </p>
            )}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => navigate(`/learning/journey/${activeJourneyId}`)}
                className="w-full py-3 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
              >
                Go to Journey
              </button>
              <button
                onClick={() => setShowCurrentJourney(false)}
                className="w-full py-3 bg-white border border-stone-200 rounded-xl text-stone-600 font-medium text-sm hover:bg-stone-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JourneyIntroduction;
