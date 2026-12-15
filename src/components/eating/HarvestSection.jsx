// HarvestSection — shared Harvest picker for the Eating solutions.
// Embedded at the bottom of each solution page (Dinner, Breakfast+Dinner).
// Collapsed by default (group tags only); one group open at a time.
// "Continue to Reflection" always navigates to the reflection page, where
// the read-only / editable gate lives. The `disabled` prop only makes the
// Harvest options read-only (expandable, not checkable) until a cycle has
// been completed.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Wheat } from 'lucide-react';
import {
  HARVEST_BODY_OPTIONS,
  HARVEST_BEHAVIOR_OPTIONS,
} from '../../data/eatingMock';
import { getHarvest, toggleHarvestOption } from '../../data/eatingHarvestStore';

// Group labels shown in the collapsed header. Add entries here as more
// groups are introduced (content team, design §13).
const HARVEST_GROUPS = [
  { title: 'Body', options: HARVEST_BODY_OPTIONS },
  { title: 'Practice', options: HARVEST_BEHAVIOR_OPTIONS },
];

export default function HarvestSection({ tier, disabled }) {
  const navigate = useNavigate();
  // One group open at a time; null = collapsed (only tags shown).
  const [activeGroup, setActiveGroup] = useState(null);
  const [selected, setSelected] = useState(getHarvest(tier));

  const toggle = (id) => setSelected(toggleHarvestOption(tier, id));

  const active = HARVEST_GROUPS.find((g) => g.title === activeGroup);

  return (
    <div className="mt-6">
      {/* Header — group tags act as single-open toggles */}
      <div className="flex items-center gap-2 mb-4">
        <Wheat size={16} className="text-stone-400 shrink-0" />
        <span className="text-stone-400 text-xs uppercase tracking-wider">
          Harvest
        </span>
        {HARVEST_GROUPS.map((g) => {
          const isActive = activeGroup === g.title;
          return (
            <button
              key={g.title}
              onClick={() => setActiveGroup(isActive ? null : g.title)}
              className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                isActive
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-500'
              }`}
            >
              {g.title}
            </button>
          );
        })}
        <ChevronDown
          size={16}
          className={`ml-auto text-stone-400 transition-transform duration-200 ${
            activeGroup ? 'rotate-180' : ''
          }`}
        />
      </div>

      {active && (
        <>
          <div className="mb-4">
            <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
              {active.title}
            </p>
            <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
              {active.options.map((opt) => {
                const isSelected = selected.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 px-4 py-3 border-b border-stone-100 last:border-b-0 ${
                      disabled
                        ? 'cursor-not-allowed opacity-60'
                        : 'cursor-pointer'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggle(opt.id)}
                      disabled={disabled}
                      className="mt-0.5 size-4 accent-stone-900"
                    />
                    <span className="text-sm text-stone-700 leading-relaxed">
                      {opt.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => navigate(`/tao-weight/harvest/${tier}/reflection`)}
            className="w-full py-3.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Continue to Reflection
          </button>
          {disabled && (
            <p className="text-stone-400 text-xs text-center mt-2">
              Complete your cycle to select your Harvest.
            </p>
          )}
        </>
      )}
    </div>
  );
}
