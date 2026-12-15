// EatingReflection — closing reflection stage after Dinner Harvest,
// mirroring Learning's JourneyReflection (design §8). The user writes a
// personal reflection, then closes the flow — not "completes" it.
//
// Key rules (same as Learning):
//   - No "Complete"/"Failed" language, no evaluation, no scoring
//   - Reflection auto-publishes to Resonance on close unless sharing is
//     unchecked (reuses the shared reflectionStore with source: 'eating')
//
// Access: the page is always reachable via "Continue to Reflection". Before
// at least one cycle of the tier is completed it renders view-only (no
// writing, no close); after completion it is fully editable.

import { useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';
import { saveReflection } from '../data/reflectionStore';
import { getLastCompletedCycle } from '../data/eatingStore';
import ReflectionSpace from '../components/learning/ReflectionSpace';

function EatingReflection() {
  const { tier = 'dinner' } = useParams();
  const backLabel =
    tier === 'advanced'
      ? 'Advanced'
      : tier === 'breakfast-dinner'
        ? 'Breakfast + Dinner'
        : 'Dinner';
  const sourceDetail =
    tier === 'advanced'
      ? 'Advanced Practice'
      : tier === 'breakfast-dinner'
        ? 'Breakfast + Dinner Practice'
        : 'Dinner Practice';
  const backTo = `/tao-weight/${tier}`;
  // Editable only after at least one completed cycle for this tier. Before
  // that, the page is view-only (the reflection space is previewed).
  const editable = !!getLastCompletedCycle(tier);
  const [reflectionText, setReflectionText] = useState('');
  const [closed, setClosed] = useState(false);
  const [shareToResonance, setShareToResonance] = useState(true);

  const handleClose = useCallback(() => {
    const content = reflectionText.trim();
    if (shareToResonance && content) {
      saveReflection({ source: 'eating', sourceDetail, content });
    }
    setClosed(true);
  }, [reflectionText, shareToResonance, sourceDetail]);

  // ── View-only: cycle not yet completed ─────────────────────
  // The user can enter and see the reflection space, but cannot write or
  // close it until at least one cycle is complete.
  if (!editable) {
    return (
      <div className="flex flex-col h-full px-5 pt-12 pb-6">
        <Link
          to={backTo}
          className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
        >
          &larr; Back to {backLabel}
        </Link>

        <div className="mb-6">
          <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mb-2">
            Reflection Space
          </h1>
          <p className="text-stone-500 text-sm leading-relaxed">
            Take a moment to notice what changed during this practice. There are
            no right answers — only your honest experience.
          </p>
        </div>

        <div className="mb-6">
          <p className="text-stone-400 text-xs uppercase tracking-wider mb-3">
            Your Reflection
          </p>
          <textarea
            disabled
            value=""
            placeholder="What has changed in your understanding? What did you discover? (optional)"
            rows={5}
            className="w-full bg-white rounded-xl p-4 border border-stone-200 text-sm text-stone-700 placeholder-stone-300 resize-none focus:outline-none opacity-60 cursor-not-allowed"
          />
          {/* Share to Resonance — previewed read-only (matches the editable
              flow's default checked state; nothing is published yet). */}
          <div className="flex items-center justify-end mt-3">
            <button
              type="button"
              disabled
              aria-pressed={true}
              className="flex items-center gap-2 text-stone-400 text-xs opacity-60 cursor-not-allowed"
            >
              <CheckSquare size={16} className="text-stone-900" />
              Share to Resonance
            </button>
          </div>
        </div>

        <p className="text-stone-600 text-xs text-center mt-2">
          Complete your {backLabel} cycle to write your reflection.
        </p>
      </div>
    );
  }

  // ── Closed screen: quiet confirmation, not "achievement" ──
  if (closed) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-5 pt-12 pb-6 text-center">
        <div className="size-16 rounded-full bg-stone-100 flex items-center justify-center mb-6">
          <span className="text-2xl">☯</span>
        </div>
        <h2 className="font-['Playfair_Display'] text-xl text-stone-900 mb-3">
          Reflection Closed
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed max-w-xs mx-auto mb-8">
          You have reached the end of your {backLabel} reflection. You can
          practice again anytime.
        </p>
        <Link
          to={backTo}
          className="text-stone-600 text-sm underline hover:text-stone-900"
        >
          Return to {backLabel}
        </Link>
      </div>
    );
  }

  // ── Reflection form ──────────────────────────────────────
  return (
    <div className="flex flex-col h-full px-5 pt-12 pb-6">
      {/* Back link */}
      <Link
        to={backTo}
        className="text-stone-400 text-xs mb-6 hover:text-stone-600 transition-colors"
      >
        &larr; Back to {backLabel}
      </Link>

      {/* Header */}
      <div className="mb-6">
        <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mb-2">
          Reflection Space
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          Take a moment to notice what changed during this practice. There are
          no right answers — only your honest experience.
        </p>
      </div>

      {/* ReflectionSpace — the shared reflection UI */}
      <ReflectionSpace
        reflectionText={reflectionText}
        onReflectionChange={setReflectionText}
        shareToResonance={shareToResonance}
        onShareToggle={() => setShareToResonance((v) => !v)}
      />

      {/* Close — the user chooses when to end */}
      <button
        onClick={handleClose}
        className="w-full py-3.5 bg-stone-900 text-white rounded-xl font-medium text-sm hover:bg-stone-800 transition-colors"
      >
        Close Reflection
      </button>

      <p className="text-stone-600 text-xs text-center mt-3">
        Closing this reflection records your experience. You can practice again
        anytime.
      </p>
    </div>
  );
}

export default EatingReflection;
