// SleepOrientation — introductory unit for the Sleep module.
// One intro video placeholder + a single collapsible flashcard deck. Opening
// the deck reveals all questions and marks Orientation complete (no grading,
// no score), permanently unlocking Basic and Advanced practice.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Play } from 'lucide-react';
import { ORIENTATION_VIDEO, ORIENTATION_FLASHCARDS } from '../data/sleepMock';
import {
  isOrientationComplete,
  markOrientationComplete,
} from '../data/sleepOrientationStore';
import MeditationVideoPlayer from '../components/meditation/MeditationVideoPlayer';

export default function SleepOrientation() {
  const navigate = useNavigate();
  const [videoOpen, setVideoOpen] = useState(false);
  const [completed, setCompleted] = useState(isOrientationComplete());

  const handleOpen = () => {
    if (markOrientationComplete()) setCompleted(true);
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f5efe6] px-5 pt-12 pb-6">
      <Link
        to="/sleep"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Taomony Sleep
      </Link>

      <div className="mt-4 mb-6 text-center">
        <p className="text-stone-400 text-xs uppercase tracking-wider mb-2">
          Taomony Sleep
        </p>
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-2">
          Orientation
        </h1>
        <p className="text-stone-500 text-sm leading-relaxed">
          Understanding Taoist Sleep
        </p>
      </div>

      {/* Intro video placeholder — same coming-soon style as the practice pages */}
      <button
        type="button"
        onClick={() => setVideoOpen(true)}
        className="w-full bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden text-left cursor-pointer hover:shadow-md hover:border-stone-200 transition-all mb-6"
      >
        <div className="px-4 py-3">
          <p className="text-sm font-medium text-stone-800">
            {ORIENTATION_VIDEO.title}
          </p>
        </div>
        <div className="relative w-full bg-[#2c2416] pb-[56.25%]">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3 text-center">
            <Play size={22} className="text-[#faf6ef]" />
            <p className="text-[#cbbf9e] text-xs">
              Silent demonstration video — coming soon
            </p>
          </div>
        </div>
      </button>

      {/* Flashcards — one collapsible deck; opening it reviews all questions */}
      <div className="mb-6">
        <FlashcardDeck onOpen={handleOpen} />
      </div>

      {/* Progress / completion */}
      <div className="mt-auto">
        <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-4 text-center">
          {completed ? (
            <>
              <div className="flex items-center justify-center gap-2 my-2">
                <CheckCircle2 size={18} className="text-stone-900" />
                <span className="font-['Playfair_Display'] text-base text-stone-900">
                  Orientation Complete
                </span>
              </div>
              <p className="text-stone-500 text-xs mb-3">
                You&rsquo;re ready to begin the practice.
              </p>
              <button
                onClick={() => navigate('/sleep/basic')}
                className="w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Continue to Basic
              </button>
            </>
          ) : (
            <p className="text-stone-400 text-xs">
              Open the flashcards to review all questions.
            </p>
          )}
        </div>
      </div>

      {videoOpen && (
        <MeditationVideoPlayer
          title={ORIENTATION_VIDEO.title}
          videoUrl={ORIENTATION_VIDEO.videoUrl}
          durationSeconds={30}
          mode="preview"
          onClose={() => setVideoOpen(false)}
        />
      )}
    </div>
  );
}

function FlashcardDeck({ onOpen }) {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) onOpen();
  };

  return (
    <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={toggle}
        className="w-full flex items-center justify-between px-4 py-3 cursor-pointer"
      >
        <span className="text-sm font-medium text-stone-800">Flashcards</span>
        <ChevronDown
          size={16}
          className={`text-stone-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-stone-100">
          <div className="flex flex-col gap-2 mt-3">
            {ORIENTATION_FLASHCARDS.map((card) => (
              <div
                key={card.id}
                className="border border-stone-100 rounded-lg px-3 py-3"
              >
                <p className="text-sm font-medium text-stone-800">
                  {card.front}
                </p>
                <p className="text-xs text-stone-500 leading-relaxed mt-1">
                  {card.back}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
