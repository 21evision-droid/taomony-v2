// InkJourney — "Into the Mountain" ink-wash flow (5 screens).
// Data-driven from src/data/inkJourney.js. Phase 1 wires only the
// Self-Acceptance challenge; other challenges keep the existing
// scenario page.
//
// Screens: 1 gate closed → 2 gate open → 3 climb to the gold pavilion →
// 4 dwelling + floating scroll (Tao Perspective) → 5 Lao Zi video →
// Journey page (existing).

import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { getInkJourney } from '../data/inkJourney';
import { getActiveJourney, beginJourney } from '../data/journeyStore';
import { useAuth } from '../contexts/AuthContext';
import './InkJourney.css';

function InkJourney() {
  const { scenarioSlug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const config = getInkJourney(scenarioSlug);

  // Optional ?screen=N (1–5) lets the Journey page return straight to the
  // Lao Zi screen. Clamped to the 5-screen range; default is screen 1.
  const screenParam = parseInt(new URLSearchParams(location.search).get('screen'), 10);
  const initialScreen = screenParam >= 1 && screenParam <= 5 ? screenParam - 1 : 0;
  const [screen, setScreen] = useState(initialScreen);
  const [zoom, setZoom] = useState(false);
  const [scrollOpen, setScrollOpen] = useState(false);
  const [laoziRevealed, setLaoziRevealed] = useState(false);

  // Preload the five images + video at flow start so screen switches never
  // flash white and screen 5's video is ready before it appears.
  useEffect(() => {
    if (!config) return;
    const images = [
      config.assets.gateClosed,
      config.assets.gateOpen,
      config.assets.mountainPath,
      config.assets.dwellingScroll,
      config.assets.laoziMountains,
    ];
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    const video = document.createElement('video');
    video.preload = 'auto';
    video.src = config.assets.laoziWalking;
    video.load();
  }, [config]);

  // Start the path push-in a frame after screen 3 (index 2) fades in.
  useEffect(() => {
    if (screen === 2) {
      requestAnimationFrame(() => setZoom(true));
    }
  }, [screen]);

  if (!config) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f5efe6] px-5">
        <p className="text-stone-400 text-sm">This journey is not available.</p>
        <Link to="/learning" className="mt-3 text-stone-600 text-sm underline">
          Back to Learning
        </Link>
      </div>
    );
  }

  const { assets } = config;

  const go = (n) => setScreen(n);

  const goBack = () => {
    setScrollOpen(false);
    if (screen === 0) {
      navigate(`/learning/${config.dimensionSlug}`);
      return;
    }
    if (screen === 4) {
      // Backing out of the Lao Zi screen: keep the scroll closed and show
      // the "What Lao Zi says" link directly.
      setLaoziRevealed(true);
    }
    setScreen(screen - 1);
  };

  const openScroll = () => setScrollOpen(true);
  const closeScroll = () => {
    setScrollOpen(false);
    setLaoziRevealed(true);
  };

  const handleJourney = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`);
      return;
    }
    // Do not reset an already-active same journey (preserves engagements).
    const active = getActiveJourney();
    if (!active || active.journeyId !== config.journey.id) {
      beginJourney(config.journey.id, config.journey.durationDays);
    }
    navigate(`/learning/journey/${config.journey.id}`);
  };

  const coreLines = config.perspective.core.split('\n');
  const quoteLines = config.laozi.quote.split('\n');

  return (
    <div className="ink-stage">
      <div className="ink-phone">
        {!scrollOpen && (
          <button className="ink-back" onClick={goBack} aria-label="Back">
            ←
          </button>
        )}
        {/* ── 1 · Gate closed ── */}
        <section className={`ink-screen ${screen === 0 ? 'ink-on' : ''}`}>
          <img className="ink-bg" src={assets.gateClosed} alt="" />
          <div className="ink-mist" style={{ top: '44%' }} />
          <div className="ink-kicker">{config.theme}</div>
          <div className="ink-title">Which gate is yours?</div>
          <div className="ink-gateHint">
            <div className="ink-tap">
              Tap the gate to enter <span className="ink-arr">↑</span>
            </div>
            <div className="ink-name">{config.challenge}</div>
          </div>
          <div className="ink-tapzone" onClick={() => go(1)} />
        </section>

        {/* ── 2 · Gate open ── */}
        <section className={`ink-screen ${screen === 1 ? 'ink-on' : ''}`}>
          <img className="ink-bg" src={assets.gateOpen} alt="" />
          <div className="ink-mist" style={{ top: '40%' }} />
          <div className="ink-title">The way is open</div>
          <div className="ink-insideHint">
            <span className="ink-track">
              Tap to walk up the mountain ↑&nbsp;&nbsp;&nbsp;Tap to walk up the
              mountain ↑
            </span>
          </div>
          <div className="ink-tapzone" onClick={() => go(2)} />
        </section>

        {/* ── 3 · Climb the path to the gold pavilion ── */}
        <section
          className={`ink-screen ${screen === 2 ? 'ink-on' : ''} ${zoom ? 'ink-zoom' : ''}`}
        >
          <img className="ink-bg" src={assets.mountainPath} alt="" />
          <div className="ink-mist" style={{ top: '52%' }} />
          <div className="ink-mist" style={{ top: '70%', animationDuration: '12s' }} />
          <div className="ink-hutHint">
            Tap the pavilion
            <br />
            on the mountain
          </div>
          <div className="ink-hutGlow" />
          <div className="ink-hutRing" />
          <div className="ink-hutTap" onClick={() => go(3)} />
        </section>

        {/* ── 4 · Dwelling + floating scroll ── */}
        <section className={`ink-screen ink-dwelling ${screen === 3 ? 'ink-on' : ''}`}>
          <img className="ink-bg" src={assets.dwellingScroll} alt="" />
          <div className="ink-mist" style={{ top: '56%' }} />
          <div className="ink-kicker">{config.challenge}</div>
          <div className="ink-qline">{config.question}</div>
          <div className="ink-mountainWords">{config.perspective.mountainWords}</div>
          <div className="ink-scrollLabel">
            <span className="ink-track">{config.perspective.mountainWords}</span>
          </div>
          {!laoziRevealed && <div className="ink-scrollArrow">↓</div>}
          {laoziRevealed && (
            <div className="ink-laoziLink ink-on" onClick={() => go(4)}>
              What Lao Zi says about it →
            </div>
          )}
          <div className="ink-tapzone" onClick={openScroll} />
          <div className={`ink-scrollWrap ${scrollOpen ? 'ink-on' : ''}`}>
            <div className="ink-scrollPaper">
              <button className="ink-closeX" onClick={closeScroll} aria-label="Close">
                ✕
              </button>
              <div className="ink-scrollBody">
                <div className="ink-core">
                  {coreLines.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < coreLines.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </div>
                {config.perspective.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="ink-note">{config.perspective.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5 · Lao Zi on the ox ── */}
        <section className={`ink-screen ${screen === 4 ? 'ink-on' : ''}`}>
          <video
            className="ink-bg"
            src={assets.laoziWalking}
            poster={assets.laoziMountains}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="ink-mist" style={{ top: '48%' }} />
          <div className="ink-midTitle">What Lao Zi says about it</div>
          <div className="ink-quote ink-on">
            <div className="ink-line">
              {quoteLines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < quoteLines.length - 1 ? <br /> : null}
                </span>
              ))}
            </div>
            <div className="ink-cite">{config.laozi.cite}</div>
          </div>
          <button
            className={`ink-journeyBtn ${screen === 4 ? 'ink-on' : ''}`}
            onClick={handleJourney}
          >
            Journey →
          </button>
        </section>
      </div>
    </div>
  );
}

export default InkJourney;
