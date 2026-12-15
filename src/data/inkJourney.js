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

  burnout: {
    theme: 'Career & Purpose',
    challenge: 'Burnout',
    question: '“I am exhausted by work I used to care about.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Burnout is not working too hard. It is working against your own nature, every day, without bending.\nThe Tao bends — and survives.',
      body: [
        'Burnout is rarely caused by caring too little. It comes from carrying everything rigidly — every deadline, every expectation, every proof that you are still good at this. What is stiff breaks; what is supple lasts. The Tao does not ask you to care less. It asks where you have stopped bending, and what would still be standing if you let the wind pass through.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“What is soft and yielding is a disciple of life.”',
      cite: '《Tao Te Ching》Chapter 76',
    },
    journey: { id: 'burnout', durationDays: 3 },
    dimensionSlug: 'career-purpose',
    assets: INK_ASSETS,
  },

  'finding-direction': {
    theme: 'Career & Purpose',
    challenge: 'Finding direction',
    question: '“I don’t know what I should do with my life.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Your direction is not hiding in another job posting.\nIt is heard in stillness, not in searching.',
      body: [
        'When direction is lost, the instinct is to search harder — more plans, more comparisons, more noise. But a compass does not work while it is being shaken. The Tao suggests the opposite movement: stop, grow quiet, and let what is already true in you become audible. Direction is rarely invented. It is recognized.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Without going outside, you may know the whole world.”',
      cite: '《Tao Te Ching》Chapter 47',
    },
    journey: { id: 'finding-direction', durationDays: 3 },
    dimensionSlug: 'career-purpose',
    assets: INK_ASSETS,
  },

  'success-pressure': {
    theme: 'Career & Purpose',
    challenge: 'Success pressure',
    question: '“Everyone is watching whether I succeed.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'When your worth rises and falls with every review, promotion, and title, you are wearing a chain.\nThe Tao wears none.',
      body: [
        'Success pressure is not really about the work. It is about what has attached itself to you — a name, a rank, a reputation that must be defended every day. Lao Zi saw that praise and blame bind the same way: both make your worth depend on other people’s eyes. The Tao loosens the chain not by winning more, but by needing the watching less.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Favor and disgrace are both alarming.”',
      cite: '《Tao Te Ching》Chapter 13',
    },
    journey: { id: 'success-pressure', durationDays: 3 },
    dimensionSlug: 'career-purpose',
    assets: INK_ASSETS,
  },

  meaning: {
    theme: 'Career & Purpose',
    challenge: 'Meaning',
    question: '“My work pays the bills, but it means nothing to me.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Work becomes meaningful not when it impresses others,\nbut when it is aligned with the Tao in you.',
      body: [
        'Meaning is usually chased as something to add — a bigger title, a grander mission. Lao Zi points the other way: the usefulness of a cup is its emptiness, the space that can hold something. A working life feels meaningless when it is full of everything except room — room for people, for craft, for a self. Meaning returns when space does.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“We shape clay into a pot, but it is the emptiness inside that holds whatever we want.”',
      cite: '《Tao Te Ching》Chapter 11',
    },
    journey: { id: 'meaning', durationDays: 3 },
    dimensionSlug: 'career-purpose',
    assets: INK_ASSETS,
  },

  ambition: {
    theme: 'Career & Purpose',
    challenge: 'Ambition',
    question: '“I cannot enjoy what I have won. I am already chasing more.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Ambition without the Tao is a fire that must always grow.\nOne day it burns the house it was meant to warm.',
      body: [
        'Ambition is fire: it warms, cooks, and lights the way — at the right size. The trouble begins when the fire must always grow, when every achievement only raises the required size of the next. Lao Zi does not ask you to put the fire out. He asks whether you can be still enough to enjoy its warmth. A fire that is tended gives; a fire that is fed without end takes the house.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Without desire, there is stillness, and the world settles itself.”',
      cite: '《Tao Te Ching》Chapter 37',
    },
    journey: { id: 'ambition', durationDays: 3 },
    dimensionSlug: 'career-purpose',
    assets: INK_ASSETS,
  },

  'financial-anxiety': {
    theme: 'Money & Consumption',
    challenge: 'Financial anxiety',
    question: '“I worry about money even when I have enough.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Money can guard your life. It cannot be your life.\nThe Tao knows which is heavier.',
      body: [
        'Financial anxiety survives every raise because it was never only about money. Underneath sits an older question: if things go wrong, will I be held, or will I fall? Lao Zi asks which is dearer, your life or your wealth — and notices that the one who grips wealth hardest often trusts life least. The Tao does not promise riches. It suggests that a life lived in grip is already a kind of poverty, whatever the balance says.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Which is dearer, your life or your wealth?”',
      cite: '《Tao Te Ching》Chapter 44',
    },
    journey: { id: 'financial-anxiety', durationDays: 3 },
    dimensionSlug: 'money-consumption',
    assets: INK_ASSETS,
  },

  desire: {
    theme: 'Money & Consumption',
    challenge: 'Desire',
    question: '“I buy things I don’t need, and the wanting never stops.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Desire without the Tao is thirst drinking salt water.\nEvery purchase promises rest, and delivers more thirst.',
      body: [
        'The five colors blind the eye, Lao Zi says — not because color is evil, but because a flooded sense stops sensing. Buying works the same way: each purchase quiets the wanting for a day and trains it for tomorrow. The problem is not the things. It is drinking salt water for thirst, and calling the next drink the cure.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“The five colors blind the eye.”',
      cite: '《Tao Te Ching》Chapter 12',
    },
    journey: { id: 'desire', durationDays: 3 },
    dimensionSlug: 'money-consumption',
    assets: INK_ASSETS,
  },

  'lifestyle-pressure': {
    theme: 'Money & Consumption',
    challenge: 'Lifestyle pressure',
    question: '“I feel I must live a life that looks successful.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'A life lived for other people’s eyes\nis the most expensive life of all.',
      body: [
        'The house, the car, the holidays, the schools — each may be good in itself. The pressure begins when they are chosen as evidence, proof shown to an audience that never actually asked. Lao Zi warns that displaying what is desirable teaches the heart to be disturbed. A life arranged for display must be paid for twice: once in money, once in freedom.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Do not display what is desirable, and hearts will not be disturbed.”',
      cite: '《Tao Te Ching》Chapter 3',
    },
    journey: { id: 'lifestyle-pressure', durationDays: 3 },
    dimensionSlug: 'money-consumption',
    assets: INK_ASSETS,
  },

  debt: {
    theme: 'Money & Consumption',
    challenge: 'Debt',
    question: '“My debt follows me everywhere I go.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Debt is desire that arrived before discipline.\nThe Tao teaches restraint before the bill teaches it for you.',
      body: [
        'Debt follows you because it is time, not just money: next month’s work already belongs to last year’s choices. Shame makes it heavier and secrecy makes it grow, because what is not looked at cannot be repaid. Lao Zi pictures the sage holding the contract without pressing the debtor. The debt is real, but cruelty — including your own — collects nothing.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“The sage holds the contract, but does not press the debtor.”',
      cite: '《Tao Te Ching》Chapter 79',
    },
    journey: { id: 'debt', durationDays: 3 },
    dimensionSlug: 'money-consumption',
    assets: INK_ASSETS,
  },

  giving: {
    theme: 'Money & Consumption',
    challenge: 'Giving',
    question: '“I find it hard to give. Part of me always wants to keep.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Giving is not losing. It is the Tao moving through you —\nand what moves through you, enriches you.',
      body: [
        'The fear says: hold tighter, there may not be enough. The Tao answers with water. A river is not emptied by flowing; it is kept alive by it, while the pond that holds everything slowly stagnates. Lao Zi ends the classic here: the more you give to others, the more you have. Giving is not losing wealth. It is wealth changing into the one form no market can take.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“The more you give to others, the more you have.”',
      cite: '《Tao Te Ching》Chapter 81',
    },
    journey: { id: 'giving', durationDays: 3 },
    dimensionSlug: 'money-consumption',
    assets: INK_ASSETS,
  },

  'digital-distraction': {
    theme: 'Modern Life',
    challenge: 'Digital distraction',
    question: '“I reach for my phone before I even know why.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Your attention is your life, spent in small pieces.\nThe Tao gathers it back into one.',
      body: [
        'The phone is not evil. It is simply very good at spending your attention for you — a message here, a video there, a hundred small withdrawals a day. Information, stimulation, distraction: three names for one leak. The Tao practice is not to smash the phone. It is to notice the reaching, and sometimes, to let the hand rest. Attention gathered back is life gathered back.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Close the openings. Shut the doors. Blunt the sharpness. Untie the knots.”',
      cite: '《Tao Te Ching》Chapter 52',
    },
    journey: { id: 'digital-distraction', durationDays: 3 },
    dimensionSlug: 'modern-life',
    assets: INK_ASSETS,
  },

  rushing: {
    theme: 'Modern Life',
    challenge: 'Rushing',
    question: '“Everything in my life feels urgent, all the time.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Speed is not progress.\nThe Tao moves slowly, and arrives.',
      body: [
        'Modern life worships speed: instant replies, same-day delivery, faster everything. But a life lived at full speed is a life skimmed, not lived. The Tao is never in a hurry, yet everything is accomplished. Slowness here is not laziness. It is the pace at which things actually ripen — including you.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Stillness is the master of restlessness.”',
      cite: '《Tao Te Ching》Chapter 26',
    },
    journey: { id: 'rushing', durationDays: 3 },
    dimensionSlug: 'modern-life',
    assets: INK_ASSETS,
  },

  comparison: {
    theme: 'Modern Life',
    challenge: 'Comparison',
    question: '“Scrolling makes me feel my life is not enough.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'You are comparing your inside to everyone else’s outside.\nThe Tao compares nothing.',
      body: [
        'The feed shows finished lives: the promotion, the holiday, the perfect morning. Your own life you know from inside — the doubts, the mess, the unfinished parts. Comparing inside to outside is a rigged game, and it always makes you lose. The Tao does not rank the pine against the bamboo. Each grows in its own shape, and neither is behind.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Not displaying what is desirable prevents the heart from being disturbed.”',
      cite: '《Tao Te Ching》Chapter 3',
    },
    journey: { id: 'comparison', durationDays: 3 },
    dimensionSlug: 'modern-life',
    assets: INK_ASSETS,
  },

  emptiness: {
    theme: 'Modern Life',
    challenge: 'Emptiness',
    question: '“I have everything I wanted, and I feel empty.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Emptiness is not a lack of things. It is a lack of Tao —\nthe fullness no thing can give.',
      body: [
        'Modern life keeps its promise: more comfort, more choice, more everything. And yet the emptiness remains, because it was never a shortage of things. A cup is useful for its emptiness, but a life is not a cup to be filled with objects. Meaning is not delivered. It grows where a person is aligned with something real — nature, craft, love, the Tao itself.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Being and non-being give birth to each other.”',
      cite: '《Tao Te Ching》Chapter 11',
    },
    journey: { id: 'emptiness', durationDays: 3 },
    dimensionSlug: 'modern-life',
    assets: INK_ASSETS,
  },

  stillness: {
    theme: 'Modern Life',
    challenge: 'Stillness',
    question: '“I cannot sit still without reaching for something.”',
    perspective: {
      mountainWords: 'Tao Perspective',
      core:
        'Stillness is not doing nothing.\nIt is where the Tao does everything.',
      body: [
        'Stillness is modern life’s missing skill. We fill every pause — elevator, queue, red light — as if silence were a problem to solve. But the Tao works in stillness the way roots work in darkness: unseen, and completely. A mind that can be still is not empty. It is finally clear enough to see.',
      ],
      note: 'Scroll to read · Tap ✕ to close',
    },
    laozi: {
      quote: '“Attain utmost emptiness. Hold fast to stillness.”',
      cite: '《Tao Te Ching》Chapter 16',
    },
    journey: { id: 'stillness', durationDays: 3 },
    dimensionSlug: 'modern-life',
    assets: INK_ASSETS,
  },
};

export function getInkJourney(slug) {
  return INK_JOURNEYS[slug] || null;
}
