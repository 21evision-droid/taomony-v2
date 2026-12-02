// ── Eating Module Mock Data (Phase 1: Dinner sub-module) ────
// 28-day cycle = 4 natural weeks (Mon–Sun). Dinner ships first;
// Breakfast is a later sub-module (docs/EATING_MODULE_SPEC.md).
//
// Dinner rules (design):
//   - One staple per day (Bread, or Oatmeal / Other Whole Grains), chosen
//     by the user
//   - One vegetable per day, chosen by the user from the platform list
//   - Zero seasoning
//   - Weekly check-in (≥6 of 7 days); a missed week restarts anchored to
//     the following Monday
//
// Video content and Harvest options are supplied later by the content team
// (design §13). The vegetable category list will grow beyond this initial
// set.

export const STAPLES = [
  { id: 'bread', title: 'Whole Grain Bread / Wholegrain Bread', emoji: '🍞' },
  { id: 'oatmeal', title: 'Oatmeal / Other Whole Grains', emoji: '🌾' },
];

export const VEGETABLES = [
  { id: 'broccoli', title: 'Broccoli', emoji: '🥦' },
  { id: 'carrot', title: 'Carrot', emoji: '🥕' },
  { id: 'potato', title: 'Potato', emoji: '🥔' },
  { id: 'onion', title: 'Onion', emoji: '🧅' },
];

// Breakfast + Dinner: leafy greens (choose one, no rotation required) and
// the daily milk/soy milk pair (must alternate from the previous day).
export const LEAFY_VEGETABLES = [
  { id: 'lettuce', title: 'Lettuce', emoji: '🥬' },
  { id: 'spinach', title: 'Spinach', emoji: '🥬' },
  { id: 'kale', title: 'Kale', emoji: '🥬' },
  { id: 'arugula', title: 'Arugula', emoji: '🥬' },
  { id: 'bok-choy', title: 'Bok choy', emoji: '🥬' },
  { id: 'swiss-chard', title: 'Swiss chard', emoji: '🥬' },
  { id: 'collard-greens', title: 'Collard greens', emoji: '🥬' },
];

// Leafy greens default to lettuce (the most common Western green) — shown
// pre-selected so the daily requirement is satisfied unless changed.
export const DEFAULT_LEAFY_VEGETABLE = 'lettuce';

export const MILK_OPTIONS = [
  { id: 'milk', title: 'Milk', emoji: '🥛' },
  { id: 'soy-milk', title: 'Soy milk', emoji: '🫘' },
];

export const EGG = { id: 'egg', title: 'Egg', emoji: '🥚' };

// Advanced: Tao Soup combinations. Choose one per day (always replaces); the
// same combination may not be used in two consecutive natural weeks (Mon–Sun).
// `method` holds the full recipe, shown when the "?" helper is tapped.
export const SOUP_COMBINATIONS = [
  {
    id: 'butternut-red-lentil',
    title: 'Butternut Pumpkin / Squash & Red Lentil Soup',
    emoji: '🍲',
    method: `Serves: 4 | Prep: 15 mins | Cook: 30 mins
Style: Smooth & creamy, no cream needed

Ingredients
- 1 tbsp olive oil
- 1 onion, diced
- 2 cloves garlic, minced
- 1 tbsp fresh ginger, grated
- 1 medium butternut pumpkin / squash, about 1 kg / 2.2 lb, peeled and cubed
- 1 cup / 200 g red lentils, rinsed
- 1 tsp ground turmeric
- 1 tsp ground cumin
- 4 cups / 1 L vegetable stock
- 1/2 cup / 120 ml coconut milk (optional)
- 1 tbsp lemon juice
- Sea salt and black pepper, to taste
- Fresh coriander / cilantro, to serve

Method
1. Heat the olive oil in a large pot over medium heat. Add the onion and cook for 5 minutes until soft.
2. Add the garlic, ginger, turmeric and cumin. Cook for 30 seconds until fragrant.
3. Add the butternut pumpkin / squash, red lentils and vegetable stock. Bring to the boil.
4. Reduce the heat and simmer for 20-25 minutes, until the pumpkin is very soft and the lentils have broken down.
5. Blend until smooth with a stick blender.
6. Stir in the coconut milk and lemon juice. Season with salt and pepper.
7. Serve warm, topped with fresh coriander / cilantro.`,
  },
  {
    id: 'tuscan-butternut-cannellini',
    title: 'Tuscan Butternut Pumpkin / Squash & Cannellini Bean Soup',
    emoji: '🍲',
    method: `Serves: 4 | Prep: 15 mins | Cook: 35 mins
Style: Rustic, creamy and chunky

Ingredients
- 2 tbsp olive oil, plus extra to serve
- 1 onion, diced
- 1 carrot, diced
- 1 stalk celery, diced
- 3 cloves garlic, minced
- 1 tsp fresh rosemary, finely chopped
- 6 fresh sage leaves, chopped, or 1 tsp dried sage
- 1 medium butternut pumpkin / squash, about 900 g / 2 lb, peeled and cubed
- 2 x 400 g / 14 oz cans cannellini beans, drained and rinsed
- 4 cups / 1 L vegetable stock
- 2 cups kale, stems removed and leaves chopped
- 1 tbsp lemon juice
- Sea salt and black pepper, to taste
- Grated Parmesan, to serve (optional)

Method
1. Heat the olive oil in a large pot over medium heat. Add the onion, carrot and celery, and cook for 6-7 minutes until soft.
2. Add the garlic, rosemary and sage. Cook for 30 seconds until fragrant.
3. Add the butternut pumpkin / squash, cannellini beans and vegetable stock. Bring to the boil.
4. Reduce the heat and simmer for 20-25 minutes, until the pumpkin is tender.
5. Blend about one-third of the soup, or mash part of it with a potato masher, to make it creamy while keeping it chunky.
6. Stir in the kale and cook for 3-4 minutes until wilted.
7. Stir in the lemon juice, season with salt and pepper, and serve with a drizzle of olive oil and Parmesan if desired.`,
  },
  {
    id: 'moroccan-butternut-chickpea',
    title: 'Moroccan Butternut Pumpkin / Squash & Chickpea Soup',
    emoji: '🍲',
    method: `Serves: 4 | Prep: 15 mins | Cook: 35 mins
Style: Chunky, warmly spiced

Ingredients
- 2 tbsp olive oil
- 1 onion, diced
- 3 cloves garlic, minced
- 1 tbsp fresh ginger, grated
- 1 tsp ground cumin
- 1 tsp smoked paprika
- 1/2 tsp ground cinnamon
- 1/2 tsp ground turmeric
- Pinch of cayenne pepper (optional)
- 1 medium butternut pumpkin / squash, about 900 g / 2 lb, peeled and cubed
- 1 x 400 g / 14 oz can chopped tomatoes
- 2 x 400 g / 14 oz cans chickpeas, drained and rinsed
- 4 cups / 1 L vegetable stock
- 2 cups baby spinach
- 1 tbsp lemon juice
- Sea salt and black pepper, to taste
- Fresh coriander / cilantro and plain yoghurt, to serve (optional)

Method
1. Heat the olive oil in a large pot over medium heat. Add the onion and cook for 5 minutes until soft.
2. Add the garlic, ginger and all the spices. Cook for 30 seconds until fragrant.
3. Add the butternut pumpkin / squash, tomatoes and vegetable stock. Bring to the boil.
4. Reduce the heat and simmer for 18-20 minutes, until the pumpkin is almost tender.
5. Add the chickpeas and simmer for a further 10 minutes. Do not blend — this soup is meant to be chunky.
6. Stir in the spinach and lemon juice, and cook for 1-2 minutes until the spinach has wilted.
7. Season with salt and pepper. Serve with coriander / cilantro and a spoonful of yoghurt if desired.`,
  },
  {
    id: 'chunky-butternut-kidney',
    title: 'Chunky Butternut Pumpkin / Squash & Red Kidney Bean Soup',
    emoji: '🍲',
    method: `Serves: 4-6 | Prep: 20 mins | Cook: 40 mins
Style: Chunky Italian vegetable soup, a meal in a bowl

Ingredients
- 2 tbsp olive oil
- 1 onion, diced
- 1 carrot, diced
- 1 stalk celery, diced
- 3 cloves garlic, minced
- 1 medium butternut pumpkin / squash, about 800 g / 1.8 lb, peeled and cut into 2 cm / 3/4 inch cubes
- 1 zucchini / courgette, diced
- 1 tbsp tomato paste
- 1 x 400 g / 14 oz can chopped tomatoes
- 1 tsp dried oregano
- 1 bay leaf
- 5 cups / 1.25 L vegetable stock
- 1 x 400 g / 14 oz can red kidney beans, drained and rinsed
- 1 cup green beans, cut into short pieces
- 1/2 cup / 80 g small pasta, such as ditalini or macaroni
- 2 cups kale, stems removed and leaves chopped
- Sea salt and black pepper, to taste
- Fresh basil and grated Parmesan, to serve (optional)

Method
1. Heat the olive oil in a large pot over medium heat. Add the onion, carrot and celery, and cook for 6-7 minutes until soft.
2. Add the garlic and tomato paste. Cook for 1 minute.
3. Add the butternut pumpkin / squash, zucchini, chopped tomatoes, oregano, bay leaf and vegetable stock. Bring to the boil.
4. Reduce the heat and simmer for 15 minutes.
5. Add the red kidney beans, green beans and pasta. Simmer for 10 minutes, until the pasta and vegetables are tender.
6. Stir in the kale and cook for 3 minutes until wilted. Remove the bay leaf.
7. Season with salt and pepper. Serve topped with fresh basil and Parmesan if desired.`,
  },
];

// Advanced: daily required practices (fixed checked boxes, no rotation).
export const ADVANCED_HABITS = [
  { id: 'moderation', title: 'Moderation', emoji: '🍽️', subtitle: 'Eat 70% of your usual dinner portion.' },
  { id: 'awareness', title: 'Awareness', emoji: '🦷', subtitle: 'Chew each bite for at least 10 seconds.' },
  {
    id: 'rhythm',
    title: 'Rhythm',
    emoji: '🕐',
    subtitle: 'Keep consistent meal times.',
    times: [
      'Breakfast: 7:00–8:00 AM',
      'Lunch: 12:00–1:00 PM',
      'Dinner: 6:00–7:00 PM',
    ],
  },
];

export const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const WEEKS_PER_CYCLE = 4;
export const MIN_CHECKINS = 6;

export function getVegetableById(id) {
  return VEGETABLES.find((v) => v.id === id);
}

// ── Harvest options (platform-curated, one Harvest per completed cycle) ──

export const HARVEST_BODY_OPTIONS = [
  { id: 'weight', text: 'My weight feels more stable' },
  { id: 'blood-sugar', text: 'My blood sugar feels steadier' },
  { id: 'energy', text: 'My energy is more even through the day' },
  { id: 'digestion', text: 'My digestion feels lighter' },
  { id: 'sleep', text: 'I fall asleep more easily' },
];

export const HARVEST_BEHAVIOR_OPTIONS = [
  { id: 'fullness', text: 'I naturally stop around 70% full' },
  { id: 'craving', text: 'I have fewer cravings and snack less' },
  { id: 'awareness', text: 'I notice my eating habits more clearly' },
  { id: 'calm', text: 'Eating feels calmer and less rushed' },
];

// ── Tao-inspired Eating Principles (module-level, shown on Eating home) ──

export const EATING_PRINCIPLES = [
  {
    title: 'Simplicity',
    text: 'Eat simply. Choose less, cook simply, and avoid unnecessary seasoning.',
  },
  {
    title: 'Moderation',
    text: 'Avoid extremes. Seek a healthy balance instead of quick results.',
  },
  {
    title: 'Balance',
    text: "Balance your foods, your meals, and your body's needs.",
  },
  {
    title: 'Rhythm',
    text: 'Build a steady eating rhythm that becomes part of everyday life.',
  },
  {
    title: 'Adaptation',
    text: 'Adapt your food to your body, your environment, and the seasons.',
  },
  {
    title: 'Sustainability',
    text: 'Choose a way of eating you can continue for the long term.',
  },
];
