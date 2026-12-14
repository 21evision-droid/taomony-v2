import { useEffect, useRef, useState } from 'react';

// TaoPassageView — "What Lao Zi Says About It".
// ONE hand-drawn scene card per scenario, ported from
// taomony-laozi-prototype.html (handraw-motion skill): the layered SVG
// scene breathes, Lao Zi sways on his ox, and tapping the scene starts
// a rotating reveal of every passage the scenario carries — the content
// cycles line by line while the image stays put.
//
// Key rule (unchanged): the chapter number is a REFERENCE LABEL, not a
// navigation target. Do NOT make chapter numbers clickable. Do NOT link
// to a chapter browser. The user entered through life experience — not
// through chapter curiosity.

import laoziScene from '../../assets/laozi-scene.jpg';
import laoziCharacter from '../../assets/laozi-character.png';

// Line-by-line reveal cadence, in ms (matches the prototype).
const REVEAL_STEP = 650;
// How long a fully revealed passage stays on screen before rotating away.
const HOLD = 5000;
// Pause between one passage fading out and the next fading in.
const GAP = 420;

function LaoZiPassageCard({ mappings }) {
  // idle → cycling (auto-rotating the passages)
  const [phase, setPhase] = useState('idle');
  const [activeIndex, setActiveIndex] = useState(0);
  const [shown, setShown] = useState([false, false, false]);
  const timersRef = useRef([]);
  const uidRef = useRef(`tp-${Math.random().toString(36).slice(2, 9)}`);

  const uid = uidRef.current;
  const mapping = mappings[activeIndex];
  const speaking = phase !== 'idle';

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const schedule = (fn, ms) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  // Reveal one passage line by line, then rotate to the next.
  const revealPassage = (idx) => {
    setActiveIndex(idx);
    setShown([false, false, false]);
    schedule(() => setShown([true, false, false]), 0);
    schedule(() => setShown([true, true, false]), REVEAL_STEP);
    schedule(() => setShown([true, true, true]), REVEAL_STEP * 2);

    if (mappings.length > 1) {
      schedule(() => {
        setShown([false, false, false]); // fade the current passage out
        schedule(() => revealPassage((idx + 1) % mappings.length), GAP);
      }, REVEAL_STEP * 2 + HOLD);
    }
  };

  const start = () => {
    clearTimers();
    setPhase('cycling');
    revealPassage(0);
  };

  const stop = () => {
    clearTimers();
    setShown([false, false, false]);
    setActiveIndex(0);
    setPhase('idle');
  };

  const handleSceneTap = () => {
    if (speaking) stop();
    else start();
  };

  const handleHelp = (e) => {
    e.stopPropagation();
    start();
  };

  const handleClose = (e) => {
    e.stopPropagation();
    stop();
  };

  // Clear pending timers on unmount.
  useEffect(() => clearTimers, []);

  return (
    <div className={`tp-card ${speaking ? 'tp-speaking' : ''}`}>
      {/* Interaction controls */}
      <div className="tp-controls">
        {speaking ? (
          <button
            type="button"
            className="tp-close"
            onClick={handleClose}
            aria-label="Hide passage"
          >
            ✕
          </button>
        ) : (
          <button
            type="button"
            className="tp-help"
            onClick={handleHelp}
            aria-label="Reveal passage"
          >
            ?
          </button>
        )}
      </div>

      {/* Scene — one image, tap to start / stop the rotating content */}
      <div
        className="tp-scene-wrap"
        onClick={handleSceneTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSceneTap();
          }
        }}
        aria-label={speaking ? 'Hide passage' : 'Reveal passage'}
      >
        <svg
          className="tp-scene"
          viewBox="0 0 390 200"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`tp-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7ead2" />
              <stop offset="55%" stopColor="#eef0e8" />
              <stop offset="100%" stopColor="#dfe6e4" />
            </linearGradient>
            <radialGradient id={`tp-sun-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(233,196,124,0.9)" />
              <stop offset="45%" stopColor="rgba(233,196,124,0.35)" />
              <stop offset="100%" stopColor="rgba(233,196,124,0)" />
            </radialGradient>
            <radialGradient id={`tp-halo-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(201,162,39,0.55)" />
              <stop offset="100%" stopColor="rgba(201,162,39,0)" />
            </radialGradient>
          </defs>

          <g className="tp-scene-inner">
            <rect x="0" y="0" width="390" height="200" fill="#faf8f4" />
            <image
              className="tp-bg"
              href={laoziScene}
              x="0"
              y="0"
              width="390"
              height="200"
              opacity="0.55"
              preserveAspectRatio="xMidYMid slice"
            />
            <ellipse
              className="tp-shadow"
              cx="106"
              cy="174"
              rx="46"
              ry="7"
              fill="rgba(58,53,48,0.12)"
            />
            <image
              className="tp-laozi"
              href={laoziCharacter}
              x="50"
              y="20"
              width="115"
              height="158"
              preserveAspectRatio="xMidYMid meet"
            />
            <circle
              className="tp-halo"
              cx="113"
              cy="50"
              r="50"
              fill={`url(#tp-halo-${uid})`}
            />
          </g>
        </svg>

        {/* Rotating passage content */}
        <div className="tp-quote" aria-live="polite">
          <div className={`tp-ql ${shown[0] ? 'tp-show' : ''}`}>
            {mapping.taoPrincipleEn}
          </div>
          <div className={`tp-ql ${shown[1] ? 'tp-show' : ''}`}>
            {mapping.chapterExcerptEn}
          </div>
          <div className={`tp-ql tp-qsrc ${shown[2] ? 'tp-show' : ''}`}>
            — Tao Te Ching · Chapter {mapping.chapterNumber}
          </div>
        </div>
      </div>
    </div>
  );
}

function TaoPassageView({ mappings }) {
  if (!mappings || mappings.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <p className="text-stone-400 text-xs uppercase tracking-wider">
          What Lao Zi Says About It
        </p>
        <div className="flex items-center justify-center size-6 rounded-full bg-stone-900 text-white shrink-0">
          <span className="font-cn text-[11px] leading-none">道</span>
        </div>
      </div>

      <LaoZiPassageCard mappings={mappings} />
    </div>
  );
}

export default TaoPassageView;
