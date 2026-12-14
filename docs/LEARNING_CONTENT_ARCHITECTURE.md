# Taomony Learning Module — Content Architecture

> **Status:** Draft for Review  
> **Version:** 0.1  
> **Last Updated:** 2026-08-08  
> **Role:** Content-layer supplement to `LEARNING_MODULE_SPEC.md`.  
> Defines standards, frameworks, and quality gates for all Learning module content.  
> **If content conflicts with this Architecture, fix the content — not the standards.**

---

## 0. Document Relationship

```
LEARNING_MODULE_SPEC.md          LEARNING_CONTENT_ARCHITECTURE.md
(Product Constitution)           (Content Constitution)
─────────────────────            ─────────────────────────
What the system IS                What goes INTO the system
How it BEHAVES                    How content is CREATED
Technical architecture            Content creation standards
Data schema                       Editorial guidelines
UI rules                          Quality gates
```

This document does not repeat SPEC rules. It defines the content layer that sits on top of the technical architecture defined in the SPEC.

---

## 1. Life Dimension Content Architecture

### 1.1 Design Principle

A Life Dimension is a **navigation category**, not a psychological label.

It exists to help users find their way — not to classify their identity.

### 1.2 Dimension Definition Table

| ID | Name | Purpose | Scope | Example Scenario Types |
|---|---|---|---|---|
| `mind-emotions` | Mind & Emotions | Inner mental and emotional experience | Anxiety, overthinking, fear, inner conflict, emotional turbulence | "I can't stop worrying about..." |
| `relationships` | Relationships | Connection with others | Attachment, family tension, letting go, loneliness in relationship | "I'm holding on too tightly to..." |
| `career-purpose` | Career & Purpose | Work, direction, and meaning | Burnout, feeling behind, lost direction, ambition vs. contentment | "I feel like I'm falling behind..." |
| `money-consumption` | Money & Consumption | Relationship with material resources | Financial anxiety, desire, security, sufficiency vs. excess | "Money is always on my mind..." |
| `modern-life` | Modern Life | Contemporary experience patterns | Digital overwhelm, distraction, speed, disconnection, overstimulation | "I can't seem to focus on..." |
| `self-growth` | Self & Growth | Identity, development, and self-relationship | Self-criticism, acceptance, confidence, transformation, authenticity | "I'm hard on myself about..." |

### 1.3 Dimension Rules

1. **Dimensions are stable.** Add sparingly. A new Dimension means the product's understanding of human experience has meaningfully expanded — not that you thought of a new category.
2. **A Scenario CAN belong to multiple Dimensions.** This is intentional. Real human problems rarely fit one box. "Feeling Behind" touches Career, Mind, and Self simultaneously.
3. **Dimension ≠ Emotion.** "Anger" is not a Dimension. "Anxiety" is not a Dimension (it's a Scenario within Mind & Emotions). Dimensions describe *domains of life*, not *internal states*.
4. **Dimension ↔ Harmony:** Each Dimension represents an area where a person can move toward or away from Harmony. The Dimension itself is neutral — it's the relationship with it that matters.

### 1.4 Dimension Quality Gate

Before adding a new Dimension, ask:

- [ ] Does this cover a domain of human experience not already represented?
- [ ] Can we name at least 3 concrete Scenarios under it?
- [ ] Is it a life domain, not an emotion, not a symptom, not a Tao principle?
- [ ] Would a user recognize this as "an area of my life"?

---

## 2. Scenario Tag Design Standards

### 2.1 What a Scenario IS

A Scenario Tag is:

> **A recognizable modern life situation, described in the user's own inner voice.**

It is the moment a user thinks: *"That's me. That's what I'm experiencing."*

### 2.2 What a Scenario is NOT

| ❌ Wrong Scenario | ✅ Right Scenario | Why |
|---|---|---|
| "Non-attachment" | "Attachment" | Non-attachment is a Tao principle, not a life situation |
| "Wu Wei Practice" | "Overthinking" | Wu Wei is a concept; overthinking is the experience |
| "Contentment" | "Feeling Behind" | Contentment is the wisdom response, not the problem |
| "Anxiety Disorder" | "Anxiety" | No clinical labels; this is lived experience, not diagnosis |
| "Chapter 46" | "Financial Anxiety" | Chapter is a reference, never a Scenario |

### 2.3 Scenario Definition Framework

Every Scenario must answer:

```
┌─────────────────────────────────────────┐
│ SCENARIO DEFINITION                     │
├─────────────────────────────────────────┤
│ 1. SITUATION                            │
│    What is the user experiencing?       │
│    (concrete, specific, recognizable)   │
│                                         │
│ 2. INNER VOICE                          │
│    How does the user describe it        │
│    to themselves?                       │
│    (first-person, honest, unpolished)   │
│                                         │
│ 3. SUFFERING PATTERN                    │
│    What is the underlying pattern       │
│    causing difficulty?                  │
│    (the Tao diagnosis, not the symptom) │
│                                         │
│ 4. TAO ENTRY POINT                      │
│    Which Tao principle naturally        │
│    speaks to this situation?            │
│    (the bridge — not the full Journey)  │
└─────────────────────────────────────────┘
```

### 2.4 Scenario Naming Rules

1. **Use the user's language, not Tao terminology.** "Feeling Behind" not "Non-comparison."
2. **Keep it short.** 1-3 words maximum.
3. **Make it recognizable.** A user should know within 2 seconds whether this is their situation.
4. **Avoid clinical/psychological labels.** No "Generalized Anxiety Disorder." Say "Anxiety" — the lived experience.

### 2.5 Scenario Description Rules

The `descriptionEn` field must be:

- **First-person** — "I feel..." not "The user feels..."
- **Present tense** — the experience is alive, not historical
- **Specific enough to recognize** — but general enough to include
- **Vulnerable but not dramatic** — honest, not performative
- **No Tao leakage** — the description must not hint at the solution

Example (correct):
> "I feel like everyone around me is progressing faster than I am. Their careers, relationships, and achievements seem ahead of mine."

Example (incorrect):
> "I compare myself to others and need to learn the Tao principle of contentment."

### 2.6 Scenario Lifecycle

```
Proposed ──→ Draft ──→ Reviewed ──→ Published ──→ Retired
```

- **Proposed:** Idea submitted with Situation + Inner Voice
- **Draft:** Full definition written, awaiting editorial review
- **Reviewed:** Passed quality gate, ready for content creation
- **Published:** Live in the system with complete content chain
- **Retired:** No longer actively surfaced (preserved for archive integrity)

A Scenario should never be deleted once published — it may be referenced by archived Journeys.

### 2.7 Scenario Quality Gate

Before publishing a Scenario:

- [ ] Is it a real human situation, not a Tao concept?
- [ ] Would someone recognize themselves in the description?
- [ ] Does the description use first-person, present-tense language?
- [ ] Is there NO Tao terminology in the title or description?
- [ ] Does it belong to the right Dimension(s)?
- [ ] Is the suffering pattern correctly identified?
- [ ] Is there a clear Tao entry point?

---

## 3. Tao Perspective Creation Framework

> **This is the most important content standard in the Learning module.**
>
> Tao Perspective is the moment of transformation — where a user's way of seeing shifts.
> If the Perspective is weak, the entire Journey is hollow.
> If the Perspective is preachy, the user feels managed rather than understood.

### 3.1 What Tao Perspective IS

Tao Perspective is:

> **A new way of seeing the same situation — offered through Tao wisdom, in accessible modern language, without advice or prescription.**

It is:
- An invitation to see differently
- Rooted in Tao philosophy
- Written for a modern person who may never have read the Tao Te Ching
- Brief enough to hold in mind (3-6 sentences)

It is NOT:
- A summary of a Tao Te Ching chapter
- Life advice ("You should...")
- A therapy session
- An academic explanation
- A solution to the problem

### 3.2 The Perspective Arc

Every Tao Perspective follows this structure:

```
┌──────────────────────────────────────────────┐
│ TAO PERSPECTIVE ARC                          │
├──────────────────────────────────────────────┤
│                                              │
│  1. CURRENT PERCEPTION                       │
│     Name what the user is experiencing.      │
│     Validate without agreeing.               │
│     "You may feel..."                        │
│                                              │
│  2. TAO PERSPECTIVE SHIFT                    │
│     Offer a different way of seeing.         │
│     Root it in Tao wisdom.                   │
│     "The Tao reminds us that..."             │
│                                              │
│  3. POSSIBLE INNER TRANSFORMATION            │
│     What becomes possible with this shift?   │
│     Not a prescription — an invitation.      │
│     "What if..." or "The question is not..." │
│                                              │
└──────────────────────────────────────────────┘
```

### 3.3 Perspective Example (Annotated)

**Scenario:** Feeling Behind

---

**[1. CURRENT PERCEPTION]**

> You may not be suffering because your life lacks progress.

*Names the experience. Validates: "You may not be suffering because..." — this is not judgment, it's reframing.*

> You may be suffering because you measure your life through another person's timeline.

*Identifies the hidden pattern. The user thought the problem was "being behind"; the Perspective reveals the real issue is "measuring through another's timeline."*

---

**[2. TAO PERSPECTIVE SHIFT]**

> The Tao reminds us that every being follows its own natural path. The pine grows tall; the bamboo bends with the wind. Neither is ahead. Neither is behind.

*Roots the shift in Tao wisdom. Uses nature imagery — a core Tao device. No chapter citation yet (that comes later in Tao Mapping). The shift is visceral, not intellectual.*

---

**[3. POSSIBLE INNER TRANSFORMATION]**

> The question is not: "Am I ahead or behind?"
> The question is: "Am I moving in harmony with my own nature?"

*Closes with an invitation. Not "You should move in harmony." The question format leaves the answer to the user. This is exploration, not instruction.*

---

### 3.4 Perspective Writing Rules

1. **Never explain the Tao Te Ching.** The Perspective is about life, not about a text.
2. **Use "may" and "perhaps"** — not "is" and "must." Invitation, not declaration.
3. **Nature imagery when natural.** Trees, water, wind — these are Tao's native language.
4. **No chapter numbers.** That's Tao Mapping's job.
5. **No advice.** "You should..." kills the exploration.
6. **End with a question or an opening.** Leave space for the user to enter.
7. **3-6 sentences.** If it takes more, you're explaining, not shifting.

### 3.5 Perspective Quality Gate

Before approving a Perspective:

- [ ] Does it name the current perception without judgment?
- [ ] Does it offer a genuine shift in viewpoint (not just comfort)?
- [ ] Is it rooted in actual Tao wisdom (not generic positivity)?
- [ ] Does it use accessible modern language?
- [ ] Is it 3-6 sentences?
- [ ] Does it end with an opening, not a closure?
- [ ] Are there NO chapter numbers, NO advice, NO "you should"?

### 3.6 Counter-Examples

**Wrong — Explaining a chapter:**
> "Chapter 46 of the Tao Te Ching teaches us about contentment. Lao Tzu says that knowing when you have enough is true wealth. This means we should be satisfied with what we have."

*Why wrong: Starts with the chapter. Explains the text. Gives advice ("we should"). No personal entry point.*

**Wrong — Life advice:**
> "You need to stop comparing yourself to others. Everyone has their own journey and you should focus on your own path. Comparison is the thief of joy."

*Why wrong: Pure advice. No Tao wisdom. Cliché, not insight.*

**Wrong — Therapy mode:**
> "Your feeling of being behind may stem from early childhood experiences of conditional love. Let's explore how your attachment style affects your self-worth."

*Why wrong: Clinical/psychological framing. This is not Taomony's domain.*

---

## 4. Tao Mapping Data Standards

### 4.1 Role of Tao Mapping

Tao Mapping links a Scenario to specific Tao Te Ching passages.

Its purpose is:
- **Authenticity:** Ground the content in real Tao wisdom
- **Depth:** Give users access to the source
- **Credibility:** Show that the Perspective is not invented — it has roots

Its purpose is NOT:
- To teach the Tao Te Ching
- To create a chapter reading path
- To accumulate references for their own sake

### 4.2 Mapping Selection Criteria

A chapter qualifies for mapping when:

1. **The chapter speaks to the Scenario's human question** — not just the same general theme
2. **The excerpt adds something the Perspective alone cannot convey** — the original voice of the Tao
3. **The principle is clear enough to be meaningful without scholarly explanation**

A chapter does NOT qualify when:
- It vaguely touches the same topic
- It requires extensive interpretation to connect
- You're adding it because "more chapters = more authority"

### 4.3 The Mapping Chain

Every Tao Mapping must articulate:

```
┌────────────────────────────────────┐
│ MAPPING CHAIN                     │
├────────────────────────────────────┤
│                                    │
│  SCENARIO                          │
│  Feeling Behind                    │
│         ↓                          │
│  HUMAN QUESTION                    │
│  "How do I know if I'm on the     │
│   right path?"                     │
│         ↓                          │
│  TAO PRINCIPLE                     │
│  Contentment (知足)                 │
│         ↓                          │
│  CHAPTER REFERENCE                 │
│  Chapter 46                        │
│  "Knowing contentment is true     │
│   wealth."                         │
│                                    │
└────────────────────────────────────┘
```

The chain is hierarchical: each step justifies the next. You don't start with a chapter and find a Scenario — you start with a human question and find the chapter that speaks to it.

### 4.4 Mapping Rules

1. **Minimum 1, maximum 3 mappings per Scenario.** Quality over quantity.
2. **Each mapping must have a distinct Tao Principle.** Don't map two chapters to the same principle for the same Scenario.
3. **The excerpt must stand alone.** If a user reads only the excerpt (not the full chapter), it should still be meaningful.
4. **Chapter number is a label, not a hierarchy.** Chapter 1 is not "more important" than Chapter 81.
5. **Both principle and excerpt are required.** Principle gives the concept; excerpt gives the voice.

### 4.5 Mapping Quality Gate

Before approving a mapping:

- [ ] Does it start from the human question, not the chapter?
- [ ] Is the principle genuinely relevant to this Scenario?
- [ ] Does the excerpt convey meaning without full chapter context?
- [ ] Is this mapping additive (not redundant with other mappings for this Scenario)?
- [ ] Would removing this mapping weaken the user's understanding?

---

## 5. Tao Journey Content Standards

> **This is the core deliverable of Phase 1.5.**
>
> A Tao Journey is where understanding becomes experience.
> The quality of a Journey determines whether a user's exploration is transformative or forgettable.

### 5.1 Journey Anatomy

Every Tao Journey consists of:

```
┌─────────────────────────────────────────────┐
│ TAO JOURNEY ANATOMY                         │
├─────────────────────────────────────────────┤
│                                             │
│  JOURNEY TITLE                              │
│  A name that captures the exploration       │
│  spirit, not the problem.                   │
│                                             │
│  JOURNEY INTENTION                          │
│  What this Journey invites the user         │
│  to explore. Not what it "teaches."         │
│                                             │
│  INTRODUCTION                               │
│  A brief welcoming message that sets        │
│  the context without prescribing outcomes.  │
│                                             │
│  EXPLORATIONS (typically 3-5)               │
│  Each: title, invitation, purpose,          │
│  duration hint                             │
│                                             │
│  CLOSING REFLECTION (3 questions)           │
│  Questions that invite integration          │
│  without evaluating performance.            │
│                                             │
└─────────────────────────────────────────────┘
```

### 5.2 Journey Title Rules

A good Journey title:

- Captures the **movement** of the exploration ("Returning to Your Own Path")
- Uses **active, inviting language** ("Flow with Uncertainty" not "Uncertainty Management")
- Feels like an **invitation, not a course name**

A bad Journey title:

- Describes the problem ("Overcoming Comparison")
- Sounds clinical ("Cognitive Restructuring for Social Comparison")
- Is a Tao concept without context ("Wu Wei")

### 5.3 Journey Intention

The Intention is an internal content design field. It is NOT displayed to users.

Its purpose is to keep the content creator aligned with why this Journey exists.

Format:
> "This Journey invites the user to explore [specific aspect of the human experience] through [Tao principle/practice], so that [possible transformation]."

Example:
> "This Journey invites the user to explore their relationship with comparison through the Tao principle of contentment, so that they may discover what 'enough' means on their own terms."

### 5.4 Introduction Rules

The Introduction (displayed to the user at the top of JourneyView):

- **2-4 sentences.**
- **Set the tone, not the agenda.**
- **No learning objectives. No expected outcomes.**
- **Welcome the user into the exploration space.**

Example:
> "A 7-day exploration of releasing comparison and returning to your own natural rhythm. There is no right way to move through these explorations — follow what feels alive to you."

### 5.5 Exploration vs. Task

This is the most important distinction in Journey content creation.

| Task | Exploration |
|---|---|
| "Meditate for 10 minutes" | "Sit quietly. Notice what pulls your attention away. Do not fight it — just notice." |
| "Write down 3 things you're grateful for" | "Write down three things already complete in your life. Experience them as enough." |
| "Delete social media apps" | "Reduce one source of unnecessary comparison. Notice what space opens up." |
| "Complete the daily reflection" | "At the end of the day, ask yourself: when did I feel most aligned with my own nature?" |
| Checkbox: Done / Not Done | Status: Explored / Partially Explored / Continue Exploring |

An Exploration is:

- **An invitation to notice** — not a command to perform
- **Open-ended in outcome** — the user defines what happened
- **Rooted in awareness** — the practice is seeing, not doing
- **Judge-free** — there is no "did it right" or "did it wrong"

An Exploration is NOT:

- A measurable action
- Something you can "fail"
- Prescribed in detail (exact duration, exact method)
- Evaluated by completion

### 5.6 Exploration Structure

Each Exploration has these fields:

```
┌─────────────────────────────────────┐
│ EXPLORATION CARD                    │
├─────────────────────────────────────┤
│ ORDER                               │
│ Sequence number (1, 2, 3...)        │
│ NOT a progress marker.              │
│ Suggests a natural flow, not a      │
│ requirement.                        │
│                                     │
│ TITLE                               │
│ Short, active, invitational.        │
│ 2-4 words.                          │
│ "Observe Comparison"                │
│                                     │
│ DESCRIPTION                         │
│ What the user is invited to notice  │
│ or try. 1-3 sentences.              │
│ Uses "Notice..." / "Try..." /       │
│ "Explore..." / "Ask yourself..."    │
│                                     │
│ PURPOSE                             │
│ Why this exploration matters.       │
│ Internal to the content — helps     │
│ the user understand the intention.  │
│ "Develop awareness of..."           │
│                                     │
│ DURATION HINT                       │
│ Suggested timeframe.                │
│ "Day 1-2" / "Throughout the week"   │
│ Informational, not prescriptive.    │
│ Not a deadline.                     │
└─────────────────────────────────────┘
```

### 5.7 Exploration Arc

Explorations within a Journey should follow a natural progression:

```
AWARENESS   →  OBSERVATION  →  PRACTICE  →  INTEGRATION

"Notice     →  "See the     →  "Try a     →  "What has
that this    pattern         new way       changed in
pattern      without         of relating   your
exists"      judgment"       to it"        understanding?"
```

Not every Journey needs exactly 4 explorations mapping to each stage. But the overall movement should be:
- **Early:** Recognizing the pattern
- **Middle:** Engaging with it differently
- **Late:** Integrating the shift

### 5.8 Closing Reflection Questions

3 questions per Journey.

Rules:

1. **Open-ended.** Cannot be answered with yes/no.
2. **About the user's experience** — not about "what Tao teaches."
3. **Invite looking back** — "What did I discover..." not "What will I do..."
4. **One question per dimension of insight** — don't ask the same thing three ways.

Pattern:
```
Q1: What did I discover about [the pattern]?
Q2: What changed when I [the practice]?
Q3: How can [the insight] continue in my life?
```

### 5.9 Journey Quality Gate

Before publishing a Journey:

- [ ] Does the title invite exploration (not describe a problem)?
- [ ] Is the Intention clear and internally documented?
- [ ] Does the Introduction welcome without prescribing?
- [ ] Are all Explorations invitation-based (not task-based)?
- [ ] Is there a natural arc from awareness to integration?
- [ ] Do Closing Reflections invite insight (not measure success)?
- [ ] Is there ZERO language from the prohibited list (SPEC §1.4)?
- [ ] If a user does only 2 of 5 explorations, is the Journey still valuable?

---

## 6. Reflection Design Standards

### 6.1 Purpose of Reflection

Reflection is:

> **The user's personal record of what they experienced, what shifted, and what remains alive.**

It is NOT:
- An evaluation of Journey quality
- A measure of user engagement
- A completion certificate
- Data for content optimization

### 6.2 The Three Statuses

```
EXPLORED              "I engaged with this exploration."
PARTIALLY EXPLORED    "I engaged to some degree."
CONTINUE EXPLORING    "This is still alive for me."
```

Design rationale:

| Status | When to Use |
|---|---|
| Explored | The user genuinely spent time with this exploration and feels a sense of completion with it. |
| Partially Explored | The user engaged but the exploration feels unfinished — not failed, just partially touched. |
| Continue Exploring | The exploration opened something that the user wants to keep alive. It's not done — it's ongoing. |

### 6.3 Prohibited Reflection Language

Never use:
- ❌ Completed / Incomplete
- ❌ Passed / Failed
- ❌ Done / Not Done
- ❌ Achieved / Missed
- ❌ Score / Grade / Rating

The three statuses above are the ONLY options. Do not add a fourth.

### 6.4 Closing Reflection Questions Design

Displayed during Reflection, these questions:

- Are the same questions previewed in JourneyView
- Serve as prompts, not requirements
- The user can write a personal reflection text (free-form, optional)
- The personal reflection is ALWAYS private (SPEC §8.4)

### 6.5 Reflection Privacy

Reflection data belongs to the user. It:
- Is stored privately
- Is never shared with other users
- Is never used for content optimization
- Is never displayed in any public context
- Can only be viewed by the user who created it

---

## 7. Content Chain Integrity

### 7.1 The Complete Chain

Every published Scenario must have the complete content chain:

```
Scenario Definition
        │
        ├── Tao Perspective (1)
        ├── Tao Mapping (1-3)
        ├── Tao Journey (1 primary)
        │       ├── Explorations (3-5)
        │       └── Closing Reflection (3)
        └── Quality Gates (all passed)
```

A Scenario is not "published" until every link in this chain exists.

### 7.2 The Golden Sample Standard

Phase 1 aims to produce **Golden Samples** — complete content chains that set the quality bar for all future content.

A Golden Sample:
- Passes every Quality Gate in this document
- Feels like a coherent, transformative experience end-to-end
- Could be shown to a new content creator as "this is what we mean"

### 7.3 Content Review Checklist

Before marking any content as "Ready for Publishing":

```
□ Scenario Quality Gate (§2.7)         PASS / FAIL
□ Perspective Quality Gate (§3.5)      PASS / FAIL
□ Mapping Quality Gate (§4.5)          PASS / FAIL
□ Journey Quality Gate (§5.9)          PASS / FAIL
□ Language Prohibitions (SPEC §1.4)    PASS / FAIL
□ Complete Chain Integrity (§7.1)      PASS / FAIL
```

All must be PASS. One FAIL blocks publishing.

---

## 8. Phase 1 Content Roadmap

### 8.1 Scope

Phase 1 does NOT aim to fill all 6 Dimensions with exhaustive Scenario coverage.

Phase 1 aims to produce:

> **8-10 Golden Sample Scenarios with complete content chains, distributed across all 6 Dimensions, demonstrating the full range of what Tao Journey can be.**

### 8.2 Target Distribution

| Dimension | Target Scenarios | Notes |
|---|---|---|
| Mind & Emotions | 2-3 | Core use case; anxiety + overthinking are primary entry points |
| Relationships | 1-2 | Attachment is the primary Scenario |
| Career & Purpose | 1-2 | Feeling Behind is the primary Scenario; burnout as secondary |
| Money & Consumption | 1 | Financial Anxiety |
| Modern Life | 1 | Digital Distraction |
| Self & Growth | 1-2 | Self-Acceptance is the primary Scenario |

### 8.3 Existing Scenarios Audit

Current mock data contains 8 Scenarios. Each needs to be audited against this Content Architecture:

| Scenario | Has Perspective? | Has Mapping? | Has Journey? | Golden Sample Ready? |
|---|---|---|---|---|
| Anxiety | ✅ Draft | ✅ (2 mappings) | ✅ "Flow with Uncertainty" | Needs review |
| Overthinking | ✅ Draft | ✅ (1 mapping) | ✅ "Quiet the Mind" | Needs review |
| Attachment | ✅ Draft | ✅ (2 mappings) | ✅ "The Art of Letting Go" | Needs review |
| Feeling Behind | ✅ Draft | ✅ (2 mappings) | ✅ "Returning to Your Own Path" | Needs review |
| Burnout | ✅ Draft | ✅ (1 mapping) | ✅ "Restore Your Spirit" | Needs review |
| Financial Anxiety | ✅ Draft | ✅ (2 mappings) | ✅ "Enough is Wealth" | Needs review |
| Digital Distraction | ✅ Draft | ✅ (1 mapping) | ✅ "Return to Presence" | Needs review |
| Self-Acceptance | ✅ Draft | ✅ (1 mapping) | ✅ "Embrace Your Nature" | Needs review |

### 8.4 Phase 1 Content Creation Sequence

```
Phase 1.5a — Content Architecture Approval
    └── THIS DOCUMENT — structural framework approved

Phase 1.5b — Golden Sample Creation
    └── Select 1 Scenario → audit against all Quality Gates
        → refine until it passes every gate → this is the Golden Sample

Phase 1.5c — Full Audit
    └── Audit all 8 existing Scenarios against Golden Sample standard
        → identify gaps → fill gaps → re-audit

Phase 1.5d — Content Freeze
    └── All 8 Scenarios pass all Quality Gates
        → Content Architecture validated
        → Ready for Phase 2 (Supabase migration)
```

### 8.5 Success Criteria

Phase 1.5 is complete when:

1. ✅ Content Architecture document is approved
2. ✅ At least 1 Golden Sample passes every Quality Gate
3. ✅ All 8 existing Scenarios pass full Content Review Checklist (§7.3)
4. ✅ A new content creator could follow this document and produce a Scenario that meets standards
5. ✅ No prohibited language exists in any user-facing content

The measure is NOT "how many Scenarios." The measure is:

> **Would a single complete Journey — from Scenario to Reflection — convince someone that Taomony understands their life and offers genuine wisdom?**

---

## 9. Content Version Management

### 9.1 The Versioning Principle

> **A user's closed Journey is a historical record — not a live document.**

Content will evolve. Perspectives will be refined. Journeys will be redesigned. New Tao Mappings will be discovered.

But a Journey that a user closed in 2026 must remain exactly as they experienced it. Their archive is personal history, not a content subscription.

### 9.2 What Gets Versioned

| Content Entity | Versioned? | Reason |
|---|---|---|
| Scenario Tag | Yes | Description may be refined for clarity |
| Tao Perspective | Yes | The most likely content to evolve with editorial insight |
| Tao Journey | Yes | Explorations may be redesigned based on user patterns |
| Tao Mapping | Yes | New chapters may be linked; existing links may be refined |

### 9.3 Snapshot at Journey Start

When a user clicks "Begin Journey," the system captures a snapshot of all content at that moment:

```json
{
  "journeyId": "returning-to-your-own-path",
  "startedAt": "2026-08-08T...",
  "contentSnapshot": {
    "scenarioVersion": 1,
    "perspectiveVersion": 1,
    "journeyVersion": 1,
    "mappingsVersion": [1, 1]
  }
}
```

This snapshot is stored with the `user_journeys` record. When the user views their archive, the system can optionally display the content as it was at the time of their exploration.

### 9.4 Version Lifecycle

```
Content Published (v1)
        │
        ├── User A starts Journey → snapshot v1
        │
        ├── Content updated to v2
        │
        ├── User B starts Journey → snapshot v2
        │
        └── User A views archive → sees v1 (their experience)
```

### 9.5 Phase 1 Implementation

Phase 1 does NOT require full versioning infrastructure. The constraint is:

1. **Never overwrite existing content fields in learningMock.js.** When refining a Perspective, add the new version as a comment or separate entry — do not delete the original until it has been approved as a replacement.
2. **When a Golden Sample is finalized**, the mock data is "frozen" as v1. Future edits become v2.
3. **Phase 2 (Supabase):** Add `version` columns to content tables. Implement snapshot-on-start in `beginJourney()`.

### 9.6 Content Integrity After Versioning

The Content Chain rule (§7.1) extends to versioning:

- A Scenario v1 + Perspective v1 + Journey v1 + Mapping v1 = a coherent published unit
- A Scenario v2 + Perspective v1 = **invalid** — all links in the chain must share the same version

When content is updated:
- If Perspective changes, the Journey MUST be reviewed for consistency
- If Mapping changes, the Perspective MUST be reviewed to ensure the new chapter still fits
- Breaking the chain requires a full re-audit (§7.3)

---

## Appendix A: Content Templates

### A.1 Scenario Definition Template

```markdown
## Scenario: [Title]

**Dimension(s):** [dimension-ids]

**Situation:**
[1-2 sentences describing the concrete life situation]

**Inner Voice:**
[First-person description — what the user says to themselves]

**Suffering Pattern:**
[The underlying Tao diagnosis — what's really causing the difficulty]

**Tao Entry Point:**
[Which principle naturally addresses this — the bridge]
```

### A.2 Tao Perspective Template

```markdown
## Perspective: [Scenario Title]

**Current Perception:**
[Name what the user is experiencing. Validate.]

**Tao Perspective Shift:**
[Offer a different way of seeing, rooted in Tao wisdom.]

**Possible Inner Transformation:**
[What becomes possible? End with an opening, not a closure.]
```

### A.3 Tao Mapping Template

```markdown
## Mapping: [Scenario Title] → [Tao Principle]

**Scenario:** [scenario-id]

**Human Question:**
[What the person is really asking]

**Tao Principle (EN):** [principle name]
**Tao Principle (ZH):** [principle in Chinese]

**Chapter:** [number]

**Excerpt (EN):** "[excerpt]"

**Connection:**
[1 sentence explaining why this chapter speaks to this question]
```

### A.4 Tao Journey Template

```markdown
## Journey: [Title]

**Scenario:** [scenario-id]
**Duration:** [N] days

**Intention (internal):**
[What this Journey invites the user to explore]

**Introduction (user-facing):**
[2-4 sentence welcoming message]

**Explorations:**

### Exploration 1: [Title]
- **Description:** [What to notice/try]
- **Purpose:** [Why this matters]
- **Duration Hint:** [Suggested timeframe]

### Exploration 2: [Title]
...

**Closing Reflection:**
1. [What did I discover about...?]
2. [What changed when...?]
3. [How can... continue?]
```

---

## Appendix B: Language Quick Reference

### Permitted Terms

| Context | Use |
|---|---|
| Journey state | Exploring, Exploration Closed, Exploration Expired |
| Content type | Exploration, Practice |
| User action | Notice, Observe, Explore, Discover, Reflect, Invite |
| Status | Explored, Partially Explored, Continue Exploring |
| Outcome | Insight, Understanding, Shift, Awareness, Integration |
| Structure | Journey, Path, Way, Cycle, Arc |

### Prohibited Terms (from SPEC §1.4)

| Never Use | Because |
|---|---|
| Task | Implies obligation and completion |
| Progress | Implies measurement and comparison |
| Score / Points | Implies evaluation |
| Achievement / Badge | Implies gamification |
| Ranking / Leaderboard | Implies competition |
| Completion Rate / Percentage | Implies quantification |
| Failed / Missed / Skipped | Implies judgment |
| Streak | Implies pressure to maintain |
| Check-in | Implies mechanistic tracking |
| Day X of Y | Implies countdown / deadline |
| Complete / Completed | Implies finality and evaluation |

---

> **End of Taomony Learning Content Architecture**  
> **This document governs all content creation for the Learning module.**  
> **Submit for review before entering Phase 1.5b (Golden Sample Creation).**
