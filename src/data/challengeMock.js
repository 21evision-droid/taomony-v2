// ── Challenge Module Mock Data (Phase 1) ────────────────────
// The Challenge is a private N-of-1 experiment: a single 28-day cycle on one
// of our two plans (Plan A = Breakfast + Dinner Solution Plus Meditation,
// Plan B = Advanced Solution Plus Meditation). The user picks a plan, checks in
// for 4 weeks, then finishes with a 4-dimension result checklist and a
// reflection.
//
// Each plan is a checklist of toggleable items grouped by section, mirroring
// the FULL content of the real Breakfast + Dinner / Advanced sub-modules. A day
// counts as "checked in" when at least one item is toggled (the 6-day rule
// uses this). The cycle-end record ("结果展示清单") is a separate 4-dimension
// self-rating, defined in RESULT_DIMENSIONS.

import {
  STAPLES,
  VEGETABLES,
  LEAFY_VEGETABLES,
  MILK_OPTIONS,
  EGG,
  SOUP_COMBINATIONS,
  ADVANCED_HABITS,
} from './eatingMock';

// ── Breakfast + Dinner base sections (shared by both plans) ──
// Full content of the Breakfast + Dinner sub-module: breakfast (staple + egg +
// leafy greens + milk/soy), lunch (protein), dinner (staple + cooking method +
// root vegetable), and drink (water only). "None" rules (spreads/sauces,
// seasoning) are toggles confirming they were avoided; required constants
// (egg, steam/boil, water) are toggles confirming they were done.

const BREAKFAST_SECTION = {
  title: 'Breakfast',
  groups: [
    {
      label: 'Staple — choose one',
      items: STAPLES.map((s) => ({
        id: `bd-bf-staple-${s.id}`,
        label: s.title,
      })),
    },
    { label: '', items: [{ id: 'bd-bf-egg', label: EGG.title }] },
    { label: '', items: [{ id: 'bd-bf-no-spreads', label: 'No spreads / sauces' }] },
    {
      label: 'Leafy greens — choose one',
      items: LEAFY_VEGETABLES.map((v) => ({
        id: `bd-bf-leafy-${v.id}`,
        label: v.title,
      })),
    },
    {
      label: 'Milk or soy milk — choose one',
      items: MILK_OPTIONS.map((m) => ({
        id: `bd-bf-milk-${m.id}`,
        label: m.title,
      })),
    },
  ],
};

const LUNCH_SECTION = {
  title: 'Lunch',
  groups: [
    { label: '', items: [{ id: 'bd-ln-protein', label: 'Meat or fish (protein)' }] },
  ],
};

const DINNER_SECTION = {
  title: 'Dinner',
  groups: [
    {
      label: 'Staple — choose one',
      items: STAPLES.map((s) => ({
        id: `bd-dn-staple-${s.id}`,
        label: s.title,
      })),
    },
    { label: '', items: [{ id: 'bd-dn-steam', label: 'Steam or boil' }] },
    { label: '', items: [{ id: 'bd-dn-no-seasoning', label: 'No seasoning' }] },
    {
      label: 'Root vegetables — choose one',
      items: VEGETABLES.map((v) => ({
        id: `bd-dn-veg-${v.id}`,
        label: v.title,
      })),
    },
  ],
};

const DRINK_SECTION = {
  title: 'Drink',
  groups: [{ label: '', items: [{ id: 'bd-dr-water', label: 'Water only' }] }],
};

const BD_SOLUTION_SECTIONS = [
  BREAKFAST_SECTION,
  LUNCH_SECTION,
  DINNER_SECTION,
  DRINK_SECTION,
];

// ── Advanced-only sections ──

const SOUP_NOTE =
  'Butternut Pumpkin (AU) = Butternut Squash (US) — same ingredient.';

const TAO_SOUP_SECTION = {
  title: 'Tao Soup',
  groups: [
    {
      label: '',
      items: [
        {
          id: 'adv-soup-practice',
          label: 'Tao Soup with dinner',
          info: [SOUP_NOTE],
        },
      ],
    },
    {
      label: 'Choose one combination',
      items: SOUP_COMBINATIONS.map((s) => ({
        id: `adv-soup-${s.id}`,
        label: s.title,
        info: [s.method],
      })),
    },
  ],
};

const DAILY_PRACTICE_SECTION = {
  title: 'Daily Practice',
  groups: ADVANCED_HABITS.map((h) => ({
    label: '',
    items: [
      {
        id: `adv-habit-${h.id}`,
        label: `${h.title} — ${h.subtitle}`,
        ...(h.times ? { info: h.times } : {}),
      },
    ],
  })),
};

const MEDITATION_SECTION = {
  title: 'Meditation',
  groups: [
    {
      label: '',
      items: [
        {
          id: 'meditation',
          label: 'Meditation',
          subtitle: 'Virtual Group Practice',
          to: '/meditate/group-practice',
        },
      ],
    },
  ],
};

// ── Our two Challenge plans ──

export const PLAN_A = {
  id: 'A',
  name: 'Plan A',
  planName: 'Breakfast + Dinner Solution Plus Meditation',
  goal: 'Goal: Lose 3 kg in 4 weeks',
  sections: [...BD_SOLUTION_SECTIONS, MEDITATION_SECTION],
};

export const PLAN_B = {
  id: 'B',
  name: 'Plan B',
  planName: 'Advanced Solution Plus Meditation',
  goal: 'Goal: Lose 5 kg in 4 weeks',
  sections: [
    ...BD_SOLUTION_SECTIONS,
    TAO_SOUP_SECTION,
    DAILY_PRACTICE_SECTION,
    MEDITATION_SECTION,
  ],
};

// ── Cycle-end record ("结果展示清单") — 4-dimension self-rating ──

export const RESULT_DIMENSIONS = [
  {
    id: 'outcome',
    title: 'Outcome',
    subtitle: 'Results — rate weight and blood glucose separately.',
    fields: [
      {
        id: 'outcomeWeight',
        label: 'Weight (Effective)',
        options: [
          { id: 'no', label: 'No' },
          { id: 'slightly', label: 'Slightly' },
          { id: 'moderately', label: 'Moderately' },
          { id: 'highly', label: 'Highly' },
        ],
      },
      {
        id: 'outcomeGlucose',
        label: 'Blood Glucose',
        options: [
          { id: 'no-change', label: 'No Change' },
          { id: 'slight', label: 'Slight Improvement' },
          { id: 'moderate', label: 'Moderate Improvement' },
          { id: 'significant', label: 'Significant Improvement' },
          { id: 'na', label: 'Not applicable' },
        ],
      },
    ],
  },
  {
    id: 'cost',
    title: 'Cost',
    subtitle: 'Affordability — relative spending level, not an amount.',
    options: [
      { id: 'very-low', label: 'Very Low' },
      { id: 'low', label: 'Low' },
      { id: 'moderate', label: 'Moderate' },
      { id: 'high', label: 'High' },
    ],
  },
  {
    id: 'complexity',
    title: 'Complexity',
    subtitle: 'Ease of Execution — how easy the daily routine was.',
    options: [
      { id: 'very-easy', label: 'Very Easy' },
      { id: 'easy', label: 'Easy' },
      { id: 'moderate', label: 'Moderate' },
      { id: 'difficult', label: 'Difficult' },
    ],
  },
  {
    id: 'sustainability',
    title: 'Sustainability',
    subtitle: 'Long-term Viability — how well you could keep going.',
    options: [
      { id: 'very-low', label: 'Very Low' },
      { id: 'low', label: 'Low' },
      { id: 'moderate', label: 'Moderate' },
      { id: 'high', label: 'High' },
    ],
  },
];

/** The plan checklist for a given plan choice. */
export function checklistFor(planChoice) {
  return planChoice === 'A' ? PLAN_A : PLAN_B;
}

/** Resolve a stored result value to its display label. */
export function resultLabel(dimensionId, value) {
  const dim = RESULT_DIMENSIONS.find((d) => d.id === dimensionId);
  if (!dim) return value;
  if (dim.fields) {
    for (const field of dim.fields) {
      const opt = field.options.find((o) => o.id === value);
      if (opt) return `${field.label}: ${opt.label}`;
    }
  }
  const opt = (dim.options || []).find((o) => o.id === value);
  return opt ? opt.label : value;
}
