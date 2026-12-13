// DimensionScenarios — Specific Challenges under a Life Dimension,
// selected via a circular wheel.
// This page is a navigation layer: it helps users find the specific challenge
// they are experiencing. It does NOT introduce Tao content.

import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  getDimensionBySlug,
  getSpecificChallenges,
  SCENARIO_TAGS,
  WHEEL_PALETTE,
} from '../data/learningMock';
import TaoWheel from '../components/learning/TaoWheel';

function DimensionScenarios() {
  const { dimensionSlug } = useParams();
  const navigate = useNavigate();
  const dimension = getDimensionBySlug(dimensionSlug);

  const [selectedLabel, setSelectedLabel] = useState(null);
  const [comingSoon, setComingSoon] = useState(false);

  // ── Error: invalid dimension ─────────────────────────────
  if (!dimension) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f5efe6] px-5">
        <p className="text-stone-400 text-sm">
          This dimension is not available.
        </p>
        <Link to="/learning" className="mt-3 text-stone-600 text-sm underline">
          Back to Learning
        </Link>
      </div>
    );
  }

  // ── Specific challenges for this dimension (confirmed taxonomy) ──
  const challenges = getSpecificChallenges(dimensionSlug);
  const segments = challenges.map((c, i) => ({
    label: c.shortLabel || c.label,
    color: WHEEL_PALETTE[i % WHEEL_PALETTE.length],
  }));

  const handleEnter = () => {
    if (!selectedLabel) return;
    const challenge = challenges.find(
      (c) => (c.shortLabel || c.label) === selectedLabel
    );
    if (!challenge) return;

    // Self & Growth content challenges (Phase 1) enter their interactive
    // exploration flow directly. Self-acceptance keeps the ink-wash gate;
    // the others open their first exploration. Challenges without
    // exploration content stay "Coming soon".
    if (challenge.exploration) {
      if (challenge.slug === 'self-acceptance') {
        navigate('/learning/ink/self-acceptance');
      } else {
        navigate(
          `/learning/journey/${challenge.exploration.journeyId}/exploration/${challenge.exploration.order}`
        );
      }
      return;
    }

    const scenario = challenge.scenarioId
      ? SCENARIO_TAGS.find((s) => s.id === challenge.scenarioId)
      : null;

    if (scenario && scenario.status === 'published') {
      if (scenario.slug === 'self-acceptance') {
        navigate('/learning/ink/self-acceptance');
      } else {
        navigate(`/learning/scenario/${scenario.slug}`);
      }
    } else {
      setComingSoon(true);
    }
  };

  // ── Empty state: no challenges in this dimension ─────────
  if (challenges.length === 0) {
    return (
      <div className="flex flex-col h-full bg-[#f5efe6] px-5 pt-12 pb-6">
        <Link
          to="/learning"
          className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
        >
          &larr; All Dimensions
        </Link>
        <div className="text-center py-12">
          <p className="text-stone-400 text-sm">
            No specific challenges available in this dimension yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      {/* Back link */}
      <Link
        to="/learning"
        className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
      >
        &larr; All Dimensions
      </Link>

      {/* Header — the dimension, then its specific challenges */}
      <div className="mb-4 text-center">
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-1.5">
          {dimension.titleEn}
        </h1>
        <p className="text-stone-400 text-xs uppercase tracking-wider">
          Specific Challenges
        </p>
      </div>

      {/* Specific Challenge wheel — keyed so rotation resets per dimension */}
      <TaoWheel
        key={dimensionSlug}
        segments={segments}
        onSelect={(label) => {
          setSelectedLabel(label);
          setComingSoon(false);
        }}
      />

      <button
        onClick={handleEnter}
        className="mt-5 w-full py-3.5 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
      >
        Enter
      </button>

      {comingSoon ? (
        <p className="text-stone-400 text-xs text-center mt-3">
          Coming soon
        </p>
      ) : (
        <p className="text-stone-300 text-xs text-center mt-3">
          Drag the wheel to choose a challenge, then enter
        </p>
      )}
    </div>
  );
}

export default DimensionScenarios;
