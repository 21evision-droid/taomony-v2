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
  'embrace-your-nature:1': {
    journeyId: 'embrace-your-nature',
    order: 1,
    kicker: 'Self-acceptance · Day 1–3',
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

  'embrace-your-nature:2': {
    journeyId: 'embrace-your-nature',
    order: 2,
    kicker: 'Self-acceptance · Day 4–7',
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
};

export function getExplorationTemplate(journeyId, order) {
  return EXPLORATION_TEMPLATES[`${journeyId}:${order}`] || null;
}
