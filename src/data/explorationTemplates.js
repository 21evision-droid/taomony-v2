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

  'anxiety:1': {
    journeyId: 'anxiety',
    order: 1,
    kicker: 'Anxiety',
    title: 'Let the Future Wait',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your mind on a hard day?',
    sentences: [
      {
        text: 'My thoughts race ahead to worst cases.',
        lead: 'A racing mind is trying to protect you by rehearsing.',
        body:
          'The Tao asks a simpler question: what is happening right now, in this room, in this breath? The worst case is a story. This moment is the ground.',
      },
      {
        text: 'I replay conversations, searching for what I did wrong.',
        lead: 'Replaying is the mind searching for a mistake to fix.',
        body:
          'Most of the time there is nothing to fix — only a conversation that is already over, and a person who has already moved on.',
      },
      {
        text: 'My body feels tense even when nothing is happening.',
        lead: 'The body keeps the alarm on after the danger has passed.',
        body:
          'Stillness is how it learns the alarm can end: slow breath, soft shoulders, one quiet minute at a time.',
      },
      {
        text: 'I check and re-check things to feel safe.',
        lead: 'Checking promises certainty, but certainty never stays checked.',
        body:
          'The Tao offers something else: trust that you can meet what comes when it comes, without meeting it a hundred times in advance.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'An unquiet mind takes many shapes.',
    noneBody:
      'Whatever yours is doing today, the way back is the same: this moment, this breath, one real step.',
    taoQuote: 'Empty yourself of everything.\nLet the mind become still.',
    taoAttribution: '《Tao Te Ching》Chapter 16',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Lao Zi points to stillness as the mind’s natural state',
        rest: '— Anxiety is weather passing over it; stillness is the sky underneath.',
      },
    ],
    answerPrompt: 'When your mind races ahead tonight, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Think through every worst case until you feel prepared.', right: false },
      { text: 'Force your thoughts to stop.', right: false },
      {
        text: 'Return attention to this moment, and let the future arrive when it does.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'The future can wait. This moment is where you live.',
    doneBig: 'The future will come. You do not have to meet it early.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'stress:1': {
    journeyId: 'stress',
    order: 1,
    kicker: 'Stress',
    title: 'Carry Less',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your days lately?',
    sentences: [
      {
        text: 'My to-do list never gets shorter.',
        lead: 'A list that only grows is not a plan; it is a weight.',
        body:
          'The Tao movement is subtraction: one thing set down today is worth more than three things added.',
      },
      {
        text: 'I am always rushing, even when I am not late.',
        lead:
          'Rushing when nothing is late means the load has moved inside: you carry the whole day at once, even in an empty minute.',
        body:
          'Setting one thing down begins with this minute — walk at the speed of the ground under you, not the list in your head.',
      },
      {
        text: 'Small things irritate me more than they should.',
        lead: 'Irritation at small things is rarely about the small thing.',
        body:
          'It is the load speaking. When everything is carried at once, even a feather lands like a stone.',
      },
      {
        text: 'I am tired in a way sleep does not fix.',
        lead: 'That tiredness is not only physical.',
        body:
          'It is the tiredness of never setting anything down. Sleep rests the body; subtraction rests the life.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However stress shows up for you, the direction is the same:',
    noneBody: 'not more effort, but one thing less, carried in turns.',
    taoQuote:
      'In the pursuit of learning, every day something is acquired.\nIn the pursuit of Tao, every day something is dropped.',
    taoAttribution: '《Tao Te Ching》Chapter 48',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Learning adds; the Tao subtracts',
        rest:
          '— Stress eases not when you can carry more, but when you carry less at once.',
      },
    ],
    answerPrompt: 'When everything feels urgent at once, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Work faster until the list is empty.', right: false },
      { text: 'Add a better system for carrying it all.', right: false },
      {
        text: 'Set one thing down today, and let rest be part of the work.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Less, carried in turns, is lighter.',
    doneBig: 'You do not have to carry it all at once.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'inner-conflict:1': {
    journeyId: 'inner-conflict',
    order: 1,
    kicker: 'Inner conflict',
    title: 'Two Voices, One River',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like the argument inside?',
    sentences: [
      {
        text: 'I want rest and achievement at the same time.',
        lead: 'Both wants are telling the truth.',
        body:
          'Rest protects the life; achievement builds it. The conflict is not between a good voice and a bad one, but between two goods asking for their turn.',
      },
      {
        text: 'I say yes while something in me says no.',
        lead: 'That quiet no is information, not weakness.',
        body: 'Harmony begins when the no is heard before the yes is spoken.',
      },
      {
        text: 'I change my mind and then judge myself for it.',
        lead: 'Changing your mind is a current shifting, not a character flaw.',
        body:
          'A river that never changed course would not be faithful; it would be stuck.',
      },
      {
        text: 'I feel pulled in two directions most days.',
        lead: 'Being pulled both ways means both directions matter.',
        body:
          'The Tao does not ask you to cut one rope. It asks what the two pulls have in common underneath.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Whatever your two voices are, neither is the enemy.',
    noneBody: 'The work is listening until they point the same way.',
    taoQuote: 'Yield and overcome.\nBend and be straight.',
    taoAttribution: '《Tao Te Ching》Chapter 22',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Yielding is not losing',
        rest: '— When neither side is forced, the whole person can move.',
      },
    ],
    answerPrompt: 'When two parts of you disagree, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Pick the stronger voice and silence the other.', right: false },
      { text: 'Wait until one side gives up.', right: false },
      {
        text: 'Let both voices be heard; harmony is not one side winning.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'One river, two currents, one direction.',
    doneBig: 'Two voices. One river. No war required.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'anger:1': {
    journeyId: 'anger',
    order: 1,
    kicker: 'Anger',
    title: 'Soft Overcomes Hard',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your anger?',
    sentences: [
      {
        text: 'Small frustrations set me off.',
        lead: 'A small spark only catches when the wood is already dry.',
        body:
          'The frustration is rarely the whole story; tiredness, pressure, and old pain are usually underneath.',
      },
      {
        text: 'I say things in anger that I regret later.',
        lead: 'Words spoken in fire belong to the fire, not to you.',
        body:
          'The Tao practice is simple: let the heat pass before the words leave. Clear water speaks differently.',
      },
      {
        text: 'I hold anger in until it explodes.',
        lead: 'Held-in anger does not disappear; it gathers pressure.',
        body:
          'Softness is not silence — it is letting the water move in small streams instead of one flood.',
      },
      {
        text: 'My body heats up before I notice I am angry.',
        lead: 'The body knows first.',
        body:
          'Heat, tight jaw, fast breath — these are the early signal. Noticing the signal is where choice begins.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However anger moves in you, the answer is not more force.',
    noneBody: 'It is softness, timing, and clear water.',
    taoQuote:
      'Nothing in the world is softer than water, yet nothing is better at overcoming the hard.',
    taoAttribution: '《Tao Te Ching》Chapter 78',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Water wins by yielding, not by striking',
        rest: '— Softness is not weakness; it is the strongest thing in the world.',
      },
    ],
    answerPrompt: 'When anger rises fast, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Match the force so you are not pushed around.', right: false },
      { text: 'Swallow it and say nothing, ever.', right: false },
      {
        text: 'Let the anger pass like weather; speak when the water is clear.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Soft overcomes hard.',
    doneBig: 'Be water. The stone will change shape.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'grief:1': {
    journeyId: 'grief',
    order: 1,
    kicker: 'Grief',
    title: 'What Returns',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your grief?',
    sentences: [
      {
        text: 'I miss someone or something every day.',
        lead: 'Daily missing is daily loving.',
        body:
          'The Tao does not ask you to miss less; it asks you to notice that what you love has changed form, not disappeared.',
      },
      {
        text: 'Ordinary moments suddenly bring the loss back.',
        lead: 'A song, a smell, an empty chair — grief returns in waves because love does.',
        body: 'A wave is not a setback. It is the tide doing what tides do.',
      },
      {
        text: 'I feel guilty when I enjoy something.',
        lead: 'Joy after loss is not betrayal.',
        body:
          'It is spring arriving in a field that winter fed. The one you lost would not ask you to refuse the spring.',
      },
      {
        text: 'I do not know who I am without what I lost.',
        lead: 'Part of your shape was formed around what is gone.',
        body:
          'A new shape takes a season to grow. Not knowing yet is not being lost; it is being in between.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However grief moves in you, it does not need a schedule.',
    noneBody: 'The turning is already happening, at its own pace.',
    taoQuote: 'Returning is the movement of the Tao.',
    taoAttribution: '《Tao Te Ching》Chapter 40',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Returning is how the Tao moves',
        rest:
          '— endings turn toward beginnings, the way winter turns toward spring.',
      },
    ],
    answerPrompt: 'When grief returns in a wave, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Push it away and get over it quickly.', right: false },
      { text: 'Hold on tighter so nothing else changes.', right: false },
      {
        text: 'Grieve in your own season; what is lost changes form, it does not vanish.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Loss is real, and so is return.',
    doneBig: 'What falls feeds what rises.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'marriage:1': {
    journeyId: 'marriage',
    order: 1,
    kicker: 'Marriage',
    title: 'Two Whole People',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your marriage lately?',
    sentences: [
      {
        text: 'We talk about logistics, but rarely about us.',
        lead: 'A household can run perfectly while a marriage goes quiet.',
        body:
          'The Tao movement is small: one real question, asked when neither of you is rushing, is worth more than a weekend of catching up.',
      },
      {
        text: 'We keep score of who does more.',
        lead: 'Scorekeeping turns a partner into an opponent.',
        body:
          'Yin does not invoice yang. When the counting starts, the question underneath is usually simpler: do you see what I carry?',
      },
      {
        text: 'I want closeness, but I also need space.',
        lead: 'Wanting both is not a contradiction; it is the shape of a whole person.',
        body:
          'Closeness that requires disappearing is not closeness. It is merging, and merging leaves no one there to love.',
      },
      {
        text: 'We have the same argument again and again.',
        lead: 'A repeating argument is rarely about its topic.',
        body:
          'It is two people asking the same unanswered question in louder ways. Harmony begins when the question underneath gets named.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Every marriage has its own weather.',
    noneBody:
      'Whatever yours is doing today, the direction is the same: two whole people, turning toward each other.',
    taoQuote:
      'All things carry yin and embrace yang.\nTheir harmony comes from blending together.',
    taoAttribution: '《Tao Te Ching》Chapter 42',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Yin and yang do not erase each other',
        rest: '— Their difference is what makes harmony possible.',
      },
    ],
    answerPrompt: 'When you and your partner differ, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'One of you should become more like the other.', right: false },
      { text: 'Avoid the difference so the house stays quiet.', right: false },
      {
        text: 'Stay whole, stay different, and keep turning toward each other.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Two whole people. One turning.',
    doneBig: 'Two whole people, still turning toward each other.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'conflict:1': {
    journeyId: 'conflict',
    order: 1,
    kicker: 'Conflict',
    title: 'Win Less, Keep More',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your disagreements?',
    sentences: [
      {
        text: 'I need the other person to admit I am right.',
        lead: 'Needing the admission means the point has become a verdict on your worth.',
        body:
          'You can be right about the facts and still lose the person. The Tao asks which one you came for.',
      },
      {
        text: 'I go silent for days after an argument.',
        lead: 'Silence can be rest, or it can be a wall with no door.',
        body:
          'Rest returns. A wall waits for the other person to climb. Notice which one yours is.',
      },
      {
        text: 'I bring up old arguments in new ones.',
        lead: 'Old arguments return when they were won but never finished.',
        body:
          'What was settled by force stays unsettled underneath. Finishing is slower than winning, and it lasts.',
      },
      {
        text: 'I say things in the heat of it that I cannot take back.',
        lead: 'Heat speaks to win the minute.',
        body:
          'The relationship has to live with the words for years. Pausing is not surrender; it is choosing who does the talking.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Conflict takes many shapes.',
    noneBody:
      'Whatever yours is, the choice underneath is the same: the point, or the person.',
    taoQuote:
      'A good fighter is never angry.\nA good winner never needs to fight.',
    taoAttribution: '《Tao Te Ching》Chapter 68',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'The strongest fighter does not need anger',
        rest: '— Not fighting is not losing; it is refusing to make an enemy of someone you love.',
      },
    ],
    answerPrompt: 'In a disagreement with someone you love, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Stay calm on the surface and win anyway.', right: false },
      { text: 'Give in every time to keep the peace.', right: false },
      {
        text: 'Protect the relationship without abandoning yourself.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Win less. Keep more.',
    doneBig: 'The point can wait. The person cannot.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'letting-go:1': {
    journeyId: 'letting-go',
    order: 1,
    kicker: 'Letting go',
    title: 'Open Hands',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like where you are?',
    sentences: [
      {
        text: 'I keep checking their life from a distance.',
        lead: 'Checking feels like staying connected, but it only reopens the door you are trying to close.',
        body:
          'Each look is a small decision to stay. Not looking is also a decision, and it gets easier.',
      },
      {
        text: 'I replay what I could have done differently.',
        lead: 'Replaying searches for the version where it worked.',
        body:
          'That version does not exist, and searching for it keeps you living in a house that has already been emptied.',
      },
      {
        text: 'Part of me hopes they will come back.',
        lead: 'Hope is not foolish; it is love with nowhere to go yet.',
        body:
          'But hope pointed backward cannot see anything arriving from the front. Open hands can hold both: gratitude, and room.',
      },
      {
        text: 'I am afraid of who I am without them.',
        lead: 'A shape formed around another person takes time to become your own again.',
        body:
          'Not knowing who you are yet is not emptiness. It is a season of becoming.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Letting go rarely happens all at once.',
    noneBody:
      'Whatever stage yours is at, the movement is the same: hands opening, a little at a time.',
    taoQuote:
      'When the work is done, withdraw.\nThis is the way of the Tao.',
    taoAttribution: '《Tao Te Ching》Chapter 9',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Knowing when something is complete, and withdrawing with open hands, is not defeat',
        rest: '— It is how the Tao moves.',
      },
    ],
    answerPrompt: 'When a relationship is over but you cannot release it, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Force yourself to feel nothing about it.', right: false },
      { text: 'Hold on until they return.', right: false },
      {
        text: 'Honor that it mattered, and open your hands to what is next.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Open hands can receive.',
    doneBig: 'What is complete can be set down with gratitude.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'loneliness:1': {
    journeyId: 'loneliness',
    order: 1,
    kicker: 'Loneliness',
    title: 'Nowhere to Stand',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your loneliness?',
    sentences: [
      {
        text: 'People know my life, but not really me.',
        lead: 'Being known about is not being known.',
        body:
          'But the deeper hunger is not for an audience. It is for a life connected to something real, where being unseen by people stops feeling like being nothing.',
      },
      {
        text: 'I scroll and message all day, and feel emptier after.',
        lead: 'Noise is not nourishment.',
        body:
          'A hundred small touches cannot fill what only stillness and nature can. The emptiness after scrolling is the Tao in you asking for quieter food.',
      },
      {
        text: 'Being alone with my thoughts is the hardest part.',
        lead: 'If your own company hurts, more company only postpones the meeting.',
        body:
          'Sit with yourself the way you would sit by a river: nothing to fix, just water passing. Alone stops meaning lonely there.',
      },
      {
        text: 'I feel most alone at night, when everything is quiet.',
        lead: 'Night removes the noise that covers the emptiness.',
        body:
          'It also removes the cover from the sky. The same quiet that exposes loneliness is where the Tao is easiest to hear.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Loneliness wears many faces.',
    noneBody:
      'Whatever yours is, its cure is not more people. It is a fuller life within.',
    taoQuote:
      'It stands alone and does not change.\nIt goes everywhere and is never exhausted.',
    taoAttribution: '《Tao Te Ching》Chapter 25',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'The Tao stands alone without loneliness, because it lacks nothing',
        rest: '— Fulfilled in you, it leaves loneliness nowhere to stand.',
      },
    ],
    answerPrompt: 'When you feel alone among people, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Fill every hour so you are never alone.', right: false },
      { text: 'Wait for the right person to fix the feeling.', right: false },
      {
        text: 'Turn toward the Tao within; a fulfilled life leaves loneliness nowhere to stand.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Nowhere to stand.',
    doneBig: 'Fulfilled within, alone is no longer lonely.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'boundaries:1': {
    journeyId: 'boundaries',
    order: 1,
    kicker: 'Boundaries',
    title: 'The Right Distance',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your yes?',
    sentences: [
      {
        text: 'I cannot say no without feeling guilty.',
        lead: 'Guilt at saying no means your yes has been priced as love itself.',
        body:
          'But a yes that cannot refuse is not a gift; it is a tax. The right distance begins with one honest no.',
      },
      {
        text: 'People take my help for granted.',
        lead: 'What is always available stops being seen.',
        body:
          'This is not only their fault; distance is something we set. Give a little less automatically, and what you give becomes visible again.',
      },
      {
        text: 'I give more than I receive, and I resent it.',
        lead: 'Resentment is the signal that the distance is wrong.',
        body:
          'You have stood too close for too long. Step back half a step — not in anger, in balance — and let the relationship find its level.',
      },
      {
        text: 'When I pull back, people think I do not care.',
        lead: 'Pulling back is not the opposite of caring.',
        body:
          'Fire too close burns; fire at the right distance warms. The people who matter learn the difference.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Boundaries are hard in different ways for different people.',
    noneBody:
      'Whatever yours is, the measure is the same: not too far, not too close.',
    taoQuote: 'Who knows that enough is enough will always have enough.',
    taoAttribution: '《Tao Te Ching》Chapter 46',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Knowing enough is the root of the right distance',
        rest: '— Who knows where enough is, always has enough to give.',
      },
    ],
    answerPrompt: 'When your yes has left nothing for you, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Give more, so no one is disappointed.', right: false },
      { text: 'Cut everyone off and protect yourself completely.', right: false },
      {
        text: 'Know what is enough, and keep the right distance.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Not too far, not too close.',
    doneBig: 'Warmth needs space, the way fire needs air.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'burnout:1': {
    journeyId: 'burnout',
    order: 1,
    kicker: 'Burnout',
    title: 'Bend, Don’t Break',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your work lately?',
    sentences: [
      {
        text: 'I dread work I used to look forward to.',
        lead: 'Dread is information, not weakness.',
        body:
          'Something that once fed you now only takes. Before deciding to leave or stay, find where the taking began — it is usually one load too many, carried too long.',
      },
      {
        text: 'Rest does not restore me anymore.',
        lead: 'When rest stops working, the problem is not the length of the weekend.',
        body:
          'It is that the load is waiting, unchanged, on Monday. Recovery needs the load itself to change shape.',
      },
      {
        text: 'I cannot switch off, even at home.',
        lead: 'A mind that never sets work down is a hand that never opens.',
        body:
          'The work follows you because some part of you believes letting go means falling behind. Nothing held that tightly stays alive.',
      },
      {
        text: 'Small things at work make me snap.',
        lead: 'Snapping at small things means the big thing has no room left.',
        body:
          'Irritability is the smoke, not the fire. The fire is a load carried rigidly past the point where bending was possible.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Burnout wears different faces.',
    noneBody:
      'Whatever yours is, the direction is the same: find where you stopped bending.',
    taoQuote: 'What is soft and yielding is a disciple of life.',
    taoAttribution: '《Tao Te Ching》Chapter 76',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Softness is not weakness.',
        rest: '— What bends with the wind is what survives it.',
      },
    ],
    answerPrompt: 'When work you cared about exhausts you, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Push harder until you are strong again.', right: false },
      { text: 'Care about nothing, so nothing can hurt you.', right: false },
      {
        text: 'Find where you have gone rigid, and learn to bend before you break.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Bend, don’t break.',
    doneBig: 'What bends, lasts.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'finding-direction:1': {
    journeyId: 'finding-direction',
    order: 1,
    kicker: 'Finding direction',
    title: 'Stop to Hear',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your search?',
    sentences: [
      {
        text: 'Everyone else seems to have a plan.',
        lead: 'Other people’s plans are loud because they are finished stories.',
        body:
          'Yours is still being lived, so it sounds like silence. Comparing a draft to a finished book will always make the draft look lost.',
      },
      {
        text: 'I keep starting things and abandoning them.',
        lead: 'Abandoned starts are not all failures.',
        body:
          'Some are the Tao closing doors that were never yours. The pattern to notice is which doors you keep returning to, even after leaving.',
      },
      {
        text: 'I am afraid of choosing wrong and wasting years.',
        lead: 'The fear of wasting years can waste more years than a wrong choice.',
        body:
          'A path walked honestly teaches; a path never taken only haunts. Direction appears by walking, not by waiting for certainty.',
      },
      {
        text: 'What I want keeps changing.',
        lead: 'Changing wants are not always confusion.',
        body:
          'Sometimes they are seasons. A river is not lost because it bends. Notice what stays the same underneath every change — that is closer to direction.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Losing direction takes many forms.',
    noneBody:
      'Whatever yours is, the first movement is the same: stop long enough to hear.',
    taoQuote: 'Without going outside, you may know the whole world.',
    taoAttribution: '《Tao Te Ching》Chapter 47',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Knowing does not always require going further.',
        rest: '— Sometimes it requires going quieter.',
      },
    ],
    answerPrompt: 'When you don’t know what to do with your life, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Run faster until the answer appears.', right: false },
      { text: 'Copy the plan of someone who looks certain.', right: false },
      {
        text: 'Stop, grow quiet, and listen for what is already true in you.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Stop to hear.',
    doneBig: 'The compass settles when the shaking stops.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'success-pressure:1': {
    journeyId: 'success-pressure',
    order: 1,
    kicker: 'Success pressure',
    title: 'The Same Chain',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like the pressure on you?',
    sentences: [
      {
        text: 'I check how I am doing compared to others.',
        lead: 'Comparison turns colleagues into mirrors.',
        body:
          'Every mirror shows a different verdict, so the checking never ends. The chain is not their success; it is your need to be measured by it.',
      },
      {
        text: 'A setback feels like everyone will know.',
        lead: 'A setback hurts twice when an audience is imagined.',
        body:
          'Most people are watching their own lives. The audience in your head is the strictest one you will ever perform for.',
      },
      {
        text: 'Praise lifts me for a day, then I need more.',
        lead: 'Praise that must be renewed daily is not nourishment; it is rent.',
        body:
          'What is attached to your name needs constant feeding. What is yours by nature does not.',
      },
      {
        text: 'I am afraid of looking like I have failed.',
        lead: 'Fear of looking like a failure can cost more than failing.',
        body:
          'It makes you choose safe over true, again and again, until the life looks successful and feels borrowed.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Success pressure takes many shapes.',
    noneBody:
      'Whatever yours is, the chain is the same: worth hanging on other people’s eyes.',
    taoQuote: 'Favor and disgrace are both alarming.',
    taoAttribution: '《Tao Te Ching》Chapter 13',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Favor binds as tightly as disgrace.',
        rest: '— Both make you live for the watching.',
      },
    ],
    answerPrompt: 'When everyone seems to be watching whether you succeed, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Win more, so the watching turns to praise.', right: false },
      { text: 'Hide, so no one can judge you.', right: false },
      {
        text: 'Loosen what fame and disgrace have attached to you, and work for the work itself.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'The same chain.',
    doneBig: 'Unwatched, the work is yours again.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'meaning:1': {
    journeyId: 'meaning',
    order: 1,
    kicker: 'Meaning',
    title: 'The Empty Cup',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your work?',
    sentences: [
      {
        text: 'I do my job well, and feel nothing.',
        lead: 'Competence without meaning is a cup polished on the outside and sealed shut.',
        body:
          'The skill is real; the space is missing. Ask not what to add, but what the work has no room for.',
      },
      {
        text: 'My work helps no one I can see.',
        lead: 'Much work helps at a distance, and distance hides it.',
        body:
          'But if no one, anywhere, is better for what you do, the emptiness is telling the truth. Meaning needs a receiver.',
      },
      {
        text: 'I stay only for the money.',
        lead: 'Staying for money is honest, and sometimes necessary.',
        body:
          'The danger is pretending it is enough forever. A cup that only holds a salary will eventually ask what else it was made to hold.',
      },
      {
        text: 'I used to believe this work mattered.',
        lead: 'Losing belief is different from never having it.',
        body:
          'Something filled the space where meaning was — process, pressure, repetition. What was crowded out can sometimes be let back in.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Meaninglessness takes many forms.',
    noneBody:
      'Whatever yours is, the question is the same: what has your work no room for?',
    taoQuote: 'We shape clay into a pot, but it is the emptiness inside that holds whatever we want.',
    taoAttribution: '《Tao Te Ching》Chapter 11',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'The pot is shaped clay; the holding is done by the emptiness.',
        rest: '— Usefulness lives in the space.',
      },
    ],
    answerPrompt: 'When work pays the bills but means nothing, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Add a grander title and meaning will follow.', right: false },
      { text: 'Meaning is a luxury; ignore the emptiness.', right: false },
      {
        text: 'Make room — for people, craft, and a self — and let meaning fill the space.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'The empty cup.',
    doneBig: 'Meaning lives in the room you make.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'ambition:1': {
    journeyId: 'ambition',
    order: 1,
    kicker: 'Ambition',
    title: 'Enough Fire',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your ambition?',
    sentences: [
      {
        text: 'Reaching a goal feels flat within days.',
        lead: 'Flatness after arrival means the goal was fuel, not food.',
        body:
          'Fuel burns and demands more. Food nourishes and lets you rest. Notice which one your goals have been.',
      },
      {
        text: 'I set the next target before finishing this one.',
        lead: 'A target set too early steals the finishing.',
        body:
          'You never arrive anywhere, because arrival keeps moving. The fire grows; the warmth is never sat beside.',
      },
      {
        text: 'Slowing down feels like falling behind.',
        lead: 'Slowing down only feels like falling behind inside a race.',
        body:
          'Outside the race, it is called tending. The question is who entered you in the race, and whether you still agree to run it.',
      },
      {
        text: 'What I have is never the point; what is next is.',
        lead: 'A life lived entirely in “next” is a house always being built and never lived in.',
        body:
          'Ambition built the rooms. Stillness is what lets you inhabit them.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Ambition takes many forms.',
    noneBody:
      'Whatever yours is, the question is the same: is the fire warming the house, or eating it?',
    taoQuote: 'Without desire, there is stillness, and the world settles itself.',
    taoAttribution: '《Tao Te Ching》Chapter 37',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Stillness is not the end of ambition.',
        rest: '— It is what lets the fire warm instead of consume.',
      },
    ],
    answerPrompt: 'When every achievement only makes you chase more, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Put the fire out and want nothing.', right: false },
      { text: 'Feed the fire bigger goals until it is satisfied.', right: false },
      {
        text: 'Tend the fire at a size that warms the house, and learn to sit beside it.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Enough fire.',
    doneBig: 'A tended fire warms the house it could have burned.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'financial-anxiety:1': {
    journeyId: 'financial-anxiety',
    order: 1,
    kicker: 'Financial anxiety',
    title: 'Will Life Hold You',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your worry?',
    sentences: [
      {
        text: 'I check my balance more often than I need to.',
        lead: 'Checking is a search for reassurance that expires in minutes.',
        body:
          'The number has not changed; the fear has not either. What you are really checking is whether you are safe — and no balance can answer that for long.',
      },
      {
        text: 'A big expense feels like a disaster, even when I can afford it.',
        lead: 'When spending feels like falling, money has become the floor itself.',
        body:
          'A floor you cannot step on is not security. Notice the difference between “I cannot afford this” and “I am afraid to let go.”',
      },
      {
        text: 'I feel behind everyone else financially.',
        lead: 'Behind assumes one road and one finish line.',
        body:
          'Other people’s houses and holidays are visible; their debts and fears are not. You are comparing your whole life to their shop window.',
      },
      {
        text: 'No amount saved ever feels like enough.',
        lead: '“Enough” that keeps moving is not a number; it is a feeling looking for a number to hide behind.',
        body:
          'Until the feeling is named, every target reached becomes the new minimum.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Money worry wears many faces.',
    noneBody:
      'Whatever yours is, the question underneath is the same: do you believe life will hold you?',
    taoQuote: 'Which is dearer, your life or your wealth?',
    taoAttribution: '《Tao Te Ching》Chapter 44',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Life or wealth — the chapter asks which you are actually protecting.',
        rest: '— Gripping one can cost the other.',
      },
    ],
    answerPrompt: 'When you worry about money despite having enough, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Save more until the fear finally stops.', right: false },
      { text: 'Stop caring about money altogether.', right: false },
      {
        text: 'Ask whether you are protecting your wealth at the cost of your life.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Life is dearer.',
    doneBig: 'The grip loosens; the life returns.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'desire:1': {
    journeyId: 'desire',
    order: 1,
    kicker: 'Desire',
    title: 'Salt Water',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your wanting?',
    sentences: [
      {
        text: 'The pleasure of buying fades faster than the delivery arrives.',
        lead: 'When the pleasure is in the clicking, not the having, the thing was never the point.',
        body:
          'The wanting wanted a moment of promise. Notice how short that moment is, and what it costs.',
      },
      {
        text: 'I browse shops when I am bored or low.',
        lead: 'Browsing is thirst looking for a shape.',
        body:
          'Boredom and sadness are real; the cart is just the nearest cup. What would the feeling ask for, if the shop were closed?',
      },
      {
        text: 'Sales make me buy things I never planned to.',
        lead: 'A discount on something you did not want is not saving; it is spending with a story attached.',
        body:
          'The urgency is manufactured so the wanting does not have time to cool.',
      },
      {
        text: 'My home is full, but I still feel I am missing something.',
        lead: 'Full rooms and an empty feeling can coexist when things are asked to do a person’s job.',
        body:
          'The missing thing is rarely another thing.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Wanting takes many forms.',
    noneBody:
      'Whatever yours is, notice whether what you drink is curing the thirst or feeding it.',
    taoQuote: 'The five colors blind the eye.',
    taoAttribution: '《Tao Te Ching》Chapter 12',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'A flooded eye stops seeing.',
        rest: '— A flooded wanting stops tasting what it already has.',
      },
    ],
    answerPrompt: 'When buying never stops the wanting, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Buy better things, and the wanting will be satisfied.', right: false },
      { text: 'Want nothing, and never buy again.', right: false },
      {
        text: 'See the thirst clearly, and stop drinking salt water for it.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Salt water.',
    doneBig: 'Thirst named is thirst half-cured.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'lifestyle-pressure:1': {
    journeyId: 'lifestyle-pressure',
    order: 1,
    kicker: 'Lifestyle pressure',
    title: 'The Expensive Life',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like the pressure on you?',
    sentences: [
      {
        text: 'I spend to keep up with friends and colleagues.',
        lead: 'Keeping up means someone else sets your pace and your price.',
        body:
          'Their life may not even be the one they want. You could be chasing a display that is chasing another display.',
      },
      {
        text: 'I would be embarrassed if people saw how I really live.',
        lead: 'Embarrassment means the audience has moved inside.',
        body:
          'The home you hide may be perfectly livable; it is the imagined eyes that make it small.',
      },
      {
        text: 'Upgrades feel necessary, not optional.',
        lead: 'Yesterday’s luxury becomes today’s baseline, and the baseline only moves one way.',
        body:
          'When every upgrade is necessary, nothing is chosen anymore.',
      },
      {
        text: 'I earn well, but the lifestyle eats it all.',
        lead: 'A high income with a higher display is a treadmill with better scenery.',
        body:
          'The question is not how much comes in, but how much of your life the looking costs.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Lifestyle pressure takes many shapes.',
    noneBody:
      'Whatever yours is, ask who the life is being lived for.',
    taoQuote: 'Do not display what is desirable, and hearts will not be disturbed.',
    taoAttribution: '《Tao Te Ching》Chapter 3',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'What is displayed teaches hearts to want.',
        rest: '— What is lived quietly costs far less.',
      },
    ],
    answerPrompt: 'When you feel you must look successful, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Earn more, so the display stops hurting.', right: false },
      { text: 'Hide your life from everyone.', right: false },
      {
        text: 'Stop arranging your life for other people’s eyes, and let it cost what it costs.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'The expensive life.',
    doneBig: 'Unwatched, life gets cheaper — and larger.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'debt:1': {
    journeyId: 'debt',
    order: 1,
    kicker: 'Debt',
    title: 'Tomorrow, Already Spent',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like carrying debt?',
    sentences: [
      {
        text: 'I avoid opening statements and letters.',
        lead: 'Unopened letters still charge interest.',
        body:
          'Avoidance feels like rest but works like borrowing more. Looking is painful for a minute; not looking is painful every day.',
      },
      {
        text: 'I pay the minimum and hope it works out.',
        lead: 'The minimum is designed to keep the debt alive, not to end it.',
        body:
          'Hope is not a payment plan. One honest number, faced, is worth a year of hoping.',
      },
      {
        text: 'Debt makes me feel like a failure.',
        lead: 'Debt is a situation, not a character.',
        body:
          'Many honest lives pass through it. Shame spends energy that repayment needs.',
      },
      {
        text: 'I borrow to cover what I already owe.',
        lead: 'Borrowing to pay borrowing is tomorrow being spent twice.',
        body:
          'The circle breaks at the first place you stop and look at the whole of it at once.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Debt weighs differently on everyone.',
    noneBody:
      'Whatever yours is, it lightens the moment it is looked at honestly.',
    taoQuote: 'The sage holds the contract, but does not press the debtor.',
    taoAttribution: '《Tao Te Ching》Chapter 79',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'The contract is held without cruelty.',
        rest: '— Even debt, faced plainly, loses its power to shame.',
      },
    ],
    answerPrompt: 'When debt follows you everywhere, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Hide from it until it goes away.', right: false },
      { text: 'Punish yourself until you deserve to be free of it.', right: false },
      {
        text: 'Face the whole of it honestly, and take one real step at a time.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'One honest step.',
    doneBig: 'Tomorrow, slowly, becomes yours again.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'giving:1': {
    journeyId: 'giving',
    order: 1,
    kicker: 'Giving',
    title: 'The Flowing River',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your grip?',
    sentences: [
      {
        text: 'Giving makes me anxious, even small amounts.',
        lead: 'Anxiety at small giving shows the grip is not about the amount.',
        body:
          'It is about trust — whether life refills what flows out. Start where the anxiety is small enough to watch.',
      },
      {
        text: 'I will give when I have more.',
        lead: '“When I have more” moves every year, because the feeling of enough does not arrive with income.',
        body:
          'The river does not wait to be full before flowing; flowing is how it stays full.',
      },
      {
        text: 'I keep score of what I give and get.',
        lead: 'Scorekeeping turns giving into lending with nicer words.',
        body:
          'What is given with a ledger attached has not really left your hands.',
      },
      {
        text: 'Other people’s generosity makes me uncomfortable.',
        lead: 'Receiving is also flow.',
        body:
          'Refusing every gift dams the river at both ends. Letting yourself be given to is part of the same water.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'Grips take many forms.',
    noneBody:
      'Whatever yours is, notice what the holding is costing the water.',
    taoQuote: 'The more you give to others, the more you have.',
    taoAttribution: '《Tao Te Ching》Chapter 81',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Giving does not empty the river.',
        rest: '— Holding everything is what makes water stagnant.',
      },
    ],
    answerPrompt: 'When you hold money tightly for fear of not enough, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Hold tighter until you finally feel safe.', right: false },
      { text: 'Give everything away at once.', right: false },
      {
        text: 'Let wealth flow like a river, and discover that flowing is what keeps it full.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'The flowing river.',
    doneBig: 'What flows, stays.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'digital-distraction:1': {
    journeyId: 'digital-distraction',
    order: 1,
    kicker: 'Digital distraction',
    title: 'Gathered Back',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your attention?',
    sentences: [
      {
        text: 'I check my phone first thing in the morning.',
        lead: 'The first minutes set the day’s direction.',
        body:
          'Giving them to a screen means the world decides before you do. One quiet minute first is a small reclaiming.',
      },
      {
        text: 'I cannot finish a page without reaching for it.',
        lead: 'The reach is trained, not chosen.',
        body:
          'Each time you notice it and return to the page, the training loosens. Attention is a muscle; returning is the exercise.',
      },
      {
        text: 'Silence feels uncomfortable without a screen.',
        lead: 'Silence is not empty; it is unfilled.',
        body:
          'The discomfort is the mind asking for its usual food. Stay a little longer, and another kind of nourishment appears.',
      },
      {
        text: 'I scroll at night and sleep worse for it.',
        lead: 'The last light of the day shapes the night.',
        body:
          'Scrolling feeds the mind noise when it asks for darkness. Let the day end the way it began in nature: gradually, and dim.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However attention leaks for you, the practice is the same:',
    noneBody:
      'notice the reaching, and gather yourself back, one return at a time.',
    taoQuote: 'Close the openings. Shut the doors. Blunt the sharpness. Untie the knots.',
    taoAttribution: '《Tao Te Ching》Chapter 52',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Closing the openings is not shutting out life.',
        rest: '— It is choosing what enters, so the mind can be one again.',
      },
    ],
    answerPrompt: 'When your hand reaches for the phone by itself, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Check everything quickly so you can relax.', right: false },
      { text: 'Throw the phone away forever.', right: false },
      {
        text: 'Notice the reaching, and let your attention gather back into one.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Gathered back.',
    doneBig: 'Your attention is your life. Spend it whole.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'rushing:1': {
    journeyId: 'rushing',
    order: 1,
    kicker: 'Rushing',
    title: 'Slowly, and Arrives',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your pace?',
    sentences: [
      {
        text: 'I rush even when there is no deadline.',
        lead: 'Rushing without a deadline means speed has become the default, not the response.',
        body:
          'The body forgets there is another gear. One unhurried minute teaches it again.',
      },
      {
        text: 'Waiting makes me anxious and irritated.',
        lead: 'Waiting only hurts when the mind insists the next moment matters more than this one.',
        body:
          'A queue, a red light, a slow kettle — each is a small temple of stillness, if you let it be.',
      },
      {
        text: 'I eat, walk, and talk faster than I need to.',
        lead: 'Speed leaks into everything once it is the habit.',
        body:
          'Choose one ordinary act — one meal, one walk — and do it at nature’s pace. The rest of the day notices.',
      },
      {
        text: 'Rest feels like falling behind.',
        lead: 'Rest is not the opposite of progress.',
        body:
          'Winter is not behind spring; it is preparing it. What ripens slowly, lasts.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However rushing shows up for you, the direction is the same:',
    noneBody:
      'slower is not behind. Slower is arriving.',
    taoQuote: 'Stillness is the master of restlessness.',
    taoAttribution: '《Tao Te Ching》Chapter 26',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Stillness masters restlessness the way deep water masters waves',
        rest: '— not by fighting, but by depth.',
      },
    ],
    answerPrompt: 'When everything feels urgent at once, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Move faster until the urgency is gone.', right: false },
      { text: 'Give up on everything and do nothing.', right: false },
      {
        text: 'Slow down to nature’s pace; the Tao moves slowly, and arrives.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Slowly, and arrives.',
    doneBig: 'Never in a hurry. Everything accomplished.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'comparison:1': {
    journeyId: 'comparison',
    order: 1,
    kicker: 'Comparison',
    title: 'Inside, Outside',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your scrolling?',
    sentences: [
      {
        text: 'Other people’s success makes mine feel small.',
        lead: 'Their highlight is not your measure.',
        body:
          'A life is not a league table. What you are building has its own season, invisible to the feed.',
      },
      {
        text: 'I post to prove my life is good.',
        lead: 'Posting for proof means the audience has moved inside your head.',
        body:
          'The moment a good moment needs witnesses, it stops being fully yours.',
      },
      {
        text: 'I envy people I would not trade lives with.',
        lead: 'Envy often wants the picture, not the life.',
        body:
          'Ask whether you would take their whole life, debts and all. Usually the envy dissolves.',
      },
      {
        text: 'I feel behind everyone my age.',
        lead: 'Behind assumes one road.',
        body:
          'There are as many roads as lives. The Tao measures nothing against anything; it only asks whether you are on your own.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However comparison catches you, remember the rigging:',
    noneBody:
      'inside against outside. Put the phone down, and the game ends.',
    taoQuote: 'Not displaying what is desirable prevents the heart from being disturbed.',
    taoAttribution: '《Tao Te Ching》Chapter 3',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'What is not displayed cannot disturb the heart.',
        rest: '— Comparison starves when the display stops.',
      },
    ],
    answerPrompt: 'When scrolling makes your life feel small, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Post something better to even the score.', right: false },
      { text: 'Work harder until your life looks like theirs.', right: false },
      {
        text: 'Remember you are comparing inside to outside; the Tao compares nothing.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Inside, outside — never a fair game.',
    doneBig: 'The pine does not envy the bamboo.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'emptiness:1': {
    journeyId: 'emptiness',
    order: 1,
    kicker: 'Emptiness',
    title: 'What Things Cannot Give',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your emptiness?',
    sentences: [
      {
        text: 'Achieving goals leaves me flat.',
        lead: 'The flatness after achievement is information: the goal was never the hunger.',
        body:
          'What you wanted was aliveness, and aliveness is not a trophy.',
      },
      {
        text: 'I buy things hoping to feel something.',
        lead: 'A purchase gives a spark, not a fire.',
        body:
          'When the spark fades, the emptiness is still there, plus a receipt. Fullness is grown, not bought.',
      },
      {
        text: 'My days are full, but nothing feels meaningful.',
        lead: 'A full calendar can hide an empty center.',
        body:
          'Meaning rarely arrives as more activity. It arrives as alignment — one true thing, done wholly.',
      },
      {
        text: 'I do not know what I actually want anymore.',
        lead: 'Not knowing is honest ground.',
        body:
          'Wanting everything the world displays drowns the quieter want underneath. Stillness lets it speak.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However emptiness visits you, it is not asking for more things.',
    noneBody:
      'It is asking for alignment with something real.',
    taoQuote: 'Being and non-being give birth to each other.',
    taoAttribution: '《Tao Te Ching》Chapter 11',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Being and non-being create each other.',
        rest: '— The emptiness you feel is not a defect; it is the space where meaning can grow.',
      },
    ],
    answerPrompt: 'When having everything still feels empty, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Set a bigger goal and chase it harder.', right: false },
      { text: 'Buy the next thing and hope it fills you.', right: false },
      {
        text: 'Turn toward alignment with the Tao; fullness is grown, not bought.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'What things cannot give.',
    doneBig: 'Fullness is grown, not bought.',
    doneBadge: '✓ Explored — earned by finishing',
    doneNote:
      'Explored is given by the platform when you finish — it is no longer something you tick yourself.',
  },

  'stillness:1': {
    journeyId: 'stillness',
    order: 1,
    kicker: 'Stillness',
    title: 'Where Everything Happens',
    subtitle: 'Exploration, not a test. There are no right or wrong answers here.',
    prompt: 'Which of these sound like your stillness?',
    sentences: [
      {
        text: 'I fill every pause with my phone.',
        lead: 'The pause is not a gap in life; it is life, unadorned.',
        body:
          'Leaving one pause unfilled each day is how stillness re-enters.',
      },
      {
        text: 'Quiet makes my thoughts louder.',
        lead: 'Thoughts are loudest when first heard, like a room’s noise noticed only when the music stops.',
        body:
          'Stay, and the volume settles on its own.',
      },
      {
        text: 'I feel I should always be productive.',
        lead: 'A field left fallow is not lazy; it is recovering its strength.',
        body:
          'Stillness is the fallow season of the mind, and nothing grows without it.',
      },
      {
        text: 'I do not know how to just be.',
        lead: 'Just being is not a technique to master.',
        body:
          'It is what remains when reaching stops. Sit, breathe, let the world come to you for once.',
      },
    ],
    noneText: 'None of these sound like me',
    noneLead: 'However stillness challenges you, begin smaller than you think:',
    noneBody:
      'one unfilled pause, one quiet minute.',
    taoQuote: 'Attain utmost emptiness. Hold fast to stillness.',
    taoAttribution: '《Tao Te Ching》Chapter 16',
    lineTitle: 'Stay with the line',
    lineSubtitle:
      'One line from the classic — this is the heart of this exploration.',
    lineExplanation: [
      {
        bold: 'Utmost emptiness is not nothingness.',
        rest: '— It is the clear space where the Tao can finally be heard.',
      },
    ],
    answerPrompt: 'When you cannot sit still, what does this line suggest?',
    answerHint:
      'Tap the circle to choose this one. Tap the arrow to see another answer.',
    answers: [
      { text: 'Force your mind to be blank.', right: false },
      { text: 'Fill the pause so it stops bothering you.', right: false },
      {
        text: 'Leave one pause unfilled; stillness is where the Tao does everything.',
        right: true,
      },
    ],
    answerRightLead: 'Yes.',
    answerRightBody: 'Where everything happens.',
    doneBig: 'Sit still. Everything is happening.',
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
