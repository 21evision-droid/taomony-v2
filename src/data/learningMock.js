// ── Learning Module Mock Data ─────────────────────────────────
// Phase 1: 6 Dimensions, 8 Scenario Tags, 1 Journey per Scenario
// Structure follows LEARNING_MODULE_SPEC.md Appendix A.
// Designed to be directly convertible to Supabase tables.
//
// Content Versioning (§LEARNING_CONTENT_ARCHITECTURE.md §9):
//   Each entity carries a `version` field. TAO_JOURNEYS additionally
//   carries `contentVersions` for sub-component (perspective, journey)
//   version tracking. When content is updated, increment the relevant
//   version — never overwrite a published version that users may have
//   archived.

// ═══════════════════════════════════════════════════════════
// Wheel palette — shared pastel colors for the Life Dimension and
// Specific Challenge wheels (data-driven, cyclic).
// ═══════════════════════════════════════════════════════════

export const WHEEL_PALETTE = [
  '#b9cfe0', // Mind & Emotions — blue
  '#e7c6c1', // Relationships — pink
  '#c3d1b3', // Career & Purpose — green
  '#e1d1a9', // Money & Consumption — amber
  '#cec0dd', // Modern Life — purple
  '#e9d1af', // Self & Growth — tan
];

// ═══════════════════════════════════════════════════════════
// Layer 1: Life Dimensions (6 total)
// ═══════════════════════════════════════════════════════════

export const LIFE_DIMENSIONS = [
  {
    id: 'mind-emotions',
    slug: 'mind-emotions',
    titleEn: 'Mind & Emotions',
    subtitleEn: 'Anxiety, stress, fear, and inner conflicts',
    icon: 'Brain',
    sortOrder: 1,
    version: 1,
  },
  {
    id: 'relationships',
    slug: 'relationships',
    titleEn: 'Relationships',
    subtitleEn: 'Connection, attachment, family, and letting go',
    icon: 'Heart',
    sortOrder: 2,
    version: 1,
  },
  {
    id: 'career-purpose',
    slug: 'career-purpose',
    titleEn: 'Career & Purpose',
    subtitleEn: 'Direction, ambition, burnout, and meaning',
    icon: 'Compass',
    sortOrder: 3,
    version: 1,
  },
  {
    id: 'money-consumption',
    slug: 'money-consumption',
    titleEn: 'Money & Consumption',
    subtitleEn: 'Desire, security, and relationship with possessions',
    icon: 'Gem',
    sortOrder: 4,
    version: 1,
  },
  {
    id: 'modern-life',
    slug: 'modern-life',
    titleEn: 'Modern Life',
    subtitleEn: 'Distraction, loneliness, stimulation, and meaning',
    icon: 'Zap',
    sortOrder: 5,
    version: 1,
  },
  {
    id: 'self-growth',
    slug: 'self-growth',
    titleEn: 'Self & Growth',
    subtitleEn: 'Identity, acceptance, confidence, and transformation',
    icon: 'Sprout',
    sortOrder: 6,
    version: 1,
  },
];

// ═══════════════════════════════════════════════════════════
// Layer 2: Scenario Tags (8 representative scenarios)
// ═══════════════════════════════════════════════════════════

export const SCENARIO_TAGS = [
  {
    id: 'anxiety',
    slug: 'anxiety',
    titleEn: 'Anxiety',
    descriptionEn:
      'You may find yourself worrying about what has not happened yet. A possibility appears, and your mind begins preparing for every version of what could go wrong. The more you try to anticipate the future, the harder it becomes to feel at ease with the present.',
    dimensionIds: ['mind-emotions'],
    status: 'published',
    version: 3,
  },
  {
    id: 'overthinking',
    slug: 'overthinking',
    titleEn: 'Overthinking',
    descriptionEn:
      'You may find yourself returning to the same thought again and again — replaying a conversation, reconsidering a decision, imagining what might happen next. The more you think, the more difficult it becomes to tell whether you are moving toward clarity or simply circling the same question.',
    dimensionIds: ['mind-emotions', 'modern-life'],
    status: 'published',
    version: 3,
  },
  {
    id: 'attachment',
    slug: 'attachment',
    titleEn: 'Attachment',
    descriptionEn:
      'Sometimes a person, relationship, or part of your life can become so important that the thought of losing it feels like losing part of yourself. You may find yourself holding tightly to what you love, not because you want to control it, but because you are afraid of what might remain if it disappears.',
    dimensionIds: ['relationships', 'mind-emotions'],
    status: 'published',
    version: 3,
  },
  {
    id: 'feeling-behind',
    slug: 'feeling-behind',
    titleEn: 'Feeling Behind',
    descriptionEn:
      'I feel like everyone around me is moving forward faster than I am. Their careers, relationships, and accomplishments seem ahead of mine, and I wonder if I am falling behind.',
    dimensionIds: ['career-purpose', 'mind-emotions', 'self-growth'],
    status: 'published',
    version: 3,
  },
  {
    id: 'burnout',
    slug: 'burnout',
    titleEn: 'Burnout',
    descriptionEn:
      'You may feel exhausted in a way that rest does not immediately explain. Things that once gave you energy can begin to feel distant, while even ordinary demands seem to require more effort than they used to.',
    dimensionIds: ['career-purpose', 'mind-emotions'],
    status: 'published',
    version: 3,
  },
  {
    id: 'financial-anxiety',
    slug: 'financial-anxiety',
    titleEn: 'Financial Anxiety',
    descriptionEn:
      'Money can occupy the mind even when nothing specific is happening. You may have enough for today and still wonder whether it will be enough tomorrow, or find yourself measuring your life against what other people seem to have.',
    dimensionIds: ['money-consumption', 'mind-emotions'],
    status: 'published',
    version: 3,
  },
  {
    id: 'digital-distraction',
    slug: 'digital-distraction',
    titleEn: 'Digital Distraction',
    descriptionEn:
      'You may find yourself reaching for your phone before you have even decided to. A few moments become an hour, and the constant movement between screens can leave you feeling scattered and distant from what is actually in front of you. What once felt like a way to stay connected can sometimes make it difficult to remain present.',
    dimensionIds: ['modern-life', 'self-growth'],
    status: 'published',
    version: 3,
  },
  {
    id: 'self-acceptance',
    slug: 'self-acceptance',
    titleEn: 'Self-Acceptance',
    descriptionEn:
      'You may be harder on yourself than you are on anyone else. Your flaws can become more visible than your strengths, and the parts of yourself you wish were different can begin to define how you see the whole of who you are. You may long for a way of being with yourself that does not depend on becoming someone else first.',
    dimensionIds: ['self-growth', 'mind-emotions', 'relationships'],
    status: 'published',
    version: 3,
  },
];

// ═══════════════════════════════════════════════════════════
// Specific Challenge taxonomy (confirmed hierarchy)
// ═══════════════════════════════════════════════════════════
// The full challenge taxonomy for each Life Dimension. Each entry maps a
// Specific Challenge to its dimension and, where already implemented, to the
// existing Scenario content (`scenarioId`). `null` marks a confirmed challenge
// whose content has not yet been created — it appears as a non-navigable
// placeholder in the UI.
export const SPECIFIC_CHALLENGES = [
  // ── Mind & Emotions ──────────────────────────────────────
  { dimensionSlug: 'mind-emotions', slug: 'anxiety', label: 'Anxiety', scenarioId: 'anxiety', exploration: { journeyId: 'anxiety', order: 1 } },
  { dimensionSlug: 'mind-emotions', slug: 'stress', label: 'Stress', exploration: { journeyId: 'stress', order: 1 } },
  { dimensionSlug: 'mind-emotions', slug: 'inner-conflict', label: 'Inner conflict', exploration: { journeyId: 'inner-conflict', order: 1 } },
  { dimensionSlug: 'mind-emotions', slug: 'anger', label: 'Anger', exploration: { journeyId: 'anger', order: 1 } },
  { dimensionSlug: 'mind-emotions', slug: 'grief', label: 'Grief', exploration: { journeyId: 'grief', order: 1 } },

  // ── Relationships ────────────────────────────────────────
  { dimensionSlug: 'relationships', slug: 'marriage', label: 'Marriage', exploration: { journeyId: 'marriage', order: 1 } },
  { dimensionSlug: 'relationships', slug: 'conflict', label: 'Conflict', exploration: { journeyId: 'conflict', order: 1 } },
  { dimensionSlug: 'relationships', slug: 'letting-go', label: 'Letting go', exploration: { journeyId: 'letting-go', order: 1 } },
  { dimensionSlug: 'relationships', slug: 'loneliness', label: 'Loneliness', exploration: { journeyId: 'loneliness', order: 1 } },
  { dimensionSlug: 'relationships', slug: 'boundaries', label: 'Boundaries', exploration: { journeyId: 'boundaries', order: 1 } },

  // ── Career & Purpose ─────────────────────────────────────
  { dimensionSlug: 'career-purpose', slug: 'burnout', label: 'Burnout', exploration: { journeyId: 'burnout', order: 1 } },
  { dimensionSlug: 'career-purpose', slug: 'finding-direction', label: 'Finding direction', exploration: { journeyId: 'finding-direction', order: 1 } },
  { dimensionSlug: 'career-purpose', slug: 'success-pressure', label: 'Success pressure', exploration: { journeyId: 'success-pressure', order: 1 } },
  { dimensionSlug: 'career-purpose', slug: 'meaning', label: 'Meaning', exploration: { journeyId: 'meaning', order: 1 } },
  { dimensionSlug: 'career-purpose', slug: 'ambition', label: 'Ambition', exploration: { journeyId: 'ambition', order: 1 } },

  // ── Money & Consumption ──────────────────────────────────
  { dimensionSlug: 'money-consumption', slug: 'financial-anxiety', label: 'Financial anxiety', exploration: { journeyId: 'financial-anxiety', order: 1 } },
  { dimensionSlug: 'money-consumption', slug: 'desire', label: 'Desire', exploration: { journeyId: 'desire', order: 1 } },
  { dimensionSlug: 'money-consumption', slug: 'lifestyle-pressure', label: 'Lifestyle pressure', exploration: { journeyId: 'lifestyle-pressure', order: 1 } },
  { dimensionSlug: 'money-consumption', slug: 'debt', label: 'Debt', exploration: { journeyId: 'debt', order: 1 } },
  { dimensionSlug: 'money-consumption', slug: 'giving', label: 'Giving', exploration: { journeyId: 'giving', order: 1 } },

  // ── Modern Life ──────────────────────────────────────────
  { dimensionSlug: 'modern-life', slug: 'digital-distraction', label: 'Digital distraction', exploration: { journeyId: 'digital-distraction', order: 1 } },
  { dimensionSlug: 'modern-life', slug: 'rushing', label: 'Rushing', exploration: { journeyId: 'rushing', order: 1 } },
  { dimensionSlug: 'modern-life', slug: 'comparison', label: 'Comparison', exploration: { journeyId: 'comparison', order: 1 } },
  { dimensionSlug: 'modern-life', slug: 'emptiness', label: 'Emptiness', exploration: { journeyId: 'emptiness', order: 1 } },
  { dimensionSlug: 'modern-life', slug: 'stillness', label: 'Stillness', exploration: { journeyId: 'stillness', order: 1 } },

  // ── Self & Growth ────────────────────────────────────────
  { dimensionSlug: 'self-growth', slug: 'self-acceptance', label: 'Self-acceptance', scenarioId: 'self-acceptance', exploration: { journeyId: 'self-acceptance', order: 1 } },
  { dimensionSlug: 'self-growth', slug: 'perfectionism', label: 'Perfectionism', exploration: { journeyId: 'perfectionism', order: 1 } },
  { dimensionSlug: 'self-growth', slug: 'identity', label: 'Identity', exploration: { journeyId: 'identity', order: 1 } },
  { dimensionSlug: 'self-growth', slug: 'personal-transformation', label: 'Personal transformation', exploration: { journeyId: 'personal-transformation', order: 1 } },
  { dimensionSlug: 'self-growth', slug: 'growing-with-the-tao', label: 'Growing with the Tao', exploration: { journeyId: 'growing-with-the-tao', order: 1 } },
];

// ═══════════════════════════════════════════════════════════
// Layer 3: Tao Journeys (1 primary per Scenario in Phase 1)
// ═══════════════════════════════════════════════════════════
//
// Harvest — per-journey "what the user gained" — is an optional field on
// `content` and is curated later by the content team (see TAOMONY_V3_PLAN
// §3.8). No Harvest content is authored here yet. Expected shape:
//   content.harvest = {
//     prompt:  string,                             // short prompt
//     options: [{ id: string, text: string }],     // preset phrases
//   }

export const TAO_JOURNEYS = [
  // ── Anxiety ─────────────────────────────────────────────
  {
    id: 'flow-with-uncertainty',
    scenarioId: 'anxiety',
    slug: 'flow-with-uncertainty',
    titleEn: 'Moving with Uncertainty',
    durationDays: 7,
    perspective: {
      currentPerception:
        'You may not be anxious because the future is necessarily dangerous. You may be anxious because you are trying to make the future certain before it arrives. Each unanswered possibility can begin to feel like something that must be resolved now.',
      perspectiveShift:
        'Water does not need to know the shape of every stone before it begins to flow. It moves around what appears before it, follows the shape of the land, and continues without needing to control the entire path. Perhaps movement does not always require certainty.',
      innerTransformation:
        'The question may not be, "How can I control everything that is coming?" Perhaps it is, "How can I remain present with what arrives?" What might become possible when the unknown no longer has to be solved before you can move?',
    },
    content: {
      introduction:
        'A 7-day exploration of your relationship with uncertainty.\n\nThere is no need to eliminate uncertainty or arrive at a particular answer. Instead, notice what happens when you allow the present to be enough for the next step.',
      practices: [
        {
          order: 1,
          title: 'Observe the Need for Certainty',
          invitation:
            'Notice a moment when you find yourself trying to predict what will happen next. You do not need to change the thought or judge it. Simply notice what you were hoping certainty would give you.',
          purpose: 'To make the desire for certainty visible rather than automatic.',
          durationHint: 'Day 1-2',
        },
        {
          order: 2,
          title: 'Make Space for the Unknown',
          invitation:
            'When you notice yourself searching for an answer that cannot yet be known, pause for a moment. Let the question remain unanswered. Notice what happens when you do not immediately fill the uncertainty with another prediction.',
          purpose: 'To experience uncertainty as something that can be present without immediately demanding resolution.',
          durationHint: 'Day 3-4',
        },
        {
          order: 3,
          title: 'Notice What Is Already Here',
          invitation:
            'Bring your attention to what is actually happening now rather than what might happen later. Notice one thing you can see, hear, feel, or respond to in the present moment.',
          purpose: 'To shift attention from imagined possibilities toward the reality that is already here.',
          durationHint: 'Day 5-6',
        },
        {
          order: 4,
          title: 'Move Without Complete Answers',
          invitation:
            'Notice one small step that feels meaningful without requiring you to know where the entire path will lead. Take the step, then notice what becomes clearer only after you begin moving.',
          purpose: 'To explore whether movement can emerge without complete certainty.',
          durationHint: 'Day 7',
        },
      ],
      closingReflection: [
        'What did I notice about my relationship with uncertainty?',
        'What changed when I stopped trying to predict every possibility?',
        'How might I move forward while allowing some things to remain unknown?',
      ],
    },
    isPrimary: true,
    sortOrder: 1,
    version: 3,
    intention:
      'This Journey invites the user to explore their relationship with uncertainty and notice what happens when the need to predict or control the future becomes less dominant.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Overthinking ─────────────────────────────────────────
  {
    id: 'quiet-the-mind',
    scenarioId: 'overthinking',
    slug: 'quiet-the-mind',
    titleEn: 'Quiet the Mind',
    durationDays: 7,
    perspective: {
      currentPerception:
        'You may not be struggling because you think too deeply. You may be struggling because thinking has become a way of trying to make uncertainty disappear. A question that once needed attention can slowly become a loop, with each new thought asking for another thought before you can let the first one rest.',
      perspectiveShift:
        'The Tao offers another possibility: clarity does not always come from adding more. Sometimes it appears when something is allowed to settle. Like water becoming clear when it is no longer stirred, the mind may reveal something different when it is not continually asked to solve itself.',
      innerTransformation:
        'The question may not be, "How can I find the perfect answer?" It may be, "What happens when I allow this question to remain unanswered for a while?"',
    },
    content: {
      introduction:
        'A 7-day exploration of finding a quieter relationship with your thoughts.\n\nThere is no need to stop thinking or force the mind to become still. Instead, notice what happens when you create a little space between a thought and the impulse to follow it.',
      practices: [
        {
          order: 1,
          title: 'Notice the Spiral',
          invitation:
            'When you notice the same thought returning, pause for a moment.\n\nRather than trying to solve it, simply notice that the thought has returned. What seems to bring it back? What feeling is present when it appears?',
          purpose: 'To make repetitive thinking visible without immediately trying to change it.',
          durationHint: 'Day 1-2',
        },
        {
          order: 2,
          title: 'Watch the Question',
          invitation:
            'When a recurring question appears, notice what happens after it.\n\nDoes another question immediately follow? Does the mind imagine another possibility, another outcome, another thing that could have been said?\n\nStay with the sequence for a while and simply observe where the thought leads.',
          purpose: 'To notice how one thought can create another without necessarily bringing greater clarity.',
          durationHint: 'Day 3-4',
        },
        {
          order: 3,
          title: 'Leave One Thought Unanswered',
          invitation:
            'Notice one question that you have been trying repeatedly to resolve.\n\nFor a little while, allow the question to remain open. You do not need to find an answer or convince yourself that everything will be fine. Simply notice what it feels like when the question does not require an immediate response.',
          purpose: 'To experience the possibility that uncertainty can exist without continuous mental effort.',
          durationHint: 'Day 5-6',
        },
        {
          order: 4,
          title: 'Let It Settle',
          invitation:
            'Return to a thought that has occupied your attention during this Journey.\n\nInstead of adding another analysis, spend a quiet moment noticing what remains when the mental activity becomes less urgent.\n\nWhat, if anything, feels clearer when you stop stirring the water?',
          purpose: 'To explore whether clarity can sometimes emerge through allowing rather than pursuing.',
          durationHint: 'Day 7',
        },
      ],
      closingReflection: [
        'What did I discover about the difference between thinking and overthinking?',
        'What changed when I allowed a question to remain unanswered?',
        'What might I allow to settle rather than continue trying to solve?',
      ],
    },
    isPrimary: true,
    sortOrder: 2,
    version: 3,
    intention:
      'This Journey invites the user to explore the difference between thoughtful attention and repetitive mental effort, and to notice what becomes possible when not every thought is followed.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Attachment ───────────────────────────────────────────
  {
    id: 'the-art-of-letting-go',
    scenarioId: 'attachment',
    slug: 'the-art-of-letting-go',
    titleEn: 'Holding Without Holding On',
    durationDays: 7,
    perspective: {
      currentPerception:
        'You may not be suffering because you care too deeply. You may be suffering because something you value has become tied to your sense of being whole. When the possibility of losing it appears, the fear can feel larger than the loss itself.',
      perspectiveShift:
        'A tree grows from the earth without possessing the ground beneath its roots. It receives water, light, and wind, yet it remains itself. A relationship can nourish a life without becoming the thing that gives that life its entire sense of existence.',
      innerTransformation:
        'Perhaps the question is not, "How can I let go of what I love?" It may be, "Can something remain meaningful without needing to become something I must hold?" What might remain when connection no longer depends on possession?',
    },
    content: {
      introduction:
        'A 7-day exploration of attachment, connection, and the fear of losing what matters to you.\n\nThere is nothing to force yourself to release. Instead, notice the difference between being connected to something and needing to possess it.',
      practices: [
        {
          order: 1,
          title: 'Observe the Fear of Losing',
          invitation:
            'Notice a moment when the possibility of losing someone or something important creates tension in you. Stay with the experience for a moment. What are you afraid would disappear with it?',
          purpose: 'To notice what lies beneath the impulse to hold on.',
          durationHint: 'Day 1-2',
        },
        {
          order: 2,
          title: 'Return to Yourself',
          invitation:
            'Bring your attention back to your own life outside the relationship, person, or thing you fear losing. Notice what is still present in you: your interests, experiences, values, memories, or simple routines.',
          purpose: 'To experience the parts of yourself that remain present beyond what you are afraid of losing.',
          durationHint: 'Day 3-4',
        },
        {
          order: 3,
          title: 'Experience Connection Without Control',
          invitation:
            'Notice one relationship that matters to you. For a moment, allow the relationship to be what it is without trying to predict, secure, or control its future. Notice what the connection feels like when you are simply present with it.',
          purpose: 'To explore whether closeness can exist without constant reassurance or control.',
          durationHint: 'Day 5-6',
        },
        {
          order: 4,
          title: 'Let Connection Become Part of You',
          invitation:
            'Think of something or someone who has meaningfully shaped your life. Notice what has become part of you through that connection — not something you need to possess, but something you can carry forward in your own way.',
          purpose: 'To explore how connection can remain meaningful even when it cannot be permanently held.',
          durationHint: 'Day 7',
        },
      ],
      closingReflection: [
        'What did I discover about my need to hold on?',
        'What changes when I allow a relationship to exist without trying to control it?',
        'What remains within me when I release the need to possess?',
      ],
      harvest: {
        prompt: 'What did you harvest from this journey?',
        options: [
          { id: 'acceptance-uncontrollable', text: 'More acceptance of what I cannot control' },
          { id: 'comfort-uncertainty', text: 'Greater comfort with uncertainty' },
          { id: 'seeing-letting-go', text: 'A different way of seeing letting go' },
          { id: 'quieter-mind', text: 'A quieter mind' },
          { id: 'trust-natural-course', text: 'A greater trust in the natural course of things' },
        ],
      },
    },
    isPrimary: true,
    sortOrder: 3,
    version: 3,
    intention:
      'This Journey invites the user to explore the difference between connection and possession, and to notice what remains when the need to hold onto something becomes less dominant.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Feeling Behind ───────────────────────────────────────
  {
    id: 'returning-to-your-own-path',
    scenarioId: 'feeling-behind',
    slug: 'returning-to-your-own-path',
    titleEn: 'Returning to Your Own Path',
    durationDays: 7,
    perspective: {
      currentPerception:
        'You may not feel unsettled because your life lacks progress. You may feel this way because you are measuring your life through another person\'s timeline. The feeling of being behind often appears when someone else\'s path becomes the standard by which you judge your own.',
      perspectiveShift:
        'Nature does not grow according to a single timeline. A pine tree and a bamboo plant do not compete to become the same kind of tree; each follows its own nature, its own rhythm, and its own way of reaching the sky. Perhaps human lives are the same — different paths do not mean different values.',
      innerTransformation:
        'The question may not be: "Am I ahead or behind?" The question may be: "Am I moving in harmony with my own nature?" When comparison becomes quieter, you may begin to notice a different measure of progress — one that comes from within rather than from the paths of others.',
    },
    content: {
      introduction:
        'A 7-day exploration of releasing comparison and returning to your own natural rhythm.\n\nThere is no single way to move through these explorations. Take each moment as an opportunity to notice, observe, and discover what feels meaningful to you.',
      practices: [
        {
          order: 1,
          title: 'Observe Comparison',
          invitation:
            'When comparison appears, simply notice it.\n\nWhat triggered this feeling? What story did your mind create in that moment?\n\nThere is no need to change the thought. Begin by seeing the pattern clearly.',
          purpose: 'To transform comparison from an automatic reaction into something you can observe with awareness.',
          durationHint: 'Day 1-2',
        },
        {
          order: 2,
          title: 'Create Distance',
          invitation:
            'Choose one source of comparison that frequently affects your attention.\n\nCreate some distance from it for a while, then notice what changes when that voice becomes quieter.',
          purpose: 'To experience the space that appears when comparison no longer occupies all of your attention.',
          durationHint: 'Day 3-4',
        },
        {
          order: 3,
          title: 'Return to Enough',
          invitation:
            'Notice three things in your life that are already complete in their own way.\n\nNot as reasons to convince yourself that everything is perfect, but as moments of recognition — these things are already here.',
          purpose: 'To shift attention from what seems missing toward what is already present.',
          durationHint: 'Day 5-6',
        },
        {
          order: 4,
          title: 'Live Your Own Path',
          invitation:
            'Choose one small action that comes from your own values rather than external comparison.\n\nAfterward, notice how it feels to move because something matters to you, not because you are trying to catch up.',
          purpose: 'To explore the difference between following your own rhythm and chasing someone else\'s timeline.',
          durationHint: 'Day 7',
        },
      ],
      closingReflection: [
        'What did I discover about my own definition of progress?',
        'What changed when I stopped measuring my path against others?',
        'What does my own natural path look like from here?',
      ],
    },
    isPrimary: true,
    sortOrder: 4,
    version: 3,
    intention:
      'This journey invites the user to explore their relationship with comparison and discover their own understanding of enough, progress, and personal rhythm through the perspective of Tao.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Burnout ──────────────────────────────────────────────
  {
    id: 'restore-your-spirit',
    scenarioId: 'burnout',
    slug: 'restore-your-spirit',
    titleEn: 'Returning to Your Natural Rhythm',
    durationDays: 14,
    perspective: {
      currentPerception:
        'You may not be struggling because you are incapable of doing more. You may be noticing what happens when the rhythm of your life has become difficult to sustain. When effort continues without enough space to recover, even things that once felt meaningful can begin to feel heavy.',
      perspectiveShift:
        'The Tao often turns our attention toward rhythm, balance, and the natural limits of things. A bow cannot remain stretched indefinitely, and a fire that burns without pause eventually consumes its own fuel. There is another kind of strength in noticing when effort has begun to move against its own nature.',
      innerTransformation:
        'The question may not be, "How can I become capable of carrying more?" It may be, "What kind of rhythm allows me to remain fully present in what I choose to carry?"',
    },
    content: {
      introduction:
        'A 14-day exploration of noticing the rhythm between effort and rest.\n\nThere is nothing to prove through this Journey. The invitation is simply to become more attentive to what drains you, what restores you, and what happens when you stop treating constant effort as the measure of a meaningful day.',
      practices: [
        {
          order: 1,
          title: 'Notice the Rhythm',
          invitation:
            'During the next few days, notice the moments when your energy rises and falls.\n\nWhat activities leave you feeling expanded? Which ones leave you feeling diminished? Notice these changes without immediately deciding what they mean.',
          purpose: 'To become more aware of the natural rhythm of effort and depletion.',
          durationHint: 'Day 1-3',
        },
        {
          order: 2,
          title: 'Notice What You Carry',
          invitation:
            'Choose one ordinary day and pay attention to everything you feel responsible for carrying.\n\nSome things may genuinely belong to you. Others may come from expectation, habit, or the feeling that you should always be doing more.\n\nSimply notice the difference.',
          purpose: 'To observe how responsibility, expectation, and constant effort shape your experience of the day.',
          durationHint: 'Day 4-6',
        },
        {
          order: 3,
          title: 'Make Space',
          invitation:
            'Notice one part of your routine where there is little room to pause.\n\nFor a period of time, allow that space to remain open rather than immediately filling it with another demand, distraction, or obligation. Notice what appears when you are not using every available moment.',
          purpose: 'To experience the difference between empty space and unused potential.',
          durationHint: 'Day 7-10',
        },
        {
          order: 4,
          title: 'Find Your Rhythm',
          invitation:
            'Look back over the days of this Journey.\n\nNotice one pattern in the way you move between effort and rest that you had not seen as clearly before.\n\nWhat kind of rhythm seems to allow you to remain engaged without continually moving beyond your own limits?',
          purpose: 'To begin recognizing a personal rhythm that can be observed and carried forward.',
          durationHint: 'Day 11-14',
        },
      ],
      closingReflection: [
        'What did I discover about my own rhythm of effort and rest?',
        'What became visible when I allowed more space in my life?',
        'What kind of rhythm do I want to keep noticing?',
      ],
    },
    isPrimary: true,
    sortOrder: 5,
    version: 3,
    intention:
      'This Journey invites the user to observe the relationship between effort, depletion, and renewal, and to explore what a more sustainable personal rhythm might reveal.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Financial Anxiety ────────────────────────────────────
  {
    id: 'enough-is-wealth',
    scenarioId: 'financial-anxiety',
    slug: 'enough-is-wealth',
    titleEn: 'Discovering Enough',
    durationDays: 7,
    perspective: {
      currentPerception:
        'You may not be troubled only by how much you have. You may also be troubled by the question of how much would finally be enough. When the measure keeps moving, more can become difficult to distinguish from sufficient, and another person\'s life can quietly become part of the measure by which you judge your own.',
      perspectiveShift:
        'There is a different possibility in the Tao\'s idea of contentment. Contentment is not a refusal of ambition or a denial of material reality. It is the possibility of recognizing sufficiency without requiring abundance to prove that life is going well.',
      innerTransformation:
        'The question may not be, "How much more do I need before I can feel secure?" It may be, "What does enough mean when I define it from within my own life rather than through someone else\'s measure?"',
    },
    content: {
      introduction:
        'A 7-day exploration of your relationship with money, comparison, and the idea of enough.\n\nThere is no financial answer this Journey is asking you to reach. Instead, notice the stories and measures that shape your sense of having enough, and allow your own definition to become clearer.',
      practices: [
        {
          order: 1,
          title: 'Notice the Measure',
          invitation:
            'When money-related anxiety appears, pause and notice what seems to have triggered it.\n\nIs it a number, a purchase, someone else\'s lifestyle, an imagined future, or something else?\n\nYou do not need to judge the concern. Simply notice what your mind is using as a measure.',
          purpose: 'To make visible the different sources that shape the feeling of financial insufficiency.',
          durationHint: 'Day 1-2',
        },
        {
          order: 2,
          title: 'Notice Comparison',
          invitation:
            'During the next few days, notice when another person\'s possessions, income, lifestyle, or progress becomes part of the way you evaluate your own life.\n\nWhat changes inside you when the comparison appears?\n\nStay with the observation rather than deciding whether the comparison is justified.',
          purpose: 'To see how external measures can influence the experience of having enough.',
          durationHint: 'Day 3-4',
        },
        {
          order: 3,
          title: 'Define Enough',
          invitation:
            'Spend some time considering what "enough" means within the actual circumstances of your life.\n\nThink about the things that support your daily life, the relationships that matter to you, and the experiences you would not want to lose in pursuit of more.\n\nNotice what belongs in your own definition of enough.',
          purpose: 'To explore sufficiency as something personally examined rather than externally inherited.',
          durationHint: 'Day 5-6',
        },
        {
          order: 4,
          title: 'Live from Enough',
          invitation:
            'Notice one ordinary choice during the final day that you could make from a sense of sufficiency rather than comparison.\n\nThere is no need to make the choice more virtuous or more restrained. Simply notice what changes when "more" is no longer the only measure available.\n\nWhat does the choice reveal about what already matters to you?',
          purpose: 'To experience how a clearer sense of enough might influence an ordinary moment of life.',
          durationHint: 'Day 7',
        },
      ],
      closingReflection: [
        'What did I discover about the way I measure financial security?',
        'What changed when I looked at "enough" through my own circumstances rather than comparison?',
        'What does enough mean to me now?',
      ],
    },
    isPrimary: true,
    sortOrder: 6,
    version: 3,
    intention:
      'This Journey invites the user to explore how comparison, uncertainty, and desire shape their sense of financial sufficiency, and to consider what "enough" means within the reality of their own life.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Digital Distraction ──────────────────────────────────
  {
    id: 'return-to-presence',
    scenarioId: 'digital-distraction',
    slug: 'return-to-presence',
    titleEn: 'Return to Presence',
    durationDays: 7,
    perspective: {
      currentPerception:
        'You may not feel distracted simply because technology is everywhere. You may feel distracted because so many things are asking to be noticed at once. Each notification, message, and new piece of information can create another small movement away from where you are.',
      perspectiveShift:
        'The senses naturally respond to what is bright, loud, new, and immediate. Yet when everything demands attention, nothing has enough space to be fully experienced. Simplicity is not necessarily about having less technology. It may be about allowing fewer things to determine where your attention goes.',
      innerTransformation:
        'What might change if you no longer needed to respond to every signal that reaches you? Perhaps presence does not require escaping the modern world, but becoming more deliberate about what you allow into your awareness.',
    },
    content: {
      introduction:
        'A 7-day exploration of your relationship with digital distraction and presence. There is nothing to eliminate or prove. Instead, notice what happens when you become more aware of what is asking for your attention and what you choose to give it.',
      practices: [
        {
          order: 1,
          title: 'Notice the Reach',
          invitation:
            'Notice a moment when your hand reaches for your phone without a clear reason. Stay with the moment for a little while. What was happening just before the impulse appeared? Boredom, restlessness, curiosity, or something else?',
          purpose:
            'To make the movement toward distraction visible before it becomes automatic.',
          durationHint: 'Day 1-2',
        },
        {
          order: 2,
          title: 'Create a Space Without Screens',
          invitation:
            'Consider one ordinary part of your day that could exist without a screen: a meal, a walk, a quiet morning, or a few minutes before sleep. Spend that time without digital mediation and notice what becomes more noticeable when the screen is absent.',
          purpose:
            'To experience what becomes available when digital stimulation temporarily recedes.',
          durationHint: 'Day 3-4',
        },
        {
          order: 3,
          title: 'Choose What Reaches You',
          invitation:
            'Notice the signals that regularly interrupt your attention. Consider which ones genuinely matter to you and which ones you could allow to remain unseen. Notice how it feels when your attention is shaped more deliberately by your own priorities.',
          purpose:
            'To explore the difference between receiving every signal and choosing what deserves your attention.',
          durationHint: 'Day 5-6',
        },
        {
          order: 4,
          title: 'Return to What Is Here',
          invitation:
            'At some point during the day, notice when your attention begins moving toward another screen. Before following it, pause and become aware of what is already happening around you. Notice a person, a sound, a physical sensation, or a simple activity that is already asking nothing from you.',
          purpose:
            'To experience presence as something that can be found in what is already here.',
          durationHint: 'Day 7',
        },
      ],
      closingReflection: [
        'What did I discover about the way digital signals shape my attention?',
        'What changed when I created more space from screens?',
        'What do I want my attention to have more room for?',
      ],
    },
    isPrimary: true,
    sortOrder: 7,
    version: 3,
    intention:
      'This Journey invites the user to explore how digital signals shape their attention and to notice what becomes possible when they create more space for direct experience.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Self-Acceptance ──────────────────────────────────────
  {
    id: 'self-acceptance',
    scenarioId: 'self-acceptance',
    slug: 'self-acceptance',
    titleEn: 'Discovering Your Nature',
    durationDays: 3,
    perspective: {
      currentPerception:
        'You may have become so familiar with judging yourself that your own nature begins to look like a collection of things that need to be corrected. A river does not become a mountain because the mountain stands higher. The river follows its own movement, finding its way through the land, while the mountain remains what it is.',
      perspectiveShift:
        'Nature does not appear to be trying to become something other than itself. The oak does not need to apologize for not being a willow, and the willow does not need to become an oak to have a place in the landscape. Perhaps your differences are not interruptions to who you are, but part of the way your life has taken shape.',
      innerTransformation:
        'What might you notice if you could look at yourself without immediately deciding what should be changed? Perhaps self-acceptance is not a final judgment that everything about you is good, but a quieter willingness to meet yourself as you are and discover what becomes possible from there.',
    },
    content: {
      introduction:
        'A 3-day exploration of your relationship with yourself and the qualities you have learned to judge. There is no need to convince yourself that everything is perfect. Instead, notice what happens when you meet yourself with less resistance and allow your own nature to become clearer.',
      practices: [
        {
          order: 1,
          title: 'Meet Yourself Without Judgment',
          invitation:
            'Spend a few moments describing yourself without deciding whether each quality is good or bad. You might notice your habits, preferences, tendencies, strengths, difficulties, or contradictions. Let them be observations rather than verdicts.',
          purpose:
            'To experience the difference between seeing yourself clearly and immediately judging what you see.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'What did I discover about the parts of myself I am most likely to judge?',
        'What changed when I allowed a quality to exist without immediately calling it a flaw?',
        'How might I make more room for who I am while still allowing myself to change?',
      ],
    },
    isPrimary: true,
    sortOrder: 8,
    version: 3,
    intention:
      'This Journey invites the user to explore the difference between self-acceptance and self-judgment, and to notice what changes when they allow themselves to be seen without constantly measuring who they are against who they think they should become.',
    contentVersions: { perspective: 3, journey: 3 },
  },

  // ── Perfectionism ────────────────────────────────────────
  {
    id: 'perfectionism',
    scenarioId: 'perfectionism',
    slug: 'perfectionism',
    titleEn: 'Setting Down the Measure',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of the standard you hold yourself to.\n\nThere is no need to lower your standards or prove anything. Instead, notice the measure itself — where it came from, and whether it was ever yours to carry.',
      practices: [
        {
          order: 1,
          title: 'Notice One Judgment',
          invitation:
            'Listen for the voices that measure you — “I should be further along,” “I haven’t earned rest yet.” Notice the standard hiding inside each one.',
          purpose:
            'To hear the judgment and the standard behind it, without obeying or fighting it.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'What standard have I been measuring myself against?',
        'What changed when I saw the standard as a measure rather than the truth about me?',
        'Where might I set one measure down?',
      ],
    },
    isPrimary: true,
    sortOrder: 9,
    version: 3,
  },

  // ── Identity ─────────────────────────────────────────────
  {
    id: 'identity',
    scenarioId: 'identity',
    slug: 'identity',
    titleEn: 'Returning to Yourself',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of who you are beneath the shapes you take for other people.\n\nThere is no need to become someone else. Instead, notice what returns when you stop performing, and how much of your nature has been there all along.',
      practices: [
        {
          order: 1,
          title: 'See Your Nature More Clearly',
          invitation:
            'Notice your own shape — how you think best, what drains you, when you come alive — without calling any of it a flaw.',
          purpose: 'To see your nature as a shape to work with, not a flaw to fix.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'Which of my shapes are for other people, and which are mine?',
        'What returns when I stop performing?',
        'How might I return to who I am without apology?',
      ],
    },
    isPrimary: true,
    sortOrder: 10,
    version: 3,
  },

  // ── Personal Transformation ──────────────────────────────
  {
    id: 'personal-transformation',
    scenarioId: 'personal-transformation',
    slug: 'personal-transformation',
    titleEn: 'A Life with Room for You',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of change that begins with room instead of rejection.\n\nThere is no need to fight the person you are. Instead, notice where your life is too tight, and what a little room makes possible.',
      practices: [
        {
          order: 1,
          title: 'Make Room for Who You Are',
          invitation:
            'Find one place your life is too tight — one commitment, one hour, one expectation — and notice what making room would ask of you.',
          purpose: 'To experience room as something made, one honest boundary at a time.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'Where has my life felt too tight for who I am?',
        'What became possible when I made room instead of forcing change?',
        'What is one small room I can keep protecting?',
      ],
    },
    isPrimary: true,
    sortOrder: 11,
    version: 3,
  },

  // ── Growing with the Tao ─────────────────────────────────
  {
    id: 'growing-with-the-tao',
    scenarioId: 'growing-with-the-tao',
    slug: 'growing-with-the-tao',
    titleEn: 'In Your Own Season',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of growth in its own season.\n\nThere is no schedule to keep. Instead, notice the rhythm already yours — one step today, and the measuring tape put away.',
      practices: [
        {
          order: 1,
          title: 'Grow in Your Season',
          invitation:
            'Notice the measuring — how often you check whether you are growing fast enough, and the schedule hiding behind the question.',
          purpose: 'To trust your own season instead of someone else’s pace.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'Where have I been measuring my growth against someone else’s?',
        'What changed when I put the measuring tape away?',
        'What does my own season ask of me now?',
      ],
    },
    isPrimary: true,
    sortOrder: 12,
    version: 3,
  },

  // ── Anxiety ──────────────────────────────────────────────
  {
    id: 'anxiety',
    scenarioId: 'anxiety',
    slug: 'anxiety',
    titleEn: 'Let the Future Wait',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of the racing mind.\n\nThere is no need to solve the future today. Instead, practice returning to the present, where your life is actually happening.',
      practices: [
        {
          order: 1,
          title: 'Let the Future Wait',
          invitation:
            'Notice when your mind leaves the present — rehearsing, replaying, checking — and what brings it back.',
          purpose: 'To find the present moment again, one return at a time.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'Where does my mind go when it leaves the present?',
        'What helped me return?',
        'What can wait until it actually arrives?',
      ],
    },
    isPrimary: true,
    sortOrder: 13,
    version: 3,
  },

  // ── Stress ───────────────────────────────────────────────
  {
    id: 'stress',
    scenarioId: 'stress',
    slug: 'stress',
    titleEn: 'Carry Less',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of the load you carry.\n\nThere is no need to become stronger. Instead, notice what can be set down, and how rest belongs inside the work, not after it.',
      practices: [
        {
          order: 1,
          title: 'Carry Less',
          invitation:
            'Notice the weight — what you carry, when you carry it all at once, and what one thing could be set down today.',
          purpose: 'To carry less at once, and let rest be part of the work.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'What have I been carrying all at once?',
        'What did I set down, even briefly?',
        'What will I set down first tomorrow?',
      ],
    },
    isPrimary: true,
    sortOrder: 14,
    version: 3,
  },

  // ── Inner conflict ───────────────────────────────────────
  {
    id: 'inner-conflict',
    scenarioId: 'inner-conflict',
    slug: 'inner-conflict',
    titleEn: 'Two Voices, One River',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of the argument inside.\n\nThere is no need to make one side win. Instead, listen to both voices until they find the same direction.',
      practices: [
        {
          order: 1,
          title: 'Two Voices, One River',
          invitation:
            'Notice your two voices — what each one wants, and what each is trying to protect.',
          purpose: 'To hear both sides without declaring war on either.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'What are my two voices each protecting?',
        'What changed when I stopped forcing a winner?',
        'Where might both voices point the same way?',
      ],
    },
    isPrimary: true,
    sortOrder: 15,
    version: 3,
  },

  // ── Anger ────────────────────────────────────────────────
  {
    id: 'anger',
    scenarioId: 'anger',
    slug: 'anger',
    titleEn: 'Soft Overcomes Hard',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of anger and softness.\n\nThere is no need to suppress the fire or obey it. Instead, notice its signals, and practice speaking from clear water.',
      practices: [
        {
          order: 1,
          title: 'Soft Overcomes Hard',
          invitation:
            'Notice your anger’s signals — heat, speed, pressure — and what happens when you wait for clear water.',
          purpose: 'To meet anger with softness instead of force.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'What is usually underneath my anger?',
        'What changed when I waited before speaking?',
        'Where can softness do what force could not?',
      ],
    },
    isPrimary: true,
    sortOrder: 16,
    version: 3,
  },

  // ── Grief ────────────────────────────────────────────────
  {
    id: 'grief',
    scenarioId: 'grief',
    slug: 'grief',
    titleEn: 'What Returns',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of loss and return.\n\nThere is no need to let go on anyone’s schedule. Instead, notice how what you lost has changed form, and what is quietly beginning.',
      practices: [
        {
          order: 1,
          title: 'What Returns',
          invitation:
            'Notice your grief’s seasons — the waves, the guilt, the ordinary moments — without rushing any of them.',
          purpose: 'To grieve in your own season, trusting the turning.',
          durationHint: 'Day 1-3',
        },
      ],
      closingReflection: [
        'What has my loss changed into?',
        'Where did joy return, even briefly?',
        'What beginning might this ending be feeding?',
      ],
    },
    isPrimary: true,
    sortOrder: 17,
    version: 3,
  },

  // ── Marriage ─────────────────────────────────────────────
  {
    id: 'marriage',
    scenarioId: 'marriage',
    slug: 'marriage',
    titleEn: 'Two Whole People',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of marriage as two whole people.\n\nThere is no need to become one person. Instead, notice how difference and closeness can hold each other.',
      practices: [
        {
          order: 1,
          title: 'Two Whole People',
          invitation:
            'Notice when you merge, keep score, or go quiet — and what turning toward each other actually looks like.',
          purpose: 'To be whole, and together, at the same time.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 18,
    version: 3,
  },

  // ── Conflict ─────────────────────────────────────────────
  {
    id: 'conflict',
    scenarioId: 'conflict',
    slug: 'conflict',
    titleEn: 'Win Less, Keep More',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of conflict with the people closest to you.\n\nThere is no need to win. Instead, notice what the argument is really asking for.',
      practices: [
        {
          order: 1,
          title: 'Win Less, Keep More',
          invitation:
            'Notice when you fight to win, go silent, or reach for old arguments — and what changes when the person matters more than the point.',
          purpose: 'To disagree without making an enemy.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 19,
    version: 3,
  },

  // ── Letting go ───────────────────────────────────────────
  {
    id: 'letting-go',
    scenarioId: 'letting-go',
    slug: 'letting-go',
    titleEn: 'Open Hands',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of releasing what is finished.\n\nThere is no need to pretend it did not matter. Instead, notice what open hands make room for.',
      practices: [
        {
          order: 1,
          title: 'Open Hands',
          invitation:
            'Notice when you check, replay, or hope backward — and what small opening feels possible.',
          purpose: 'To set down what is complete, with gratitude.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 20,
    version: 3,
  },

  // ── Loneliness ───────────────────────────────────────────
  {
    id: 'loneliness',
    scenarioId: 'loneliness',
    slug: 'loneliness',
    titleEn: 'Nowhere to Stand',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of loneliness among people.\n\nThere is no need to collect more company. Instead, notice what actually fills the emptiness.',
      practices: [
        {
          order: 1,
          title: 'Nowhere to Stand',
          invitation:
            'Notice when noise leaves you emptier, and when quiet and nature leave you full.',
          purpose: 'To let the Tao be fulfilled in you, until loneliness finds nowhere to stand.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 21,
    version: 3,
  },

  // ── Boundaries ───────────────────────────────────────────
  {
    id: 'boundaries',
    scenarioId: 'boundaries',
    slug: 'boundaries',
    titleEn: 'The Right Distance',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of distance and respect.\n\nThere is no need to build walls or give yourself away. Instead, find the distance where warmth and respect both live.',
      practices: [
        {
          order: 1,
          title: 'The Right Distance',
          invitation:
            'Notice your distances — where you stand too close, where too far, and what enough means for you.',
          purpose: 'To keep the right distance, where respect can live.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 22,
    version: 3,
  },

  // ── Burnout ───────────────────────────────────────────────
  {
    id: 'burnout',
    scenarioId: 'burnout',
    slug: 'burnout',
    titleEn: 'Bend, Don’t Break',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of exhaustion at work you once cared about.\n\nThere is no need to push harder or care less. Instead, notice where you have stopped bending.',
      practices: [
        {
          order: 1,
          title: 'Bend, Don’t Break',
          invitation:
            'Notice where work has gone rigid — what you carry, what you cannot set down, where rest stopped working.',
          purpose: 'To bend with the wind instead of breaking against it.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 23,
    version: 3,
  },

  // ── Finding direction ────────────────────────────────────
  {
    id: 'finding-direction',
    scenarioId: 'finding-direction',
    slug: 'finding-direction',
    titleEn: 'Stop to Hear',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of finding direction without forcing it.\n\nThere is no need to search harder. Instead, notice what becomes audible when you stop.',
      practices: [
        {
          order: 1,
          title: 'Stop to Hear',
          invitation:
            'Notice the noise around your choices — comparisons, plans, urgency — and what remains when it quiets.',
          purpose: 'To hear your direction instead of chasing it.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 24,
    version: 3,
  },

  // ── Success pressure ─────────────────────────────────────
  {
    id: 'success-pressure',
    scenarioId: 'success-pressure',
    slug: 'success-pressure',
    titleEn: 'The Same Chain',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of success, fame, and the eyes on you.\n\nThere is no need to win more or hide. Instead, notice what has attached itself to your name.',
      practices: [
        {
          order: 1,
          title: 'The Same Chain',
          invitation:
            'Notice when praise, blame, and comparison move you — and what the work feels like unwatched.',
          purpose: 'To set down the chain of fame and disgrace.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 25,
    version: 3,
  },

  // ── Meaning ──────────────────────────────────────────────
  {
    id: 'meaning',
    scenarioId: 'meaning',
    slug: 'meaning',
    titleEn: 'The Empty Cup',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of meaning in ordinary work.\n\nThere is no need for a grander mission. Instead, notice what your work makes room for — and what it crowds out.',
      practices: [
        {
          order: 1,
          title: 'The Empty Cup',
          invitation:
            'Notice where your working life is full, and where it is empty — and which emptiness is asking to hold something.',
          purpose: 'To find meaning in the space, not only in the clay.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 26,
    version: 3,
  },

  // ── Ambition ─────────────────────────────────────────────
  {
    id: 'ambition',
    scenarioId: 'ambition',
    slug: 'ambition',
    titleEn: 'Enough Fire',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of ambition and enough.\n\nThere is no need to want nothing. Instead, notice the size of your fire — and whether you ever sit beside it.',
      practices: [
        {
          order: 1,
          title: 'Enough Fire',
          invitation:
            'Notice what happens after you win — how long the warmth lasts, and how quickly the next chase begins.',
          purpose: 'To tend ambition instead of being consumed by it.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 27,
    version: 3,
  },

  // ── Financial anxiety ─────────────────────────────────────
  {
    id: 'financial-anxiety',
    scenarioId: 'financial-anxiety',
    slug: 'financial-anxiety',
    titleEn: 'Will Life Hold You',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of money worry that survives having enough.\n\nThere is no need to save your way to calm. Instead, notice what the fear is really asking.',
      practices: [
        {
          order: 1,
          title: 'Will Life Hold You',
          invitation:
            'Notice when money fear arrives — checking, spending, comparing — and what it says underneath.',
          purpose: 'To tell the difference between protecting your wealth and living your life.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 28,
    version: 3,
  },

  // ── Desire ───────────────────────────────────────────────
  {
    id: 'desire',
    scenarioId: 'desire',
    slug: 'desire',
    titleEn: 'Salt Water',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of wanting that buying cannot finish.\n\nThere is no need to want nothing. Instead, notice what the wanting is thirsty for.',
      practices: [
        {
          order: 1,
          title: 'Salt Water',
          invitation:
            'Notice the moment wanting starts — boredom, comparison, a sale — and how long each purchase actually quiets it.',
          purpose: 'To taste what you already have before drinking again.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 29,
    version: 3,
  },

  // ── Lifestyle pressure ───────────────────────────────────
  {
    id: 'lifestyle-pressure',
    scenarioId: 'lifestyle-pressure',
    slug: 'lifestyle-pressure',
    titleEn: 'The Expensive Life',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of the life you display and the life you live.\n\nThere is no need to impress or to hide. Instead, notice who each expense is for.',
      practices: [
        {
          order: 1,
          title: 'The Expensive Life',
          invitation:
            'Notice which expenses are for living and which are for looking — and what each kind costs you.',
          purpose: 'To live a life priced by your own needs, not by other people’s eyes.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 30,
    version: 3,
  },

  // ── Debt ─────────────────────────────────────────────────
  {
    id: 'debt',
    scenarioId: 'debt',
    slug: 'debt',
    titleEn: 'Tomorrow, Already Spent',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of debt without shame.\n\nThere is no need to hide or to punish yourself. Instead, notice the whole of it, plainly.',
      practices: [
        {
          order: 1,
          title: 'Tomorrow, Already Spent',
          invitation:
            'Notice where debt touches your days — letters unopened, minimums paid, shame carried — and what one honest step would be.',
          purpose: 'To face the contract without cruelty, and begin buying tomorrow back.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 31,
    version: 3,
  },

  // ── Giving ───────────────────────────────────────────────
  {
    id: 'giving',
    scenarioId: 'giving',
    slug: 'giving',
    titleEn: 'The Flowing River',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of giving and enough.\n\nThere is no need to give everything or hold everything. Instead, notice where the water has stopped.',
      practices: [
        {
          order: 1,
          title: 'The Flowing River',
          invitation:
            'Notice your grip — giving, receiving, scorekeeping — and one small place the flow could restart.',
          purpose: 'To discover wealth that grows by flowing.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 32,
    version: 3,
  },

  // ── Digital distraction ──────────────────────────────────
  {
    id: 'digital-distraction',
    scenarioId: 'digital-distraction',
    slug: 'digital-distraction',
    titleEn: 'Gathered Back',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of attention in a digital world.\n\nThere is no need to quit your phone. Instead, notice the reaching, and practice gathering yourself back.',
      practices: [
        {
          order: 1,
          title: 'Gathered Back',
          invitation:
            'Notice the reaching — when it happens, what it wants, and what returning feels like.',
          purpose: 'To gather your attention back into one.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 33,
    version: 3,
  },

  // ── Rushing ──────────────────────────────────────────────
  {
    id: 'rushing',
    scenarioId: 'rushing',
    slug: 'rushing',
    titleEn: 'Slowly, and Arrives',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of speed and stillness.\n\nThere is no need to abandon your life. Instead, notice your pace, and let one thing each day ripen slowly.',
      practices: [
        {
          order: 1,
          title: 'Slowly, and Arrives',
          invitation:
            'Notice your pace — where you rush without need, and what one slow act changes.',
          purpose: 'To move at nature’s pace, and arrive.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 34,
    version: 3,
  },

  // ── Comparison ───────────────────────────────────────────
  {
    id: 'comparison',
    scenarioId: 'comparison',
    slug: 'comparison',
    titleEn: 'Inside, Outside',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of comparison in a scrolling world.\n\nThere is no need to win the feed. Instead, notice the rigged game, and return to your own road.',
      practices: [
        {
          order: 1,
          title: 'Inside, Outside',
          invitation:
            'Notice comparison — when it starts, what it compares, and what putting the phone down restores.',
          purpose: 'To stop comparing inside to outside.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 35,
    version: 3,
  },

  // ── Emptiness ────────────────────────────────────────────
  {
    id: 'emptiness',
    scenarioId: 'emptiness',
    slug: 'emptiness',
    titleEn: 'What Things Cannot Give',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of emptiness amid plenty.\n\nThere is no need to want more. Instead, notice what actually nourishes, and what only sparkles.',
      practices: [
        {
          order: 1,
          title: 'What Things Cannot Give',
          invitation:
            'Notice the emptiness — when it comes, what you reach for, and what truly fills.',
          purpose: 'To find the fullness no thing can give.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 36,
    version: 3,
  },

  // ── Stillness ────────────────────────────────────────────
  {
    id: 'stillness',
    scenarioId: 'stillness',
    slug: 'stillness',
    titleEn: 'Where Everything Happens',
    durationDays: 3,
    content: {
      introduction:
        'A 3-day exploration of stillness in a noisy world.\n\nThere is no need to master meditation. Instead, leave one pause unfilled, and notice what arrives.',
      practices: [
        {
          order: 1,
          title: 'Where Everything Happens',
          invitation:
            'Notice your pauses — how you fill them, and what one unfilled pause gives back.',
          purpose: 'To discover stillness as where everything happens.',
          durationHint: 'Day 1-3',
        },
      ],
    },
    isPrimary: true,
    sortOrder: 37,
    version: 3,
  },
];

// ═══════════════════════════════════════════════════════════
// Layer 4: Tao Mapping (philosophical knowledge graph)
// ═══════════════════════════════════════════════════════════

export const TAO_MAPPINGS = [
  // Anxiety → Ch.16 (stillness, returning to the root)
  {
    id: 'map-anxiety-stillness',
    scenarioId: 'anxiety',
    taoPrincipleEn: 'Stillness',
    chapterNumber: 16,
    chapterExcerptEn:
      'Empty your mind of all thoughts. Let your heart be at peace.',
    humanQuestion:
      'How can I move forward when I cannot know what will happen?',
    connection:
      'Uncertainty does not always require resistance. There may be another way of moving: responding to what appears rather than trying to control everything before it arrives.',
    version: 2,
  },
  {
    id: 'map-anxiety-acceptance',
    scenarioId: 'anxiety',
    taoPrincipleEn: 'Acceptance',
    chapterNumber: 22,
    chapterExcerptEn:
      'If you want to become whole, let yourself be partial.',
    humanQuestion:
      'Why do I feel that I must solve everything before it happens?',
    connection:
      'Not every situation requires forceful control. Sometimes a different kind of action begins with allowing circumstances to unfold and responding when the next step becomes visible.',
    version: 2,
  },

  // Overthinking → Ch.48 (less and less, wu wei)
  {
    id: 'map-overthinking-wuwei',
    scenarioId: 'overthinking',
    taoPrincipleEn: 'Non-doing',
    chapterNumber: 48,
    chapterExcerptEn:
      'In the pursuit of learning, every day something is acquired. In the pursuit of Tao, every day something is dropped.',
    humanQuestion:
      'What happens when I stop trying to solve every thought?',
    connection:
      'The idea of non-doing offers a different relationship with the mind: not every thought needs to be pursued, resolved, or answered. Rather than adding another layer of analysis, there may be value in allowing something to remain unfinished and seeing what becomes clear without further effort.',
    version: 2,
  },

  // Attachment → Ch.9 (letting go, moderation)
  {
    id: 'map-attachment-moderation',
    scenarioId: 'attachment',
    taoPrincipleEn: 'Moderation',
    chapterNumber: 9,
    chapterExcerptEn:
      'Fill your bowl to the brim and it will spill. Keep sharpening your knife and it will blunt.',
    humanQuestion:
      'Why does love become painful when I am afraid of losing it?',
    connection:
      'Care can exist without possession. A relationship may be meaningful because of the connection itself, rather than because it can be kept exactly as it is.',
    version: 2,
  },
  {
    id: 'map-attachment-nonattachment',
    scenarioId: 'attachment',
    taoPrincipleEn: 'Non-attachment',
    chapterNumber: 44,
    chapterExcerptEn:
      'Fame or integrity: which is more important? Money or happiness: which is more valuable?',
    humanQuestion:
      'Where does my sense of wholeness come from?',
    connection:
      'Returning to oneself does not require rejecting connection. It may mean noticing that relationships can become part of a life without becoming the foundation of one\'s entire sense of self.',
    version: 2,
  },

  // Feeling Behind → Ch.46 (contentment)
  {
    id: 'map-feeling-behind-contentment',
    scenarioId: 'feeling-behind',
    taoPrincipleEn: 'Contentment',
    chapterNumber: 46,
    chapterExcerptEn:
      'Knowing contentment is true wealth.',
    humanQuestion:
      'How do I know when I already have enough?',
    connection:
      'Feeling behind often comes from focusing on what seems missing — the achievements, recognition, or progress that appear to belong to others. Chapter 46 offers another perspective: true wealth begins with recognizing what is already present and understanding what is enough.',
    version: 2,
  },
  {
    id: 'map-feeling-behind-noncomparison',
    scenarioId: 'feeling-behind',
    taoPrincipleEn: 'Non-comparison',
    chapterNumber: 64,
    chapterExcerptEn:
      'A journey of a thousand miles begins with a single step.',
    humanQuestion:
      'Why do I keep measuring my path against other people\'s journeys?',
    connection:
      'Each person\'s journey unfolds from a different place and at a different rhythm. Chapter 64 brings attention back to the step in front of you, rather than the distance someone else has traveled.',
    version: 2,
  },

  // Burnout → Ch.15 (stillness, patience)
  {
    id: 'map-burnout-stillness',
    scenarioId: 'burnout',
    taoPrincipleEn: 'Stillness',
    chapterNumber: 15,
    chapterExcerptEn:
      'Do you have the patience to wait until your mud settles and the water is clear?',
    humanQuestion:
      'What becomes visible when I stop pushing long enough to notice my own rhythm?',
    connection:
      'Chapter 15 describes a quality of patience and stillness in which what is unsettled is allowed to become clear. For someone living under constant pressure, the invitation is not to abandon effort, but to notice what cannot be seen while everything is moving.',
    version: 2,
  },

  // Financial Anxiety → Ch.46 (contentment)
  {
    id: 'map-financial-contentment',
    scenarioId: 'financial-anxiety',
    taoPrincipleEn: 'Contentment',
    chapterNumber: 46,
    chapterExcerptEn:
      'There is no greater disaster than discontent. There is no greater fault than desire.',
    humanQuestion:
      'How do I recognize what is enough without continually moving the measure?',
    connection:
      'Chapter 46 places contentment at the center of a different understanding of wealth. For someone caught in financial comparison or endless striving, the principle opens a question about sufficiency itself: not whether more is possible, but whether the meaning of "enough" has ever been consciously defined.',
    version: 2,
  },
  {
    id: 'map-financial-wuwei',
    scenarioId: 'financial-anxiety',
    taoPrincipleEn: 'Simplicity',
    chapterNumber: 80,
    chapterExcerptEn:
      'Let people enjoy their food, find beauty in their clothes, be content in their homes, and take pleasure in their customs.',
    humanQuestion:
      'What would a life of enough look like if I measured it by what is meaningful rather than what is impressive?',
    connection:
      'Chapter 80 imagines a life grounded in ordinary sufficiency rather than continual expansion. Its relevance to financial anxiety is not that one should reject material ambition, but that a meaningful life may be measured through the quality of one\'s experience rather than an ever-growing comparison with what could be possessed.',
    version: 2,
  },

  // Digital Distraction → Ch.12 (senses, simplicity)
  {
    id: 'map-digital-simplicity',
    scenarioId: 'digital-distraction',
    taoPrincipleEn: 'Simplicity',
    chapterNumber: 12,
    chapterExcerptEn:
      'The five colors blind the eye. The five tones deafen the ear.',
    humanQuestion:
      'Why do I keep reaching for my phone even when I do not need it?',
    connection:
      'The impulse to reach for another signal can become almost invisible through repetition. Noticing the impulse before acting on it can create a small space between the urge and the response.',
    version: 2,
  },

  // Self-Acceptance → Ch.25 (natural way, following nature)
  {
    id: 'map-self-nature',
    scenarioId: 'self-acceptance',
    taoPrincipleEn: 'Naturalness',
    chapterNumber: 25,
    chapterExcerptEn:
      'Human follows the earth. Earth follows heaven. Heaven follows Tao. Tao follows what is natural.',
    humanQuestion:
      'Why is it so difficult for me to accept parts of myself that I cannot easily change?',
    connection:
      'Self-judgment can make certain qualities feel like problems simply because they do not match the person you think you should be. Seeing those qualities without immediately correcting them can create space for a different relationship with yourself.',
    version: 2,
  },
];

// ═══════════════════════════════════════════════════════════
// Helper: Look up helpers
// ═══════════════════════════════════════════════════════════

export function getDimensionBySlug(slug) {
  return LIFE_DIMENSIONS.find((d) => d.slug === slug);
}

export function getScenarioBySlug(slug) {
  return SCENARIO_TAGS.find(
    (s) => s.slug === slug && s.status === 'published'
  );
}

export function getSpecificChallenges(dimensionSlug) {
  return SPECIFIC_CHALLENGES.filter((c) => c.dimensionSlug === dimensionSlug);
}

export function getDimensionSlugForJourney(journeyId) {
  const journey = TAO_JOURNEYS.find((j) => j.id === journeyId);
  if (!journey) return null;
  // Some challenges carry only `exploration.journeyId` (no `scenarioId`),
  // so match on either.
  const challenge = SPECIFIC_CHALLENGES.find(
    (c) =>
      (c.scenarioId && c.scenarioId === journey.scenarioId) ||
      (c.exploration && c.exploration.journeyId === journeyId)
  );
  return challenge ? challenge.dimensionSlug : null;
}

export function getJourneyForScenario(scenarioId) {
  const scenario = SCENARIO_TAGS.find(
    (s) => s.id === scenarioId && s.status === 'published'
  );
  if (!scenario) return undefined;
  return TAO_JOURNEYS.find(
    (j) => j.scenarioId === scenarioId && j.isPrimary
  );
}

export function getMappingsForScenario(scenarioId) {
  return TAO_MAPPINGS.filter((m) => m.scenarioId === scenarioId);
}
