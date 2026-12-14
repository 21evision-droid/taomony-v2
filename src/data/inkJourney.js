// inkJourney — config for the "Into the Mountain" ink-wash flow.
// Data-driven: each challenge contributes one entry keyed by its slug; the
// InkJourney page renders the same 5 screens from this config. The five
// Self & Growth challenges share one set of images/video (INK_ASSETS).

import gateClosed from '../assets/learning-ink/gate-closed.webp';
import gateOpen from '../assets/learning-ink/gate-open.webp';
import mountainPath from '../assets/learning-ink/mountain-path.webp';
import dwellingScroll from '../assets/learning-ink/dwelling-scroll.webp';
import laoziMountains from '../assets/learning-ink/laozi-mountains.webp';
import laoziWalking from '../assets/learning-ink/laozi-walking.mp4';

const INK_ASSETS = {
  gateClosed,
  gateOpen,
  mountainPath,
  dwellingScroll,
  laoziMountains,
  laoziWalking,
};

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
    journey: { id: 'self-acceptance', durationDays: 3 },
    dimensionSlug: 'self-growth',
    assets: INK_ASSETS,
  },

  perfectionism: {
    theme: 'Self & Growth',
    challenge: 'Perfectionism',
    question: '“Nothing I do is ever good enough.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'The standard is not the truth about you.\nIt is only a measure — and measures can be set down.',
      body: [
        'Perfectionism feels like high standards, but underneath it is fear: if it is not perfect, it will not be accepted — and neither will you. The Tao does not ask for perfection. A tree is not perfect; it is alive, and that is enough. When the inner judge speaks, you do not have to silence it. You only have to stop mistaking it for yourself.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“When people see some things as good, other things become bad.”',
      cite: '《Tao Te Ching》Chapter 2',
    },
    journey: { id: 'perfectionism', durationDays: 3 },
    dimensionSlug: 'self-growth',
    assets: INK_ASSETS,
  },

  identity: {
    theme: 'Self & Growth',
    challenge: 'Identity',
    question: '“I keep becoming whoever people need me to be.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Harmony does not come from being who others need.\nIt comes from returning to who you are.',
      body: [
        'When you live by other people’s eyes, you hand over the judgment of your own life. You become a shape for every room, and no shape is yours. The Tao points the other way: each of us follows the world we live in, and that world follows the universe — your nature is part of that order, not an obstacle to it. Returning to who you are is not selfishness. It is alignment. And harmony is what alignment feels like from inside.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“Each of us follows the world we live in.\nThat world follows the universe.\nThe universe follows the Tao.\nTao follows what is natural.”',
      cite: '《Tao Te Ching》Chapter 25',
    },
    journey: { id: 'identity', durationDays: 3 },
    dimensionSlug: 'self-growth',
    assets: INK_ASSETS,
  },

  'personal-transformation': {
    theme: 'Self & Growth',
    challenge: 'Personal transformation',
    question: '“I want to change, but I keep becoming the same person.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Transformation is not becoming someone else.\nIt is making room for who you already are.',
      body: [
        'Most attempts to change begin with rejection: this part of me must go. The Tao begins elsewhere — with room. A river does not force its banks; it finds the low places and flows. When your life has room for your nature, change stops being a war against yourself and becomes a rearrangement. Small, honest, and therefore lasting.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“Knowing contentment is freedom from disgrace.\nKnowing when to stop is freedom from danger.”',
      cite: '《Tao Te Ching》Chapter 44',
    },
    journey: { id: 'personal-transformation', durationDays: 3 },
    dimensionSlug: 'self-growth',
    assets: INK_ASSETS,
  },

  'growing-with-the-tao': {
    theme: 'Self & Growth',
    challenge: 'Growing with the Tao',
    question: '“I feel like I’m falling behind in life.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'There is no schedule in nature.\nThere are only seasons — and you are in yours.',
      body: [
        'Falling behind assumes a race: one road, one pace, everyone measured against everyone. The Tao sees a field, not a race. Bamboo and pine do not compete; each grows in its season, at its speed, toward its own shape. Growing with the Tao means trusting that rhythm in yourself — one step today, and the measuring tape put away.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“A journey of a thousand miles begins with a single step.”',
      cite: '《Tao Te Ching》Chapter 64',
    },
    journey: { id: 'growing-with-the-tao', durationDays: 3 },
    dimensionSlug: 'self-growth',
    assets: INK_ASSETS,
  },
};

export function getInkJourney(slug) {
  return INK_JOURNEYS[slug] || null;
}
