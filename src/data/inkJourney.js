// inkJourney — config for the "Into the Mountain" ink-wash flow.
// Data-driven: each challenge contributes one entry; the InkJourney page
// renders the same 5 screens from this config. Phase 1 wires only
// Self-Acceptance; other challenges keep the existing scenario page.

import gateClosed from '../assets/learning-ink/gate-closed.webp';
import gateOpen from '../assets/learning-ink/gate-open.webp';
import mountainPath from '../assets/learning-ink/mountain-path.webp';
import dwellingScroll from '../assets/learning-ink/dwelling-scroll.webp';
import laoziMountains from '../assets/learning-ink/laozi-mountains.webp';
import laoziWalking from '../assets/learning-ink/laozi-walking.mp4';

const INK_JOURNEYS = {
  'self-acceptance': {
    theme: 'Self & Growth',
    challenge: 'Self-Acceptance',
    question: "“I can't accept the person I am right now.”",
    perspective: {
      mountainWords: 'Tao Perspective',
      core: 'You are not a problem to be fixed.\nYou are a nature to be seen.',
      body: [
        'Most of the pain of self-rejection comes not from who you are, but from the verdict you keep passing on who you are. The seeing and the judging have become tangled together.',
        'Tao does not ask you to approve of everything in yourself. It asks something quieter: to look first, and judge later — or perhaps, in time, not at all.',
        'A pine does not apologize for not being a willow. It simply grows the way a pine grows. Your nature, seen clearly, stops looking like a flaw and starts looking like a shape.',
        'Acceptance is not the end of change. It is the ground change can finally stand on.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Knowing others is wisdom.\nKnowing yourself is enlightenment.”',
      cite: '《Tao Te Ching》Chapter 33',
    },
    journey: { id: 'embrace-your-nature', durationDays: 14 },
    dimensionSlug: 'self-growth',
    assets: {
      gateClosed,
      gateOpen,
      mountainPath,
      dwellingScroll,
      laoziMountains,
      laoziWalking,
    },
  },
};

export function getInkJourney(slug) {
  return INK_JOURNEYS[slug] || null;
}
