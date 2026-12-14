// JourneyReflection — Closing reflection stage.
// The user writes a personal reflection, then closes the journey —
// not "completes" it.
//
// Key rules:
//   - No "Complete"/"Completed"/"Failed"/"Incomplete" language
//   - No evaluation, no scoring, no judgment
//   - Reflection auto-publishes to Resonance on close unless sharing is unchecked

import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TAO_JOURNEYS } from '../data/learningMock';
import { closeJourney, getActiveJourney } from '../data/journeyStore';
import { saveReflection } from '../data/reflectionStore';
import ReflectionSpace from '../components/learning/ReflectionSpace';

function JourneyReflection() {
  const { journeyId } = useParams();

  const journey = TAO_JOURNEYS.find((j) => j.id === journeyId);

  // ── Phase 1 mock: reflection state ──
  const [reflectionText, setReflectionText] = useState('');
  const [closed, setClosed] = useState(false);
  const [shareToResonance, setShareToResonance] = useState(true);

  const handleClose = useCallback(() => {
    // Only show the success state if the store actually closed the journey.
    // closeJourney returns null when the journey is not the active one —
    // never fabricate an "Exploration Closed" confirmation in that case.
    const record = closeJourney(journeyId, { text: reflectionText });
    if (record) setClosed(true);

    // Auto-publish to Resonance on close, unless the user unchecked sharing.
    const content = reflectionText.trim();
    if (shareToResonance && content) {
      saveReflection({ source: 'learning', sourceDetail: journey.titleEn, content });
    }
  }, [journeyId, reflectionText, shareToResonance, journey]);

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

  const { closingReflection } = journey.content;

  // ── Lifecycle gate: only the CURRENT ACTIVE journey can be reflected/closed ──
  const isActiveJourney = getActiveJourney()?.journeyId === journeyId;

  // ── Closed screen: quiet confirmation, not "achievement" ──
  if (closed) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f5efe6] px-5 pt-12 pb-6 text-center">
        <div className="size-16 rounded-full bg-stone-100 flex items-center justify-center mb-6">
          <span className="text-2xl">☯</span>
        </div>
        <h2 className="font-['Playfair_Display'] text-xl text-stone-900 mb-3">
          Exploration Closed
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed max-w-xs mx-auto mb-8">
          Your exploration of &ldquo;{journey.titleEn}&rdquo; is now part of
          your personal Tao archive. You can return to it anytime.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            to="/learning/archive"
            className="text-stone-600 text-sm underline hover:text-stone-900"
          >
            View Your Tao Archive
          </Link>
          <Link
            to="/learning"
            className="text-stone-400 text-xs underline hover:text-stone-600"
          >
            Return to Learning
          </Link>
        </div>
      </div>
    );
  }

  // ── Gate: non-active journeys cannot reflect or close ──
  if (!isActiveJourney) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f5efe6] px-5 pt-12 pb-6 text-center">
        <div className="size-16 rounded-full bg-stone-100 flex items-center justify-center mb-6">
          <span className="text-2xl">☯</span>
        </div>
        <h2 className="font-['Playfair_Display'] text-xl text-stone-900 mb-3">
          This Journey Is Not Active
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed max-w-xs mx-auto mb-8">
          Reflection is available only while a journey is actively in progress.
          This journey is not currently active, so reflection and closing are
          unavailable right now.
        </p>
        <Link
          to={`/learning/journey/${journey.id}`}
          className="text-stone-600 text-sm underline hover:text-stone-900"
        >
          Back to Journey
        </Link>
      </div>
    );
  }

  // ── Reflection form ──────────────────────────────────────
  return (
    <div className="flex flex-col h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      {/* Back link */}
      <Link
        to={`/learning/journey/${journey.id}`}
        className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
      >
        &larr; Back to Journey
      </Link>

      {/* Header */}
      <div className="mb-6">
        <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mb-2">
          Reflection Space
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          Take a moment to revisit what you explored during this journey. There
          are no right answers — only your honest experience.
        </p>
      </div>

      {/* ReflectionSpace — the core reflection UI */}
      <ReflectionSpace
        closingReflection={closingReflection}
        reflectionText={reflectionText}
        onReflectionChange={setReflectionText}
        shareToResonance={shareToResonance}
        onShareToggle={() => setShareToResonance((v) => !v)}
      />

      {/* Close Journey — the user chooses when to end */}
      <button
        onClick={handleClose}
        className="w-full py-3.5 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
      >
        Close Journey
      </button>

      <p className="text-stone-300 text-xs text-center mt-3">
        Closing this journey means you have reached the end of your current exploration
        cycle. You can always start again.
      </p>
    </div>
  );
}

export default JourneyReflection;
