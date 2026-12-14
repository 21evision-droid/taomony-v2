// ScenarioDetail — The core transition page.
// Transforms a user's personal life situation into a Tao-based perspective.
//
// Display order (MUST be preserved):
//   Specific Challenge → Tao Perspective → Tao Passage → Journey Introduction → Begin
//
// Chapter numbers are reference labels, NOT navigation targets.
// The user entered through life experience — not through chapter curiosity.

import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  getScenarioBySlug,
  getJourneyForScenario,
  getMappingsForScenario,
} from '../data/learningMock';
import { getActiveJourney, beginJourney } from '../data/journeyStore';
import TaoPerspectiveView from '../components/learning/TaoPerspectiveView';
import TaoPassageView from '../components/learning/TaoPassageView';
import JourneyIntroduction from '../components/learning/JourneyIntroduction';

function ScenarioDetail() {
  const { scenarioSlug } = useParams();

  // ── Active journey from shared store ──
  const [activeJourneyId, setActiveJourneyId] = useState(
    () => getActiveJourney()?.journeyId || null
  );

  const handleBegin = useCallback((journeyId, durationDays) => {
    beginJourney(journeyId, durationDays);
    setActiveJourneyId(journeyId);
  }, []);

  // ── Lookup scenario ──────────────────────────────────────
  const scenario = getScenarioBySlug(scenarioSlug);

  if (!scenario) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f5efe6] px-5">
        <p className="text-stone-400 text-sm">Scenario not found.</p>
        <Link to="/learning" className="mt-3 text-stone-600 text-sm underline">
          Back to Learning
        </Link>
      </div>
    );
  }

  // ── Lookup journey & mappings ────────────────────────────
  const journey = getJourneyForScenario(scenario.id);
  const mappings = getMappingsForScenario(scenario.id);

  // ── Back link: go to the first dimension this scenario belongs to ──
  const backTo =
    scenario.dimensionIds.length > 0
      ? `/learning/${scenario.dimensionIds[0]}`
      : '/learning';

  return (
    <div className="flex flex-col h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      {/* Back link */}
      <Link
        to={backTo}
        className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
      >
        &larr; Back
      </Link>

      {/* ════════════════════════════════════════════════════
          SECTION 1: Specific Challenge
          The user recognizes: "This is my experience."
          ════════════════════════════════════════════════════ */}
      <div className="mb-6">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
          Specific Challenge
        </p>
        <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mb-3">
          {scenario.titleEn}
        </h1>
        <p className="text-stone-600 text-sm leading-relaxed italic border-l-2 border-stone-300 pl-4">
          &ldquo;{scenario.descriptionEn}&rdquo;
        </p>
      </div>

      {/* ════════════════════════════════════════════════════
          SECTION 2: Tao Perspective
          A new way of seeing — BEFORE any chapter reference.
          ════════════════════════════════════════════════════ */}
      <div className="mb-6">
        <TaoPerspectiveView
          perspective={journey?.perspective}
        />
      </div>

      {/* ════════════════════════════════════════════════════
          SECTION 3: Relevant Tao Te Ching Passage
          Chapter reference — a label of authority, not a navigation target.
          Must appear AFTER the Perspective, never before.
          ════════════════════════════════════════════════════ */}
      <div className="mb-6">
        <TaoPassageView mappings={mappings} />
      </div>

      {/* ════════════════════════════════════════════════════
          SECTION 4: Journey Introduction + Begin/Continue
          The bridge from understanding into exploration.
          ════════════════════════════════════════════════════ */}
      <JourneyIntroduction
        journey={journey}
        activeJourneyId={activeJourneyId}
        onBegin={handleBegin}
      />
    </div>
  );
}

export default ScenarioDetail;
