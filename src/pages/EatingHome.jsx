// EatingHome — Tao Weight module onboarding.
// Every module entry opens with a slogan + solution cards. Only the Dinner
// solution is implemented; the remaining cards are placeholders that will
// unlock as their sub-modules ship.

import { useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Play } from 'lucide-react';
import {
  getActiveCycle,
  getCompletedCycleCount,
  DINNER_TIER,
  BREAKFAST_DINNER_TIER,
  ADVANCED_TIER,
  BREAKFAST_DINNER_GATED,
  ADVANCED_GATED,
} from '../data/eatingStore';
import { getActiveRun, getCompletedRuns } from '../data/challengeStore';

const CARDS = [
  {
    id: 'dinner',
    title: 'Dinner Solution',
    subtitle: 'Eat simply. Choose less, live lighter.',
  },
  {
    id: 'breakfast-dinner',
    title: 'Breakfast + Dinner Solution',
    subtitle: 'Balance your meals. Find your rhythm.',
  },
  {
    id: 'advanced',
    title: 'Advanced Solution',
    subtitle: 'Eat in Harmony with Nature',
  },
  {
    id: 'challenge',
    title: 'Challenge',
    subtitle: 'Discover what you can truly sustain.',
  },
];

// ── Video placeholder (top of page) ──────────────────────────

function VideoPlaceholder() {
  return (
    <div className="mb-4 bg-stone-900 rounded-2xl overflow-hidden relative aspect-video flex items-center justify-center">
      <div className="text-center">
        <Play size={40} className="mx-auto mb-2 text-stone-300" />
        <p className="text-sm text-stone-200 font-['Playfair_Display']">
          Boring Recipes
        </p>
        <p className="text-[11px] text-stone-400 mt-1">
          Plain food, Tao-minded ingredients, a lighter you
        </p>
        <p className="text-[11px] text-stone-500 mt-1">Video coming soon</p>
      </div>
    </div>
  );
}

export default function EatingHome() {
  const navigate = useNavigate();
  const active = getActiveCycle();
  const dinnerDone = getCompletedCycleCount(DINNER_TIER) >= 1;
  const bfUnlocked = !BREAKFAST_DINNER_GATED || dinnerDone;
  const bfDone = getCompletedCycleCount(BREAKFAST_DINNER_TIER) >= 1;
  const advancedUnlocked = !ADVANCED_GATED || bfDone;

  const stateFor = (card) => {
    if (card.id === 'dinner') {
      if (active?.tier === DINNER_TIER) {
        return { available: true, badge: 'In progress', to: '/tao-weight/dinner' };
      }
      if (active) {
        return { available: false, badge: 'Finish your current practice first.', to: '/tao-weight/dinner' };
      }
      return { available: true, badge: null, to: '/tao-weight/dinner' };
    }
    if (card.id === 'breakfast-dinner') {
      if (active?.tier === BREAKFAST_DINNER_TIER) {
        return { available: true, badge: 'In progress', to: '/tao-weight/breakfast-dinner' };
      }
      if (active) {
        return { available: false, badge: 'Finish your current practice first.', to: '/tao-weight/breakfast-dinner' };
      }
      if (!bfUnlocked) {
        return { available: false, badge: 'Complete a Dinner cycle first.', to: '/tao-weight/breakfast-dinner' };
      }
      return { available: true, badge: null, to: '/tao-weight/breakfast-dinner' };
    }
    if (card.id === 'advanced') {
      if (active?.tier === ADVANCED_TIER) {
        return { available: true, badge: 'In progress', to: '/tao-weight/advanced' };
      }
      if (active) {
        return { available: false, badge: 'Finish your current practice first.', to: '/tao-weight/advanced' };
      }
      if (!advancedUnlocked) {
        return { available: false, badge: 'Complete a Breakfast + Dinner cycle first.', to: '/tao-weight/advanced' };
      }
      return { available: true, badge: null, to: '/tao-weight/advanced' };
    }
    if (card.id === 'challenge') {
      if (getActiveRun()) {
        return { available: true, badge: 'In progress', to: '/tao-weight/challenge' };
      }
      if (active) {
        return { available: false, badge: 'Finish your current practice first.', to: '/tao-weight/challenge' };
      }
      if (getCompletedRuns().length > 0) {
        return { available: true, badge: 'Completed', to: '/tao-weight/challenge' };
      }
      return { available: true, badge: null, to: '/tao-weight/challenge' };
    }
    return { available: false, badge: 'Coming soon' };
  };

  return (
    <div className="flex flex-col min-h-full px-5 pt-12 pb-6">
      <div className="mb-4 text-center">
        <p className="text-stone-400 text-base uppercase tracking-wider mb-2">
          Tao Weight
        </p>
      </div>

      <VideoPlaceholder />

      <p className="text-stone-500 text-sm text-center mb-4">
        Choose a practice to begin.
      </p>

      <div className="w-full max-w-[92%] mx-auto rounded-[20px] border border-stone-500/40 p-[3px]">
        <div className="rounded-[17px] border border-stone-400/35 p-2 flex flex-col gap-2">
        {CARDS.map((card) => {
          const state = stateFor(card);
          if (state.available) {
            return (
              <button
                key={card.id}
                onClick={() => navigate(state.to)}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-['Playfair_Display'] text-base text-stone-900">
                    {card.title}
                  </h3>
                  {state.badge ? (
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-500">
                      {state.badge}
                    </span>
                  ) : (
                    <ArrowRight size={16} className="text-stone-400" />
                  )}
                </div>
                <p className="text-stone-500 text-xs leading-relaxed">
                  {card.subtitle}
                </p>
              </button>
            );
          }
          const isTeaser = state.badge === 'Coming soon';
          if (isTeaser) {
            return (
              <button
                key={card.id}
                disabled
                className="bg-white/60 rounded-xl p-4 text-left border border-stone-100 shadow-sm cursor-not-allowed"
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-['Playfair_Display'] text-base text-stone-400">
                    {card.title}
                  </h3>
                  <span className="flex items-center gap-1 text-[10px] font-medium text-stone-400 uppercase tracking-wider shrink-0">
                    <Lock size={12} />
                    Coming soon
                  </span>
                </div>
                <p className="text-stone-400 text-xs leading-relaxed">
                  {card.subtitle}
                </p>
              </button>
            );
          }
          // Locked but previewable — tap to view the read-only preview.
          return (
            <button
              key={card.id}
              onClick={() => navigate(state.to)}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-['Playfair_Display'] text-base text-stone-900">
                  {card.title}
                </h3>
                <span className="flex items-center gap-1 text-[10px] font-medium text-stone-400 uppercase tracking-wider shrink-0">
                  <Lock size={12} />
                  Locked
                </span>
              </div>
              <p className="text-stone-500 text-xs leading-relaxed">
                {state.badge}
              </p>
              <p className="text-[11px] text-stone-400 mt-1.5 flex items-center gap-1">
                Tap to preview
                <ArrowRight size={12} />
              </p>
            </button>
          );
        })}
        </div>
      </div>
    </div>
  );
}
