// SleepHome — Taomony Sleep module onboarding.
// Slogan + two solution cards: Basic and Advanced. Both are available; each
// keeps its own independent cycle record (sleepStore, tier-scoped).

import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  getActiveCycle,
  getLastCompletedCycle,
  BASIC_TIER,
  ADVANCED_TIER,
} from '../data/sleepStore';
import { isOrientationComplete } from '../data/sleepOrientationStore';

const CARDS = [
  {
    id: 'basic',
    tier: BASIC_TIER,
    title: 'Basic',
    subtitle: 'A simple Taoist routine to settle attention before sleep.',
  },
  {
    id: 'advanced',
    tier: ADVANCED_TIER,
    title: 'Advanced',
    subtitle: 'Inner stillness and seasonal nourishment.',
  },
];

export default function SleepHome() {
  const navigate = useNavigate();
  const orientationDone = isOrientationComplete();

  const stateFor = (card) => {
    if (getActiveCycle(card.tier)) return { badge: 'In progress' };
    if (getLastCompletedCycle(card.tier)) return { badge: 'Completed' };
    return { badge: null };
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <div className="mb-4 text-center">
        <p className="text-stone-400 text-base uppercase tracking-wider mb-2">
          Taomony Sleep
        </p>
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900">
          Settle Attention, Let Sleep Come.
        </h1>
      </div>

      <p className="text-stone-500 text-sm text-center mb-4">
        Choose a practice to begin.
      </p>

      <div className="flex flex-col gap-3">
        {/* Orientation — intro unit, always reviewable */}
        <button
          onClick={() => navigate('/sleep/orientation')}
          className="bg-white rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-['Playfair_Display'] text-base text-stone-900">
              Orientation
            </h3>
            {orientationDone ? (
              <span className="flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-500">
                <CheckCircle2 size={12} className="text-stone-900" />
                Completed
              </span>
            ) : (
              <ArrowRight size={16} className="text-stone-400" />
            )}
          </div>
          <p className="text-stone-500 text-xs leading-relaxed">
            Understanding Taoist Sleep
          </p>
        </button>

        {CARDS.map((card) => {
          const state = stateFor(card);
          return (
            <button
              key={card.id}
              onClick={() => navigate(`/sleep/${card.id}`)}
              className="bg-white rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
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
        })}
      </div>
    </div>
  );
}
