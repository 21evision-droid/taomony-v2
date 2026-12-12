// JourneyView — Full Tao Journey experience.
// All explorations are open — engage with any, in any order, at any time.
//
// Key rules:
//   - Per-exploration engagement (Explored / Partially Explored / Not Sure)
//   - Unresolved explorations may be skipped (reversible); the first must be engaged
//   - No progress bars    - No Day X / Y
//   - No streaks          - No completion percentages
//   - No evaluation, no scoring — engagement, not achievement

import { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { TAO_JOURNEYS } from '../data/learningMock';
import { getInkJourney } from '../data/inkJourney';
import {
  getActiveJourney,
  getArchiveRecord,
  getEngagements,
  recordEngagement,
  toggleSkip,
  isJourneyComplete,
} from '../data/journeyStore';
import {
  getHarvestSelection,
  toggleHarvestOption,
} from '../data/harvestStore';
import { getExplorationTemplate } from '../data/explorationTemplates';
import ExplorationCard from '../components/learning/ExplorationCard';
import ExplorationEntryCard from '../components/learning/ExplorationEntryCard';
import ExplorationRecords from '../components/learning/ExplorationRecords';
import JourneyStatus from '../components/learning/JourneyStatus';
import HarvestSpace from '../components/learning/HarvestSpace';

function JourneyView() {
  const { journeyId } = useParams();
  const navigate = useNavigate();

  const journey = TAO_JOURNEYS.find((j) => j.id === journeyId);

  // ── Lifecycle state from the shared journey store ──
  // Precedence: active journey for this id → archived record → none.
  // Archived (closed/expired) records use their real dates — never regenerated.
  const lifecycle = useMemo(() => {
    const active = getActiveJourney();
    if (active && active.journeyId === journeyId) {
      return {
        status: 'active',
        startedAt: new Date(active.startedAt),
        expiresAt: new Date(active.expiresAt),
      };
    }
    const record = getArchiveRecord(journeyId);
    if (record) {
      return {
        status: record.status,
        startedAt: new Date(record.startedAt),
        endedAt: new Date(record.closedAt || record.expiredAt),
      };
    }
    return null;
  }, [journeyId]);

  const isActiveJourney = lifecycle?.status === 'active';
  const totalOrders = journey ? journey.content.practices.length : 0;

  // ── Exploration engagement — active journey only ──
  const [engagements, setEngagements] = useState(() =>
    getEngagements(journeyId)
  );

  // Which card is unfolded — an exploration order or 'closing'. At most one
  // at a time; toggling any card closes the previously open one.
  const [openCard, setOpenCard] = useState(null);

  // True once the first exploration is engaged and the rest are resolved
  // (engaged or skipped) — this gates Harvest and "Continue to Reflection".
  const allComplete = useMemo(
    () =>
      isActiveJourney ? isJourneyComplete(engagements, totalOrders) : false,
    [isActiveJourney, engagements, totalOrders]
  );

  const handleInsight = (order) => (state) => {
    const updated = recordEngagement(journeyId, order, state);
    if (updated) setEngagements(updated);
  };

  const handleSkip = (order) => () => {
    const updated = toggleSkip(journeyId, order);
    if (updated) setEngagements(updated);
  };

  // ── Harvest selection — the user's takeaways from the journey ──
  const [harvestSelection, setHarvestSelection] = useState(() =>
    getHarvestSelection(journeyId)
  );

  const handleHarvestToggle = (optionId) => {
    setHarvestSelection(toggleHarvestOption(journeyId, optionId));
  };

  // ── Not found ─────────────────────────────────────────────
  if (!journey) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f5efe6] px-5">
        <p className="text-stone-400 text-sm">Journey not found.</p>
        <Link to="/learning" className="mt-3 text-stone-600 text-sm underline">
          Back to Learning
        </Link>
      </div>
    );
  }

  // Back target: ink-wash journeys return to the Lao Zi screen (screen 5)
  // instead of the retired text scenario page; everything else is unchanged.
  const backTo = getInkJourney(journey.scenarioId)
    ? `/learning/ink/${journey.scenarioId}?screen=5`
    : `/learning/scenario/${journey.scenarioId}`;

  const { practices, closingReflection, introduction } = journey.content;

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      {/* Back link */}
      <Link
        to={backTo}
        className="text-stone-400 text-xs mb-4 hover:text-stone-600 transition-colors"
      >
        &larr; Back to Scenario
      </Link>

      {/* ════════════════════════════════════════════════════
          Journey header: title + status (dates, not progress)
          ════════════════════════════════════════════════════ */}
      <div className="mb-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
          Your Journey
        </p>
        <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mb-3">
          {journey.titleEn}
        </h1>
        {lifecycle && (
          <JourneyStatus
            status={lifecycle.status}
            durationDays={journey.durationDays}
            startedAt={lifecycle.startedAt}
            expiresAt={lifecycle.expiresAt}
            endedAt={lifecycle.endedAt}
          />
        )}
      </div>

      {/* ════════════════════════════════════════════════════
          Introduction — sets the context for the exploration
          ════════════════════════════════════════════════════ */}
      {introduction && (
        <div className="mb-6 bg-white rounded-xl p-5 shadow-sm border border-stone-100">
          <p className="text-stone-300 text-[10px] uppercase tracking-wider mb-1">
            Introduction
          </p>
          <p className="text-stone-600 text-xs leading-relaxed whitespace-pre-line">
            {introduction}
          </p>
        </div>
      )}

      {/* ════════════════════════════════════════════════════
          Explorations — all open, engage in any order
          ════════════════════════════════════════════════════ */}
      <div className="flex flex-col gap-3 mb-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider">
          Explorations
        </p>
        {practices.map((practice) => {
          const engagement = engagements[practice.order] || null;
          const isSkipped = engagement?.state === 'skipped';
          // Every unresolved exploration is open to engage; any unresolved or
          // already-skipped one may be skipped (reversible).
          const canEngage = isActiveJourney && !engagement;
          const canSkip = isActiveJourney && (!engagement || isSkipped);

          // Folding works in every lifecycle state (active, closed/expired,
          // not started); the entry/controls stay gated by lifecycle below.
          const cardKey = String(practice.order);
          const cardOpen = openCard === cardKey;
          const handleToggle = () => setOpenCard(cardOpen ? null : cardKey);

          // Template cards (interactive 4-screen flow) replace Insight + skip.
          if (getExplorationTemplate(journey.id, practice.order)) {
            return (
              <ExplorationEntryCard
                key={practice.order}
                practice={practice}
                engagement={engagement}
                open={cardOpen}
                onToggle={handleToggle}
                onOpen={
                  isActiveJourney
                    ? () =>
                        navigate(
                          `/learning/journey/${journey.id}/exploration/${practice.order}`
                        )
                    : undefined
                }
              />
            );
          }

          return (
            <ExplorationCard
              key={practice.order}
              practice={practice}
              engagement={engagement}
              open={cardOpen}
              onToggle={handleToggle}
              onInsight={canEngage ? handleInsight(practice.order) : undefined}
              onSkip={canSkip ? handleSkip(practice.order) : undefined}
            />
          );
        })}
      </div>

      {/* ════════════════════════════════════════════════════
          Exploration records — the append-only log of finished
          explorations (active and closed/expired states alike).
          ════════════════════════════════════════════════════ */}
      <ExplorationRecords journeyId={journey.id} />

      {/* ════════════════════════════════════════════════════
          Harvest — what the user gained from the journey as a whole.
          Sits after the explorations and before "Continue to Reflection".
          ════════════════════════════════════════════════════ */}
      {isActiveJourney && allComplete && (
        <HarvestSpace
          harvest={journey.content.harvest}
          selectedIds={harvestSelection}
          onToggle={handleHarvestToggle}
        />
      )}

      {/* ════════════════════════════════════════════════════
          Closing reflection preview
          ════════════════════════════════════════════════════ */}
      {closingReflection && closingReflection.length > 0 && (
        <div className="mb-6 bg-[#fffdf8] border border-[#e3d9c6] rounded-2xl px-[18px] pt-4 pb-[14px]">
          <p className="text-[11px] tracking-[2px] text-[#a2937a] uppercase">
            Closing Questions
          </p>
          {openCard === 'closing' && (
            <div className="mt-3 pt-3 border-t border-dashed border-[#e3d9c6]">
              <ol className="ml-[18px] mb-2 text-[14.5px] leading-[1.6] text-[#5c5344] list-decimal">
                {closingReflection.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ol>
              <p className="text-[12.5px] text-[#a2937a]">
                You will reflect on these when you are ready to close your
                journey.
              </p>
            </div>
          )}
          <div className="flex items-center justify-between mt-3">
            <button
              type="button"
              onClick={() =>
                setOpenCard(openCard === 'closing' ? null : 'closing')
              }
              aria-expanded={openCard === 'closing'}
              className="text-[12.5px] text-[#a2937a] py-1 cursor-pointer hover:text-[#8a7a5c] transition-colors"
            >
              For the end of the journey{' '}
              <span
                className={`inline-block transition-transform duration-200 ${
                  openCard === 'closing' ? 'rotate-180' : ''
                }`}
              >
                ▾
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════
          Action area — gated by lifecycle.
          Only the ACTIVE journey offers Reflection/Close.
          Closed/expired → read-only historical view (no re-close).
          Never-started → back entry, no fabricated lifecycle state.
          ════════════════════════════════════════════════════ */}
      {isActiveJourney ? (
        <div className="mt-auto pt-4 border-t border-stone-200">
          {allComplete ? (
            <>
              <p className="text-stone-400 text-xs mb-3">
                When you feel ready, continue to reflect on your experience.
              </p>
              <button
                onClick={() =>
                  navigate(`/learning/journey/${journey.id}/reflection`)
                }
                className="w-full py-3 bg-white border border-stone-200 rounded-xl text-stone-700 font-medium text-sm hover:bg-stone-50 transition-colors"
              >
                Continue to Reflection
              </button>
            </>
          ) : (
            <>
              <p className="text-stone-400 text-xs mb-3">
                Complete the first exploration and resolve the others to continue.
              </p>
              <button
                disabled
                className="w-full py-3 bg-white border border-stone-200 rounded-xl text-stone-400 font-medium text-sm cursor-not-allowed"
              >
                Continue to Reflection
              </button>
            </>
          )}
        </div>
      ) : lifecycle ? (
        <div className="mt-auto pt-4 border-t border-stone-200">
          <p className="text-stone-400 text-xs mb-3">
            This journey is part of your personal Tao archive.
          </p>
          <Link
            to="/learning/archive"
            className="block w-full py-3 bg-white border border-stone-200 rounded-xl text-stone-700 font-medium text-sm text-center hover:bg-stone-50 transition-colors"
          >
            View Your Tao Archive
          </Link>
        </div>
      ) : (
        <div className="mt-auto pt-4 border-t border-stone-200">
          <p className="text-stone-400 text-xs mb-3">
            This journey has not been started.
          </p>
          <Link
            to={backTo}
            className="block w-full py-3 bg-white border border-stone-200 rounded-xl text-stone-700 font-medium text-sm text-center hover:bg-stone-50 transition-colors"
          >
            Back to Scenario
          </Link>
        </div>
      )}
    </div>
  );
}

export default JourneyView;
