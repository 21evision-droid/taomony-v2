// ── Sleep Module Mock Data (Phase 1: Basic + Advanced skeleton) ──
// 28-day cycle = 4 natural weeks (Mon–Sun). Two sub-modules: Basic
// (nightly routine + nightly status) and Advanced (Golden Flower +
// Sleep Nutrition, content skeleton only).
//
// Redesigned model (no checkbox, no sequential gating):
//   - The nightly routine is a reminder list of 6 items shown in full on
//     Monday; Tue–Sun show only the day's one overall status.
//   - Each day records a single status: Practiced / Partly Practiced / Skipped
//   - Weekly check-in (≥5 of 7 days with Practiced or Partly Practiced);
//     a missed week restarts Monday
//
// Video content and exact step-by-step copy are supplied later by the
// content team; the descriptions below are placeholder drafts.

export const PART1_ACTIONS = [
  {
    id: 'wogu',
    title: 'Holding Fists',
    description: `Gently press each thumb against the base of the ring finger, then curl the remaining fingers around the thumb to form a loose fist. Rest both hands on either side of the navel.

In traditional Daoist practice, this hand gesture symbolizes holding the mind inward and preventing attention from wandering outward.`,
    videoUrl: null,
  },
  {
    id: 'kouchi',
    title: 'Teeth Tapping & Saliva Swallowing',
    description: `Keep your lips closed and gently tap your upper and lower teeth together, first the front teeth and then the back teeth, 36 times each.

Next, move your tongue along the gums in clockwise and counterclockwise circles, nine times in each direction, to stimulate saliva production. When saliva has accumulated in your mouth, swallow it slowly in three small sips, imagining a gentle warmth descending toward the lower abdomen, traditionally known as the Dantian.`,
    videoUrl: null,
  },
  {
    id: 'mingtiangu',
    title: 'Heavenly Drum',
    description: `Rub your palms together until warm, then gently cover both ears with your palms, placing your fingers against the back of your head.

Rest your index fingers on top of your middle fingers, then use them to tap the base of the skull gently 36 times. Notice the resonant sound perceived within your ears. After tapping, keep your ears covered for three seconds, then release your hands. Repeat three times.`,
    videoUrl: null,
  },
  {
    id: 'huxi',
    title: 'Natural Breathing',
    description: `With your hands resting in the Shou Gu position, practice slow, comfortable abdominal breathing.

As you inhale, gently notice the breath and the subtle movement of your lower abdomen. As you exhale, allow the breath to flow out slowly and naturally, without forcing it.

Traditionally, this practice is described as gathering the breath inward and returning it to its source, helping quiet the mind and prepare for sleep.`,
    videoUrl: null,
  },
  {
    id: 'chant',
    title: 'Chant',
    description: `Chant — Om @ 432Hz

One sound to end the day: Om. Breathe in slowly, and let "Om" roll out on the exhale — low, steady, and unhurried, tuned to 432 Hz. There are no words to follow and nothing to learn; the vibration itself does the work, drawing a scattered mind back to a single point. When the sound fades, rest in the quiet it leaves behind — then lie down, and let sleep come`,
    videoUrl: null,
  },
];

export const PART2_METHODS = [
  {
    id: 'breath',
    title: 'Listening to the Breath',
    zh: '听息',
    description:
      'Rest your attention on the natural rhythm of your breathing, without trying to control it.',
    videoUrl: '/sleep/listening-to-the-breath-v6.mp4',
  },
];

// ── Categorized guidance videos (one slot per category) ─────
// videoUrl: null → placeholder "Silent demonstration video — coming soon".
// Slots stay independent so each category's real video can be dropped in
// separately later.

export const BASIC_VIDEOS = [
  { id: 'before-lying-down', title: 'Before Lying Down', videoUrl: null },
  { id: 'after-lying-down', title: 'After Lying Down', videoUrl: null },
];

// Slogan shown on the Basic video covers while they are unplayed placeholders.
// Kept word-for-word; each line renders on its own row, centered on the cover.
export const BASIC_VIDEO_SLOGAN = [
  'No Bedtime Stories.',
  'No Bedtime Music.',
  'Just Tao.',
];

export const ADVANCED_VIDEOS = [
  {
    id: 'golden-flower',
    title: 'Golden Flower Sleep',
    videoUrl: null,
  },
];

// ── Advanced content sections ────────────────────────────────
// Golden Flower Sleep = one card with two sub-tabs (About / The Steps).
// The Steps tab hosts the weekly cycle: Monday shows the full practice
// (ADVANCED_STEPS_CONTENT), Tue–Sun show only the day's status.

export const ADVANCED_CONTENT_SECTIONS = [
  {
    id: 'golden-flower',
    title: 'Golden Flower Sleep',
    tabs: [
      {
        id: 'about',
        title: 'About',
        subtitle: 'A Hidden Treasure in The Secret of the Golden Flower',
        content: {
          heading: 'About Golden Flower Sleep',
          body: `The Secret of the Golden Flower is a Taoist classic of inner cultivation. Its goal was never sleep. It points far beyond it — toward the great coalescence of the Golden Flower, the full flowering of a person's inner light.

Yet every step of that long path begins the same way: by turning the light around. Before anything else, the practitioner gathers in the attention that the eyes and ears scatter into the world all day, draws it inward, and lets the mind settle into stillness.

Golden Flower Sleep takes only this first step — and stops there. It does not promise the classic's destination. It borrows the doorway, in two parts: first resting the gaze on the tip of the nose, then turning the light around, until the senses grow quiet. And a mind that has truly grown quiet does not need to be put to sleep. Sleep follows on its own.`,
        },
      },
      {
        id: 'steps',
        title: 'The Steps',
        subtitle: 'Tao Applied to Sleep',
      },
    ],
  },
];

// The Steps — Monday's full practice content inside the weekly cycle.
export const ADVANCED_STEPS_CONTENT = {
  intro: `Sit comfortably in bed, your back supported. Once you start, you won't need your phone again.`,
  steps: [
    {
      id: 'rest-eyes',
      icon: 'eye',
      title: 'Rest Your Eyes on the Tip of Your Nose',
      body: `Let your eyelids lower, and let your gaze rest softly on the tip of your nose. Don't stare, and don't try to see clearly — a soft, unfocused gaze is enough. If your eyes feel tired, simply let them close and move on. Stay here for a minute or two.`,
    },
    {
      id: 'turn-light',
      icon: 'sun',
      title: 'Turn the Light Around',
      body: `Now close your eyes. Let the point you were resting on drift inward, to the quiet space between your eyes — the Heavenly Heart. Let your hearing turn inward too. Rest your ears on the quietest sound in the room, or on the quiet itself. Don't go searching for it. Your ears will find their resting place on their own. Thoughts will come. Let them pass. Nothing needs your attention now. Stay here for a minute or two.`,
    },
    {
      id: 'lie-down',
      icon: 'bed',
      title: 'Lie Down',
      body: `Lie down, and let the practice end. There is nothing more to do — no watching, no listening, no following. If you are still awake, that's fine. Resting quietly is enough. Everything else can wait until morning.`,
    },
  ],
};

export const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const WEEKS_PER_CYCLE = 4;
export const MIN_CHECKINS = 5;

export function getActionById(id) {
  return PART1_ACTIONS.find((a) => a.id === id);
}

export function getMethodById(id) {
  return PART2_METHODS.find((m) => m.id === id);
}

// ── Harvest options (placeholder "What actually changed?") ──

export const HARVEST_BODY_OPTIONS = [
  { id: 'fall-asleep', text: 'I fall asleep more easily' },
  { id: 'stay-asleep', text: 'I wake less during the night' },
  { id: 'rested', text: 'I feel more rested in the morning' },
  { id: 'calm', text: 'I feel calmer as bedtime approaches' },
];

export const HARVEST_BEHAVIOR_OPTIONS = [
  { id: 'settle', text: 'I can settle my attention more easily' },
  { id: 'let-go', text: 'I worry less when thoughts come up' },
  { id: 'habit', text: 'My bedtime routine feels more natural' },
  { id: 'independent', text: 'I rely less on external aids to sleep' },
];

// ── Daily status (one per day, replaces the old per-item checklist) ──

export const DAY_STATUSES = [
  { id: 'practiced', label: 'Practiced' },
  { id: 'partly', label: 'Partly Practiced' },
  { id: 'skipped', label: 'Skipped' },
];

// Statuses that count a day toward the weekly ≥5-day check-in.
export const CHECKED_IN_STATUSES = ['practiced', 'partly'];

// One light, sleep-adjacent line per day of the 28-day cycle.
export const DAILY_QUOTES = [
  'The best bedtime story is a quiet mind.',
  'Sleep is the original meditation.',
  'Counting sheep is just cardio for your imagination.',
  'Even the moon needs to rise before it can rest.',
  'Your pillow has been waiting all day for this.',
  'One breath in, one worry out.',
  "Tonight's agenda: rest. That's the whole agenda.",
  'Loose fists, loose thoughts, loose plans for tomorrow.',
  "The tongue knows: saliva is nature's lullaby.",
  "Tapping your teeth won't summon the tooth fairy, but it helps.",
  'Heavenly drum practice: no drumsticks required.',
  'Your ears have their own quiet music. Give it a listen.',
  'A calm body is the fastest shortcut to sleep.',
  "Don't chase sleep — invite it over for tea.",
  'The breath never argues. It just breathes.',
  "Tomorrow's worries called; you're asleep.",
  "Resting isn't lazy. It's the Tao of recharging.",
  'Close your eyes: the day is done, you did enough.',
  "The body knows how to sleep. Get out of its way.",
  'Inner sounds tonight: no cover charge.',
  "Let your thoughts be clouds — you're the sky.",
  'A warm belly is half the journey to dreamland.',
  "Sleep is the one meeting you can't be late to.",
  "Gently now — even water doesn't rush to the ocean.",
  "The night doesn't need a to-do list.",
  'Breathe out the day, breathe in the moon.',
  'Well rested is a quiet superpower.',
  'See you in the morning — the Tao is off duty.',
];

// ── Orientation (intro unit) ────────────────────────────────
// One intro video placeholder + a small deck of flip flashcards. Viewing a
// card's answer marks it complete; completing every card permanently unlocks
// Basic and Advanced practice (see sleepOrientationStore). Real video and
// question/answer copy are supplied later by the content team.

export const ORIENTATION_VIDEO = {
  id: 'orientation-intro',
  title: 'Introduction',
  videoUrl: null,
};

export const ORIENTATION_FLASHCARDS = [
  {
    id: 'what-is-taoist-sleep-1',
    topic: 'What is Taoist Sleep?',
    front: 'What is Taoist Sleep?',
    back: 'Placeholder — the full answer will be added later.',
  },
  {
    id: 'what-is-taoist-sleep-2',
    topic: 'What is Taoist Sleep?',
    front: 'What is Taoist Sleep?',
    back: 'Placeholder — the full answer will be added later.',
  },
  {
    id: 'different-from-apps-1',
    topic: 'How is Taoist Sleep different from regular sleep apps?',
    front: 'How is Taoist Sleep different from regular sleep apps?',
    back: 'Placeholder — the full answer will be added later.',
  },
  {
    id: 'different-from-apps-2',
    topic: 'How is Taoist Sleep different from regular sleep apps?',
    front: 'How is Taoist Sleep different from regular sleep apps?',
    back: 'Placeholder — the full answer will be added later.',
  },
];
