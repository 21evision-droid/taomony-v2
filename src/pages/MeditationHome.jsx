// MeditationHome — Micro-task sub-module entry (design §10).
// Navigation: a collapsible "Basic" card holding the 3 dimensions, plus
// Combinations. Each dimension opens that dimension's micro-task list.
// Combinations shows its lock state but remains tappable — locked items are
// previewable inside (design §5.1).
// Tao Echo lives on the list screens, not here (§2.2).
// When all sub-tasks are complete, a Harvest entry appears.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Lock } from 'lucide-react';
import {
  MEDITATION_DIMENSIONS,
  MEDITATION_SUBTASKS,
} from '../data/meditationMock';
import { allSubtasksComplete, isUnitComplete } from '../data/meditationStore';

const BASIC_OPEN_KEY = 'taomony_meditation_basic_open';

export default function MeditationHome() {
  const navigate = useNavigate();
  const [basicOpen, setBasicOpen] = useState(() => {
    try {
      return sessionStorage.getItem(BASIC_OPEN_KEY) === '1';
    } catch {
      return false;
    }
  });
  const combinationsUnlocked = allSubtasksComplete(MEDITATION_SUBTASKS);
  const totalSubtasks = MEDITATION_SUBTASKS.length;
  const completedSubtasks = MEDITATION_SUBTASKS.filter((s) =>
    isUnitComplete('subtask', s.id)
  ).length;

  const toggleBasic = () => {
    setBasicOpen((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem(BASIC_OPEN_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage errors (private mode, etc.).
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col min-h-full px-5 pt-12 pb-6">
      <div className="mb-6 text-center">
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-2">
          Meditation
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          Build your practice, one Taoist micro-practice at a time.
        </p>
      </div>

      {/* Basic — collapsible card holding the 3 dimensions (collapsed by default) */}
      <div className="bg-white rounded-xl border border-stone-100 shadow-sm">
        <button
          type="button"
          onClick={toggleBasic}
          aria-expanded={basicOpen}
          className="w-full p-4 text-left cursor-pointer flex items-center justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-['Playfair_Display'] text-base text-stone-900">
                Basic
              </h3>
              <ChevronDown
                size={16}
                className={`text-stone-400 transition-transform ${
                  basicOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            <p className="text-stone-500 text-xs leading-relaxed">
              The three foundational dimensions
            </p>
          </div>
          <span className="text-stone-300 text-xs">
            {completedSubtasks}/{totalSubtasks}
          </span>
        </button>

        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            basicOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-4 pb-4 flex flex-col gap-2">
              {MEDITATION_DIMENSIONS.map((dim) => {
                const subtasks = MEDITATION_SUBTASKS.filter(
                  (s) => s.dimensionId === dim.id
                );
                const done = subtasks.filter((s) =>
                  isUnitComplete('subtask', s.id)
                ).length;
                return (
                  <button
                    key={dim.id}
                    onClick={() => navigate(`/meditate/dimension/${dim.slug}`)}
                    className="bg-[#faf7f2] rounded-lg p-3 text-left border border-stone-100 hover:border-stone-200 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-['Playfair_Display'] text-base text-stone-900">
                        {dim.title}
                      </h3>
                      <span className="text-stone-300 text-xs">
                        {done}/{subtasks.length}
                      </span>
                    </div>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      {dim.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Combinations — tappable entry, lock state shown on the right */}
      <button
        onClick={() => navigate('/meditate/combinations')}
        className="mt-3 bg-white rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
      >
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-['Playfair_Display'] text-base text-stone-900">
            Combinations
          </h3>
          {combinationsUnlocked ? (
            <span className="text-stone-300 text-xs">Unlocked</span>
          ) : (
            <span className="flex items-center gap-1 text-stone-300 text-xs">
              <Lock size={12} />
              {completedSubtasks}/{totalSubtasks}
            </span>
          )}
        </div>
        <p className="text-stone-500 text-xs leading-relaxed">
          Cross-dimension practices — the heart of your training
        </p>
      </button>

      {/* Virtual Group Practice — placeholder entry, content to come */}
      <button
        onClick={() => navigate('/meditate/group-practice')}
        className="mt-3 bg-white rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
      >
        <h3 className="font-['Playfair_Display'] text-base text-stone-900 mb-1">
          Virtual Group Practice
        </h3>
        <p className="text-stone-400 text-xs leading-relaxed">Coming soon</p>
      </button>

      {/* Sub-task Harvest — unlocked with all sub-tasks complete */}
      {combinationsUnlocked && (
        <button
          onClick={() => navigate('/meditate/harvest/subtasks')}
          className="mt-3 bg-white rounded-xl p-4 text-left border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-['Playfair_Display'] text-base text-stone-900">
              Harvest
            </h3>
            <span className="text-stone-300 text-xs">What actually changed?</span>
          </div>
          <p className="text-stone-500 text-xs leading-relaxed">
            Record what changed after completing all sub-tasks
          </p>
        </button>
      )}
    </div>
  );
}
