// ── Exploration Templates (Phase 1) ─────────────────────────
// Interactive exploration flows, keyed by `${journeyId}:${order}`.
//
// The first template is the Self-acceptance journey's opening card
// "Meet Yourself Without Judgment" (order 1). It replaces the old
// read-then-tick exploration with a 4-screen flow; this file currently
// carries screens 1–2 (claim + platform replies). Screens 3–4
// ("Stay with the line" + completion) land in a later segment.
//
// Each sentence carries the platform's reply: a bold lead ("clear seeing"
// or "verdict") plus the explanation, verbatim from the sample.

export const EXPLORATION_TEMPLATES = {
  'self-acceptance:1': {
    journeyId: 'self-acceptance',
    order: 1,
    kicker: 'Self-acceptance',
    title: 'Meet Yourself Without Judgment',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like you? Check any that fit.',
    sentences: [
      {
        text: 'I often leave messages unanswered for days.',
        lead: 'This is clear seeing.',
        body:
          'You described what happens — nothing more. No label, no verdict. Seeing it plainly is where acceptance starts.',
      },
      {
        text: "I’m lazy.",
        lead: 'This is a verdict, not a fact.',
        body:
          'Underneath it is a simple fact: you often leave messages unanswered. The fact needs no label.',
      },
      {
        text: 'I speak slowly in meetings.',
        lead: 'This is clear seeing.',
        body:
          "You described how you speak — you didn’t say whether that is good or bad. That is the difference.",
      },
      {
        text: "I’m not confident enough.",
        lead: 'This is a verdict.',
        body:
          '“Enough” is where the judgment hides — it measures you against a standard nobody stated.',
      },
      {
        text: 'I enjoy being alone more than being in groups.',
        lead: 'This is clear seeing.',
        body:
          "You described a preference — you didn’t judge it. This is where acceptance starts.",
      },
      {
        text: 'There must be something wrong with me — I enjoy being alone too much.',
        lead: 'This is a verdict.',
        body:
          'The fact is simple: you enjoy being alone. “Something wrong” is the label added on top.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'None of these sound like you — that is fine too.',
    noneBody:
      'It only means these six sentences are not yours. The question stays the same: when you describe yourself, do you describe what is there — or do you pass a verdict on it? Listen for that difference today.',
    taoQuote: 'Knowing others is wisdom.\nKnowing yourself is enlightenment.',
    taoAttribution: '《Tao Te Ching》Chapter 33',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Knowing others is wisdom',
        rest: '— reading other people well, and no more than that.',
      },
      {
        bold: 'Knowing yourself is enlightenment',
        rest: '— turning the same eyes inward. That is what you were just doing.',
      },
    ],
    answerPrompt: 'Which of these is knowing yourself?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Working out why your colleague goes quiet in meetings', right: false },
      { text: 'Reading another chapter about self-knowledge', right: false },
      {
        text: 'Noticing you go quiet in meetings, without calling it a flaw',
        right: true,
      },
    ],
    answerRightLead: "That’s it.",
    answerRightBody:
      'You noticed a fact about yourself — and let it be a fact. That is self-knowing, the moment it happens.',
    doneBig:
      'You just felt the difference — seeing yourself clearly, without the verdict.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'perfectionism:1': {
    journeyId: 'perfectionism',
    order: 1,
    kicker: 'Perfectionism',
    title: 'Notice One Judgment',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these voices sound familiar? Check any that visit you.',
    sentences: [
      {
        text: 'I should be further along by now.',
        lead: 'Behind this voice is a timeline.',
        body:
          '“Further along” measures your life against a schedule nobody showed you. Notice the schedule, and the voice loses its authority — it becomes one measure among many, not the truth about you.',
      },
      {
        text: 'Other people my age seem to have it figured out.',
        lead: 'Behind this voice is a comparison.',
        body:
          'You are measuring your inside against other people’s outside. The standard was never yours; it was borrowed at a glance.',
      },
      {
        text: 'I keep disappointing myself.',
        lead: 'Behind this voice is an expectation you never agreed to.',
        body:
          'Disappointment needs a promise first. It may be worth asking who made that promise, and when.',
      },
      {
        text: 'I haven’t earned the right to rest yet.',
        lead: 'Behind this voice is a ledger.',
        body:
          'Rest becomes a payment, and you are always slightly in debt. In nature, nothing earns the night. It simply comes.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'None of these voices sound familiar — that is fine too.',
    noneBody:
      'Judgments speak in many accents. The exploration stays the same: when a verdict about yourself appears today, pause and ask what standard it is measuring you against — and whether that standard was ever yours.',
    taoQuote:
      'When people see some things as beautiful, other things become ugly.\nWhen people see some things as good, other things become bad.',
    taoAttribution: '《Tao Te Ching》Chapter 2',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'When people see some things as good',
        rest: '— a standard is set.',
      },
      {
        bold: 'Other things become bad',
        rest:
          '— whatever falls outside it is judged. Including, often, yourself.',
      },
    ],
    answerPrompt: 'Which of these is noticing one judgment?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      {
        text: 'Replacing “I’m behind” with “I’m exactly where I should be.”',
        right: false,
      },
      {
        text:
          'Proving the judgment wrong with evidence of everything you’ve achieved.',
        right: false,
      },
      {
        text:
          'Hearing “I should be further along” and asking: further along whose road?',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody:
      'You noticed the judgment — and the standard behind it — without obeying or fighting it.',
    doneBig:
      'You heard one judgment today — and the standard hiding inside it. It can keep speaking. It no longer gets the final word.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'identity:1': {
    journeyId: 'identity',
    order: 1,
    kicker: 'Identity',
    title: 'See Your Nature More Clearly',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your nature? Check any that fit.',
    sentences: [
      {
        text: 'I think best when I am alone and unhurried.',
        lead: 'That is a way of working, not a social flaw.',
        body:
          'Some minds open in company; yours opens in quiet. Knowing which one you have saves years of forcing the other.',
      },
      {
        text: 'Crowds drain me, even when I enjoy the people.',
        lead: 'Enjoyment and cost are different ledgers.',
        body:
          'You can love people and still be emptied by noise. Your nature is not rejecting them; it is asking for recovery.',
      },
      {
        text: 'I come alive at certain hours, and go flat at others.',
        lead: 'You have a tide, like everything in nature.',
        body:
          'Energy that rises and falls is not inconsistency. It is a rhythm asking to be worked with, not against.',
      },
      {
        text: 'I need a long time to decide, then I rarely change my mind.',
        lead: 'Slow is not the same as stuck.',
        body:
          'Your decisions ripen rather than snap. What looks like hesitation from outside is thoroughness from inside.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'None of these describe me — that is useful too.',
    noneBody:
      'Nature shows itself in other ways: what restores you, what drains you, when you come alive. Watch for those this week; they are the same map.',
    taoQuote:
      'Each of us follows the world we live in.\nThat world follows the universe.\nThe universe follows the Tao.\nTao follows what is natural.',
    taoAttribution: '《Tao Te Ching》Chapter 25',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Tao follows what is natural',
        rest: '— even the Tao does not force itself into another shape.',
      },
      {
        bold: 'Each of us follows the world we live in',
        rest:
          '— your nature is not an obstacle to the way. It is where the way begins.',
      },
    ],
    answerPrompt: 'Which of these is seeing your nature clearly?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      {
        text:
          'Listing your strengths and weaknesses and working on the weaknesses.',
        right: false,
      },
      {
        text: 'Copying the habits of someone whose life you admire.',
        right: false,
      },
      {
        text:
          'Noticing you think best alone, and protecting quiet time without apologizing for it.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody:
      'You saw the pattern as nature — not a flaw to fix, not a trait to perform. Just the shape you were given to work with.',
    doneBig:
      'You are not a rough draft of someone else. You are a nature, becoming clearer to itself.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'personal-transformation:1': {
    journeyId: 'personal-transformation',
    order: 1,
    kicker: 'Personal transformation',
    title: 'Make Room for Who You Are',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Where does your life still not fit you? Check any that ring true.',
    sentences: [
      {
        text: 'My schedule is full of things I never chose.',
        lead: 'A full schedule is not the same as a chosen one.',
        body:
          'Making room starts small: one hour a week that belongs to your nature, defended like an appointment.',
      },
      {
        text: 'I say yes to keep the peace, then resent it later.',
        lead: 'The resentment is information.',
        body:
          'It marks the exact place where your nature was overruled. A kind no, said early, costs less than a resentful yes.',
      },
      {
        text: 'I keep waiting to become someone else before I start living.',
        lead: 'The waiting room has no door marked “ready.”',
        body:
          'Life arranged around who you are now is not settling. It is the only ground anything real can grow from.',
      },
      {
        text: 'The things that restore me are the first things I cut.',
        lead: 'What restores you is not a reward for finishing.',
        body:
          'It is part of how you function. Cutting it first is borrowing from the well you drink from.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'None of these ring true — then your life may already fit you.',
    noneBody:
      'Notice what made that possible, and protect it. Room, once made, still needs tending.',
    taoQuote:
      'Knowing contentment is freedom from disgrace.\nKnowing when to stop is freedom from danger.',
    taoAttribution: '《Tao Te Ching》Chapter 44',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Knowing when to stop',
        rest: '— room is made by stopping, not by adding.',
      },
      {
        bold: 'Freedom from danger',
        rest: '— a life that fits you does not need to be escaped from.',
      },
    ],
    answerPrompt: 'Which of these is making room for who you are?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      {
        text: 'Filling every free hour with self-improvement.',
        right: false,
      },
      {
        text:
          'Waiting until you feel confident enough to change your schedule.',
        right: false,
      },
      {
        text:
          'Declining one draining commitment and giving that hour to what restores you.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody:
      'Room is not found. It is made — one honest boundary, one protected hour at a time.',
    doneBig:
      'You do not need a different nature. You need a life with room for the one you have.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'growing-with-the-tao:1': {
    journeyId: 'growing-with-the-tao',
    order: 1,
    kicker: 'Growing with the Tao',
    title: 'Grow in Your Season',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like you? Check any that fit.',
    sentences: [
      {
        text: 'I keep checking whether I am growing fast enough.',
        lead: 'Measuring does not make anything grow.',
        body:
          'A plant checked every hour grows no faster. Growth happens between the checks, in the unmeasured days.',
      },
      {
        text: 'Other people’s progress makes mine feel small.',
        lead: 'Bamboo and pine keep different seasons.',
        body:
          'Comparing heights across species tells you nothing. Your season is not late; it is yours.',
      },
      {
        text: 'I want the result without the slow middle part.',
        lead: 'The slow middle is where the growing happens.',
        body:
          'Skipping it would not give you the result sooner. It would give you a result with no roots.',
      },
      {
        text: 'Nothing I achieve ever feels like enough.',
        lead: 'The finish line moves because you carry it with you.',
        body:
          'It is not that the achievements are small. The standard of “enough” keeps moving in your hand. The Tao does not ask whether you are enough. It asks whether you are still growing in your season.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'None of these sound like you — then you may already trust your season.',
    noneBody:
      'Notice what that trust feels like, and return to it when the measuring starts again.',
    taoQuote: 'A journey of a thousand miles begins with a single step.',
    taoAttribution: '《Tao Te Ching》Chapter 64',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'A single step',
        rest: '— not small, but the only real unit of any journey.',
      },
      {
        bold: 'A thousand miles',
        rest:
          '— the Tao does not hurry any living thing. Growth keeps its own time.',
      },
    ],
    answerPrompt: 'Which of these is growing with the Tao?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      {
        text: 'Setting yourself a harder deadline to grow faster.',
        right: false,
      },
      {
        text: 'Comparing your progress with someone else’s every day.',
        right: false,
      },
      {
        text: 'Taking one step today, then putting the measuring tape away.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody:
      'One step, fully taken, is the whole journey in miniature. The season does the rest.',
    doneBig: 'You are not behind. You are in season.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },
};

// Legacy keys from before the Phase 1 restructure: the four explorations that
// once belonged to the single 'embrace-your-nature' journey are now four
// separate challenges. This map keeps any stale reference working.
export const LEGACY_TEMPLATE_KEY_MAP = {
  'embrace-your-nature:1': 'self-acceptance:1',
  'embrace-your-nature:2': 'perfectionism:1',
  'embrace-your-nature:3': 'identity:1',
  'embrace-your-nature:4': 'personal-transformation:1',
};

export function getExplorationTemplate(journeyId, order) {
  const key = `${journeyId}:${order}`;
  return (
    EXPLORATION_TEMPLATES[key] ||
    EXPLORATION_TEMPLATES[LEGACY_TEMPLATE_KEY_MAP[key]] ||
    null
  );
}
