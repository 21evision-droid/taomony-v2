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

  anxiety: {
    theme: 'Mind & Emotions',
    challenge: 'Anxiety',
    question: '“My mind won’t stop racing about what might happen.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Anxiety lives in a future that has not happened.\nThe Tao brings you back to the only moment you can actually live.',
      body: [
        'Anxiety is the mind rehearsing disasters that have not occurred. The rehearsal feels like preparation, but it only spends today on a tomorrow that may never arrive. The Tao does not ask you to stop caring about the future. It asks you to return to the present, where your feet are, where the next real step is. Calm is not the absence of uncertainty. It is standing in the present while uncertainty passes overhead, like weather.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Empty yourself of everything.\nLet the mind become still.”',
      cite: '《Tao Te Ching》Chapter 16',
    },
    journey: { id: 'anxiety', durationDays: 3 },
    dimensionSlug: 'mind-emotions',
    assets: INK_ASSETS,
  },

  stress: {
    theme: 'Mind & Emotions',
    challenge: 'Stress',
    question: '“I am carrying more than I can hold.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Stress is not only how much you carry.\nIt is carrying it all at once, all the time.',
      body: [
        'Modern life teaches adding: more tasks, more tabs open, more weight on the same shoulders. The Tao teaches the opposite movement — subtract. Each day, set one thing down. Not forever, just for now. A load carried in turns is lighter than a load carried all at once, and rest is not what you earn after the work. It is part of how the work gets done.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“In the pursuit of learning, every day something is acquired.\nIn the pursuit of Tao, every day something is dropped.”',
      cite: '《Tao Te Ching》Chapter 48',
    },
    journey: { id: 'stress', durationDays: 3 },
    dimensionSlug: 'mind-emotions',
    assets: INK_ASSETS,
  },

  'inner-conflict': {
    theme: 'Mind & Emotions',
    challenge: 'Inner conflict',
    question: '“Part of me wants one thing. Part of me wants the opposite.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'You are not two people at war.\nYou are one river with two currents — and a river does not fight itself.',
      body: [
        'Inner conflict feels like a flaw: a whole person should know what they want. The Tao sees it differently. Opposites belong together — rest and ambition, safety and freedom. The war begins only when you demand that one side win and the other disappear. Harmony is not choosing one voice and silencing the other. It is letting both be heard until they find the same direction.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Yield and overcome.\nBend and be straight.”',
      cite: '《Tao Te Ching》Chapter 22',
    },
    journey: { id: 'inner-conflict', durationDays: 3 },
    dimensionSlug: 'mind-emotions',
    assets: INK_ASSETS,
  },

  anger: {
    theme: 'Mind & Emotions',
    challenge: 'Anger',
    question: '“My anger comes out faster than I can catch it.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Anger is hard and fast.\nThe Tao answers with what is soft — and soft is what wears stone away.',
      body: [
        'Anger feels like strength, but it is usually pain moving quickly: a boundary crossed, a need unheard. Fighting anger with more force only makes two fires. Water does not argue with stone; it flows around it, and over time the stone changes shape. You do not have to suppress the anger or obey it. You can let it pass through like weather, and speak when the water is clear again.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“Nothing in the world is softer than water, yet nothing is better at overcoming the hard.”',
      cite: '《Tao Te Ching》Chapter 78',
    },
    journey: { id: 'anger', durationDays: 3 },
    dimensionSlug: 'mind-emotions',
    assets: INK_ASSETS,
  },

  grief: {
    theme: 'Mind & Emotions',
    challenge: 'Grief',
    question: '“I have lost something I cannot get back.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Loss is real, and so is return.\nIn the Tao, nothing ends without turning toward a beginning.',
      body: [
        'Grief is love with nowhere to go. The Tao does not rush it or explain it away. Seasons turn: what falls in autumn feeds what rises in spring. What you lost has changed form, not vanished — it lives in what it taught you, whom it made you, and how you now love. You do not have to let go on anyone’s schedule. You only have to trust that the turning is already happening.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Returning is the movement of the Tao.”',
      cite: '《Tao Te Ching》Chapter 40',
    },
    journey: { id: 'grief', durationDays: 3 },
    dimensionSlug: 'mind-emotions',
    assets: INK_ASSETS,
  },

  marriage: {
    theme: 'Relationships',
    challenge: 'Marriage',
    question: '“We live in the same house, but we feel like strangers.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Marriage is not two people becoming one.\nIt is two whole people learning to move together, like yin and yang.',
      body: [
        'A marriage does not fail when two people differ. It strains when each asks the other to stop differing. Yin and yang are not the same, and that is exactly why they can hold each other. Harmony in a marriage is not agreement on everything. It is two whole people, each still themselves, turning toward each other again and again.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“All things carry yin and embrace yang.\nTheir harmony comes from blending together.”',
      cite: '《Tao Te Ching》Chapter 42',
    },
    journey: { id: 'marriage', durationDays: 3 },
    dimensionSlug: 'relationships',
    assets: INK_ASSETS,
  },

  conflict: {
    theme: 'Relationships',
    challenge: 'Conflict',
    question: '“Every disagreement with someone I love turns into a fight.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Winning the argument and keeping the relationship are rarely the same thing.\nThe Tao chooses the relationship.',
      body: [
        'In a fight with someone you love, there are always two things on the table: the point, and the person. Winning protects the point and spends the person. The Tao fighter does not need an enemy. They stay soft enough to hear what the argument is really asking for, and firm enough not to abandon themselves to end it.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“A good fighter is never angry.\nA good winner never needs to fight.”',
      cite: '《Tao Te Ching》Chapter 68',
    },
    journey: { id: 'conflict', durationDays: 3 },
    dimensionSlug: 'relationships',
    assets: INK_ASSETS,
  },

  'letting-go': {
    theme: 'Relationships',
    challenge: 'Letting go',
    question: '“The relationship is over, but I cannot let it go.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Holding on does not keep what is gone.\nIt only keeps you from what is next.',
      body: [
        'A closed hand cannot receive anything. That is the quiet cost of holding on: not only pain about the past, but no room for what is arriving. The Tao does not ask you to pretend it did not matter. It asks you to notice when something is finished, and to open your hands — not because it was worthless, but because it is complete.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“When the work is done, withdraw.\nThis is the way of the Tao.”',
      cite: '《Tao Te Ching》Chapter 9',
    },
    journey: { id: 'letting-go', durationDays: 3 },
    dimensionSlug: 'relationships',
    assets: INK_ASSETS,
  },

  loneliness: {
    theme: 'Relationships',
    challenge: 'Loneliness',
    question: '“I am surrounded by people, and still I feel alone.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'When the Tao is fulfilled in you,\nloneliness finds nowhere to stand.',
      body: [
        'Modern loneliness is strange: more contact than ever, and emptier than ever. That is because loneliness is not a shortage of people. It is a shortage of connection to what is real. The Tao does not depend on noise, crowds, or being needed. It stands alone and is never exhausted, because it is one with the universe and the world we live in. As the Tao becomes fulfilled in a person, the emptiness loneliness feeds on is simply no longer there.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote:
        '“It stands alone and does not change.\nIt goes everywhere and is never exhausted.”',
      cite: '《Tao Te Ching》Chapter 25',
    },
    journey: { id: 'loneliness', durationDays: 3 },
    dimensionSlug: 'relationships',
    assets: INK_ASSETS,
  },

  boundaries: {
    theme: 'Relationships',
    challenge: 'Boundaries',
    question: '“I say yes to everyone, and there is nothing left for me.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Too far breeds resentment. Too close breeds contempt.\nThe Tao keeps the right distance.',
      body: [
        'In every relationship there is a distance where respect lives. Stand too far and people feel your coldness; stand too close, always giving, always available, and people stop seeing the gift. This is yin and yang in human form: warmth needs space the way fire needs air. Knowing what is enough — enough time, enough giving, enough of you — is not selfishness. It is how love keeps its value.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Who knows that enough is enough will always have enough.”',
      cite: '《Tao Te Ching》Chapter 46',
    },
    journey: { id: 'boundaries', durationDays: 3 },
    dimensionSlug: 'relationships',
    assets: INK_ASSETS,
  },
};

export function getInkJourney(slug) {
  return INK_JOURNEYS[slug] || null;
}
