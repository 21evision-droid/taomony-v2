# Learning Content Review Status

> **Purpose:** Track content audit and language review status for all Learning module Scenarios.
> **Updated:** 2026-08-18
> **Reference:** `LEARNING_CONTENT_ARCHITECTURE.md` §7.3 (Content Review Checklist)

---

## Current Status Summary — Phase 1.5b ✅

**8/8 Scenarios Published.**

| 状态 | Scenario |
|---|---|
| **Published**（保持） | Feeling Behind（Golden Sample） |
| **Published**（审核 → 集成 → 工程验证后进入） | Anxiety、Overthinking、Attachment、Burnout、Financial Anxiety、Digital Distraction、Self-Acceptance |

- Scenario 数量 = **8**
- Journey 数量 = **8**
- Mapping 数量 = **12**

所有 8 个 Scenario 均已通过 Quality Gates、完成 ChatGPT 英文审核、集成进 `learningMock.js`（v3），并经 Phase 1.5b 工程一致性验证（version / contentVersions / content chain / duration / 4-exploration / rendering / build）。Feeling Behind 作为 Golden Sample 一直保持 Published。

---

## Status Definitions

| Status | Meaning |
|---|---|
| **Not Started** | Content has not been audited against Content Architecture |
| **Draft** | Content structure reviewed; English text needs language review |
| **Review Required** | English draft exists; awaiting ChatGPT language review |
| **Approved** | Language review passed; ready for integration |
| **Published** | Integrated into code; live in the system |
| **Retired** | No longer actively surfaced (preserved for archive) |

---

## Golden Sample

| # | Scenario | Structure Design | English Review | Content Chain | Status |
|---|---|---|---|---|---|
| 1 | Feeling Behind | ✅ Complete | ✅ Approved | ✅ Integrated | **Published** |

---

## Full Scenario Audit

| # | Scenario | Perspective | Mapping | Journey | Reflection | Status |
|---|---|---|---|---|---|---|
| 1 | Anxiety | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 2 | Overthinking | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 3 | Attachment | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 4 | Feeling Behind | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 5 | Burnout | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 6 | Financial Anxiety | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 7 | Digital Distraction | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |
| 8 | Self-Acceptance | ✅ Approved | ✅ Complete | ✅ Approved | ✅ Good | **Published** |

---

## Quality Gate Checklist

Each Scenario must pass all gates before status moves to Published.

### Feeling Behind ✅ (Golden Sample)

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | First-person, present tense, no Tao leakage |
| Perspective Quality Gate (§3.5) | ✅ | 3-paragraph arc: Perception → Shift → Transformation |
| Mapping Quality Gate (§4.5) | ✅ | 2 mappings; humanQuestion + connection filled |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations, invitation-based, closing reflection set |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms in approved content |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete |

---

### Anxiety — `flow-with-uncertainty`

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | "You may find yourself worrying about what has not happened yet..." — recognizable, present tense, no Tao leakage. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full arc: Current Perception ("trying to make the future certain before it arrives") → Tao Shift ("Water does not need to know the shape of every stone...") → Inner Transformation ("What might become possible when the unknown no longer has to be solved..."). Water/flow imagery preserved. No "we"/"our" language. |
| Mapping Quality Gate (§4.5) | ✅ | 2 mappings (Stillness/Ch.16, Acceptance/Ch.22). Both humanQuestion + connection filled. |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Awareness → Observation → Practice → Integration). Title "Moving with Uncertainty" replaces "Flow with Uncertainty." All invitation-based language. Intention filled. |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. No "we"/"our." No commands. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2
- Journey title: "Flow with Uncertainty" → "Moving with Uncertainty"
- Perspective: full rewrite (v1 → v2) — water imagery preserved, pronoun consistency fixed
- Journey: 3→4 explorations; all content replaced; intention filled
- Mappings: humanQuestion + connection filled for both; both version 1 → 2
- contentVersions: { perspective: 2, journey: 2 }

---

### Overthinking — `quiet-the-mind`

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | "You may find yourself returning to the same thought again and again..." — recognizable, present tense, no Tao leakage. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full arc: Current Perception ("thinking has become a way of trying to make uncertainty disappear") → Tao Shift ("clarity does not always come from adding more... Like water becoming clear") → Inner Transformation ("What happens when I allow this question to remain unanswered..."). No chapter citation. Ends with invitation. |
| Mapping Quality Gate (§4.5) | ✅ | 1 mapping (Non-doing/Ch.48). humanQuestion + connection filled. Minimum met (§4.4). |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Awareness → Observation → Practice → Integration). Invitation-based language. No commands. Intention filled. Introduction welcomes without prescribing. |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. Language is invitational, not prescriptive. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2
- Perspective: full rewrite (v1 → v2)
- Journey: 3→4 explorations; titles, descriptions, purposes, introduction, reflection all replaced; intention filled (was empty)
- Mapping: humanQuestion + connection filled; version 1 → 2
- contentVersions: { perspective: 2, journey: 2 }

---

### Attachment — `the-art-of-letting-go`

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | "Sometimes a person, relationship, or part of your life can become so important..." — recognizable, present tense, no Tao-leaning diagnosis. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full arc: Current Perception ("something you value has become tied to your sense of being whole") → Tao Shift ("A tree grows from the earth without possessing the ground...") → Inner Transformation ("Can something remain meaningful without needing to become something I must hold?"). No Tao quote opening. No declarative ending. |
| Mapping Quality Gate (§4.5) | ✅ | 2 mappings (Moderation/Ch.9, Non-attachment/Ch.44). Both humanQuestion + connection filled. |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Awareness → Observation → Practice → Integration). Title "Holding Without Holding On" replaces "The Art of Letting Go." Duration adjusted 14→7 days to match exploration density. All invitation-based language. Intention filled. |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. No Tao quote in Perspective. No "we." No commands. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2 — Tao-diagnosis removed ("the tighter I hold, the more I suffer")
- Journey title: "The Art of Letting Go" → "Holding Without Holding On"
- Journey duration: 14 days → 7 days (matched to approved content)
- Perspective: full rewrite (v1 → v2) — no longer opens with Tao quote, no declarative ending
- Journey: 3→4 explorations; all content replaced; intention filled
- Mappings: humanQuestion + connection filled for both; both version 1 → 2
- contentVersions: { perspective: 2, journey: 2 }

---

### Burnout — `restore-your-spirit`

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | "You may feel exhausted in a way that rest does not immediately explain..." — recognizable, present tense, no Tao leakage. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full arc: Current Perception ("When effort continues without enough space to recover...") → Tao Shift ("A bow cannot remain stretched indefinitely...") → Inner Transformation ("What kind of rhythm allows me to remain fully present..."). No "solution" framing. Ends with invitation. |
| Mapping Quality Gate (§4.5) | ✅ | 1 mapping (Stillness/Ch.15). humanQuestion + connection filled. |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Awareness → Observation → Practice → Integration). Title "Returning to Your Natural Rhythm" replaces "Restore Your Spirit." 14-day format with sufficient density. All invitation-based language. Intention filled. |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. No "solution," no commands. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2
- Journey title: "Restore Your Spirit" → "Returning to Your Natural Rhythm"
- Perspective: full rewrite (v1 → v2)
- Journey: 3→4 explorations; all content replaced; intention filled
- Mapping: humanQuestion + connection filled; version 1 → 2
- contentVersions: { perspective: 2, journey: 2 }

---

### Financial Anxiety — `enough-is-wealth`

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | "Money can occupy the mind even when nothing specific is happening..." — recognizable, present tense, no Tao leakage. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full arc: Current Perception ("When the measure keeps moving, more can become difficult to distinguish from sufficient...") → Tao Shift ("Contentment is not a refusal of ambition or a denial of material reality...") → Inner Transformation ("What does enough mean when I define it from within my own life..."). No chapter citation. User experience first. |
| Mapping Quality Gate (§4.5) | ✅ | 2 mappings. Contentment/Ch.46 + Simplicity/Ch.80 (principle updated from "Non-striving"). Both humanQuestion + connection filled. |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Awareness → Observation → Practice → Integration). Title "Discovering Enough" replaces "Enough is Wealth." All invitation-based language. Intention filled. Introduction explicitly says "There is no financial answer this Journey is asking you to reach." |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. No chapter citation in user-facing text. No explanation of Tao teachings. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2
- Journey title: "Enough is Wealth" → "Discovering Enough"
- Perspective: full rewrite (v1 → v2) — no longer starts with chapter citation
- Journey: 3→4 explorations; all content replaced; intention filled
- Mappings: humanQuestion + connection filled for both; map-financial-wuwei principle changed "Non-striving" → "Simplicity"; both version 1 → 2
- contentVersions: { perspective: 2, journey: 2 }

---

---
## Batch 2-B — Approved + Integrated → Published ✅

> **Status:** ChatGPT English Content Review passed; integrated into learningMock.js (v2).  
> **Scenarios:** Digital Distraction, Self-Acceptance  
> **Duration decision:** Self-Acceptance kept at 14 days — resolved during review.

---

### Digital Distraction — `return-to-presence`

**Content Areas Required from ChatGPT (final review must supply all):**

| # | Content Area | Current State | Required |
|---|---|---|---|
| 1 | Scenario Description | v1 present | Final approved copy |
| 2 | Tao Perspective (3-part arc) | v1 present — needs rewrite | 3 paragraphs: user experience → Tao shift → open invitation (no "The Tao says," no chapter citation, no "we/us") |
| 3 | Journey Title | "Return to Presence" | Final approved title |
| 4 | Duration | 7 days | Confirm 7 days |
| 5 | Intention | `[EMPTY]` | Author |
| 6 | Introduction | v1 single sentence | Welcoming paragraph |
| 7 | Explorations | 3 present | 4 (add Integration) |
| 8 | Reflection questions | 3 present | Final approved set |
| 9 | humanQuestion | `[EMPTY]` | Author |
| 10 | connection | `[EMPTY]` | Author |

**What works:**
- Scenario description is the strongest in Batch 2 — visceral, universally recognizable ("I reach for my phone without thinking")
- Journey arc concept is sound (Notice the Reach → Create Space → Choose One Signal)
- Reflection questions are open-ended and clean
- Chapter 12 (Simplicity / "five colors blind the eye") is the right mapping

**What needs ChatGPT revision:**

1. **Perspective — needs rewrite:**
   - Paragraph 1 opens with direct Tao quote ("The Tao says: 'The five colors blind the eye...'") — violates §3.4 Rule 4
   - Must start with user's experience of digital overwhelm
   - Paragraph 3 is a statement about Tao ("The Tao invites us to..."), not an opening for the user — missing the invitation/question ending
   - "we"/"us" language throughout ("we face," "us")

2. **Journey Introduction — single sentence, needs welcoming paragraph**

3. **Journey explorations — needs 4th exploration (Observation stage):**
   - Exploration 2: "Designate one time or place" — command language
   - Exploration 3: "Turn off everything else" — direct command
   - Purpose #2: "Experience life without digital mediation" — anticipates outcome
   - Purpose #3: "Reclaim agency over your attention" — outcome-claiming

4. **Reflection Q3:** "How can I stay present more often?" — slightly goal-oriented

5. **Mapping:** humanQuestion + connection empty. Only 1 mapping (Golden Sample has 2).

6. **Intention:** empty

**Priority:** High — Perspective needs structural fix (3rd paragraph), Journey needs 4th exploration + language softening.

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | First-person, present tense, no Tao leakage. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full 3-paragraph arc: lived experience → Tao shift → open invitation. No "The Tao says," no chapter citation, no "we/us." Ends with invitation, not conclusion. |
| Mapping Quality Gate (§4.5) | ✅ | 1 mapping (Simplicity/Ch.12). humanQuestion + connection filled. |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Notice the Reach → Create a Space Without Screens → Choose What Reaches You → Return to What Is Here). Invitation-based language. Intention filled. |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2
- Perspective: full rewrite (v1 → v2)
- Journey: 3→4 explorations; titles, descriptions, purposes, introduction, reflection all replaced; intention filled (was empty)
- Mapping: humanQuestion + connection filled; version 1 → 2
- Duration: 7 days (unchanged)
- contentVersions: { perspective: 2, journey: 2 }

---

### Self-Acceptance — `embrace-your-nature`

**Content Areas Required from ChatGPT (final review must supply all):**

| # | Content Area | Current State | Required |
|---|---|---|---|
| 1 | Scenario Description | v1 present | Final approved copy |
| 2 | Tao Perspective (3-part arc) | v1 present — needs elevation | 3 paragraphs: user experience → "your nature is your way" shift → open invitation (no "The Tao does..." declarative framing) |
| 3 | Journey Title | "Embrace Your Nature" | Final approved title (avoid command-like "Embrace") |
| 4 | Duration | 14 days | **⚠️ Must resolve 7-day vs 14-day** — see decision flag below |
| 5 | Intention | `[EMPTY]` | Author |
| 6 | Introduction | v1 single sentence | Welcoming paragraph |
| 7 | Explorations | 3 present | 4 (add Integration) |
| 8 | Reflection questions | 3 present | Final approved set |
| 9 | humanQuestion | `[EMPTY]` | Author |
| 10 | connection | `[EMPTY]` | Author |

**✅ 7-day vs 14-day duration decision — RESOLVED:**
- Final reviewed content keeps **14 days**. `durationDays` = 14, Introduction reads "A 14-day exploration," and all exploration `durationHint` day-ranges span Day 1–3 / 4–7 / 8–11 / 12–14 — internally consistent.

**What works:**
- Perspective has the best nature imagery in the entire content set (river/mountain, oak/willow) — authentically Tao
- Consistent "you" usage (no "we"/"us" pronoun issue)
- Scenario description is honest and recognizable without Tao-leakage
- Reflection questions are open-ended

**What needs ChatGPT revision:**

1. **Perspective — needs elevation, not repair:**
   - Paragraph 1 starts with what Tao does ("The Tao does not judge the river..."), not the user's experience of self-criticism
   - Paragraph 3 ends with a declarative statement ("Your nature is not a flaw. It is your way.") — this is a conclusion, not an invitation
   - Needs: new opening paragraph starting with user's experience + convert final statement to invitation/question
   - Preserve the nature imagery — it's the strongest asset

2. **Journey title:** "Embrace Your Nature" — "Embrace" can be heard as a command. Batch 1/2-A pattern uses "Discovering" or "Returning to."

3. **Journey Introduction — single sentence, needs welcoming paragraph**

4. **Journey explorations — needs 4th exploration (Observation stage, 14-day format):**
   - Exploration 1: "Write about yourself without evaluation. 'I am someone who...'" — task language + prescribes self-talk script
   - Exploration 2: "say: 'This is part of being human.'" — prescribes exact self-talk for the user
   - Exploration 3: "find a way to honor it" — command language
   - Purpose #3: "Transform perceived weakness into accepted nature" — "Transform... into" is outcome-oriented

5. **Reflection Q3:** "How can I continue honoring who I truly am?" — presupposes user has started honoring

6. **Mapping:** humanQuestion + connection empty. Only 1 mapping (Golden Sample has 2). Chapter 25 (Naturalness) is the right principle.

7. **Intention:** empty

**Priority:** Medium — Perspective needs structural adjustment (opening + closing), Journey needs 4th exploration + language softening + self-talk removal. Content quality base is already high.

| Gate | Status | Notes |
|---|---|---|
| Scenario Quality Gate (§2.7) | ✅ | First-person, present tense, no Tao leakage. v2. |
| Perspective Quality Gate (§3.5) | ✅ | Full 3-paragraph arc: lived experience → Tao shift → open invitation. Nature imagery (river/mountain, oak/willow) preserved. Consistent "you." Ends with invitation, not declaration. |
| Mapping Quality Gate (§4.5) | ✅ | 1 mapping (Naturalness/Ch.25). humanQuestion + connection filled. |
| Journey Quality Gate (§5.9) | ✅ | 4 explorations (Meet Yourself Without Judgment → Notice One Judgment → See Your Nature More Clearly → Make Room for Who You Are) with day-ranges Day 1–3 / 4–7 / 8–11 / 12–14. Title "Discovering Your Nature" (was "Embrace Your Nature"). Invitation-based language. Intention filled. |
| Language Prohibitions (SPEC §1.4) | ✅ | 0 prohibited terms. |
| Complete Chain Integrity (§7.1) | ✅ | Scenario → Perspective → Mapping → Journey → Reflection complete. All empty fields filled. |

**Integration notes:**
- Scenario description: v1 → v2
- Journey title: "Embrace Your Nature" → "Discovering Your Nature"
- Perspective: full rewrite (v1 → v2) — nature imagery preserved, pronoun consistency fixed
- Journey: 3→4 explorations; titles, descriptions, purposes, introduction, reflection all replaced; intention filled (was empty)
- Mapping: humanQuestion + connection filled; version 1 → 2
- Duration: 14 days (confirmed; see RESOLVED decision flag above)
- contentVersions: { perspective: 2, journey: 2 }

---

## Review Workflow

```
1. Structure Design → Mark "Draft"
2. English text drafted → Mark "Review Required"
3. ChatGPT review passed → Mark "Approved"
4. Integrated into learningMock.js → Mark "Published"
```

> ✅ **工作流已完成。** 8 个 Scenario 均已走完上述 4 步，当前全部处于 **Published** 状态。

---

## Content Requiring ChatGPT English Review

> **✅ ARCHIVED — 已完成。** 下列所有内容均已通过 ChatGPT 英文审核并集成进 `learningMock.js`（v2）。此段落保留作为历史记录，不再有未决项。

The following content needs English language review by ChatGPT. **Engineering AI does NOT write or approve English content.**

### Priority 1 — Perspective Rewrites (Complete)

These Perspectives have structural violations of Content Architecture §3 and need rewriting:

1. **Financial Anxiety** — Complete rewrite required. Current version violates §3.4 Rules 1 & 4, matches §3.6 counter-example #1 exactly.
   - Current: `"Tao Te Ching Chapter 46 says: 'Knowing contentment is true wealth.' Financial anxiety often has less to do with the number in your account..."` 
   - Issue: Chapter citation in user-facing text, explains Tao teachings, declarative ending
   - Direction: Start with the user's experience of money worry. Use nature imagery. End with an opening question about sufficiency.

2. **Burnout** — Rewrite required. "The solution" framing violates §3.1.
   - Current: `"The Tao teaches that a bow stretched too far will break... The solution is not to push harder — it is to return to harmony with your nature."`
   - Issue: "Solution" language, missing invitation/question ending
   - Direction: Remove "solution." Keep bow/fire imagery. Add "What if..." ending paragraph.

3. **Overthinking** — Missing 3rd arc paragraph. Direct quote opening.
   - Current: `"The Tao says: 'The master does nothing, yet nothing is left undone.'... When we stop stirring the water, the mud settles by itself."`
   - Issue: No invitation ending, direct quote, "we" language
   - Direction: Add 3rd paragraph with "What becomes possible when..." or "The question may not be..."

### Priority 2 — Perspective Revisions (Moderate)

These Perspectives have good bones but need tone/invitation adjustment:

4. **Attachment** — Tone is declarative/advice-like. Opens with direct quote.
   - Current: `"The Tao Te Ching asks: 'Do you have the patience...' Attachment is not love. Attachment is the fear... Letting go is not losing. It is trusting that what is truly yours cannot be lost..."`
   - Issue: Advice tone ("Letting go is not losing. It is trusting..."), direct quote opening, ends with statement
   - Direction: Start with user experience. Soften declarations to invitations. End with opening.

5. **Digital Distraction** — Missing invitation ending. Direct quote opening. "we"/"us" language.
   - Current: `"The Tao says: 'The five colors blind the eye...' In the modern world, we face... The Tao invites us to use things without being used by them."`
   - Issue: No opening for user, "we"/"us" inconsistency, explains what Tao does
   - Direction: Add 3rd paragraph invitation. Change "we"/"us" → "you."

6. **Self-Acceptance** — Best of the 7. Needs elevation, not repair.
   - Current: `"The Tao does not judge the river for not being a mountain... Self-acceptance is not settling... Your nature is not a flaw. It is your way."`
   - Issue: Starts with concept, ends declaratively (not an invitation)
   - Direction: Add opening that starts with user's experience. Convert final statement to question/invitation.

### Priority 3 — Perspective Minor Fixes

7. **Anxiety** — Solid structure, minor fixes.
   - Current: `"Anxiety often comes not from danger itself, but from our resistance... When we try to grasp... we create turbulence... What if anxiety is not your enemy, but a signal..."`
   - Issue: "we"/"our" inconsistency in paragraph 1-2 (paragraph 3 uses "your")
   - Direction: Change "we"/"our" → "you"/"your" throughout for consistency

### Journey Content Requiring Review

All 7 Journeys need intention fields filled. Specific language issues:

| Scenario | Journey Issue | Current Example | Direction |
|---|---|---|---|
| Anxiety | Purpose: "Develop" language | "Develop awareness of..." | → "To notice how anxiety appears..." |
| Overthinking | "Do not" commands | "Do not engage — just recognize." | → "There is no need to engage. Simply recognize." |
| Attachment | Sparse (3 for 14d); title "Art" framing | "The Art of Letting Go" | → consider adding 4th exploration; title "Softening the Grip" |
| Burnout | Command language; sparse (3 for 14d) | "Say no to one thing." | → "You might experiment with saying no to one thing..." |
| Financial Anxiety | Task-y title for exploration 3 | "Practice Gratitude for What Is" | → "Notice What Is Already Here" |
| Digital Distraction | Command language | "Turn off everything else." | → "Notice what it feels like to let the other notifications go quiet." |
| Self-Acceptance | Sparse (3 for 14d); title "Embrace" | "Embrace Your Nature" | → "Discovering Your Nature"; consider 4th exploration |

### Mapping Content Requiring Review

All **13 mappings** across 7 scenarios need `humanQuestion` and `connection` fields written. These are short (1 sentence each) but must be in approved English.

| Mapping | Scenario | Principle | Needs |
|---|---|---|---|
| map-anxiety-stillness | Anxiety | Stillness (Ch.16) | humanQuestion + connection |
| map-anxiety-acceptance | Anxiety | Acceptance (Ch.22) | humanQuestion + connection |
| map-overthinking-wuwei | Overthinking | Non-doing (Ch.48) | humanQuestion + connection |
| map-attachment-moderation | Attachment | Moderation (Ch.9) | humanQuestion + connection |
| map-attachment-nonattachment | Attachment | Non-attachment (Ch.44) | humanQuestion + connection |
| map-burnout-stillness | Burnout | Stillness (Ch.15) | humanQuestion + connection |
| map-financial-contentment | Financial Anxiety | Contentment (Ch.46) | humanQuestion + connection |
| map-financial-wuwei | Financial Anxiety | Non-striving (Ch.80) | humanQuestion + connection |
| map-digital-simplicity | Digital Distraction | Simplicity (Ch.12) | humanQuestion + connection |
| map-self-nature | Self-Acceptance | Naturalness (Ch.25) | humanQuestion + connection |

(Also: map-anxiety-acceptance only has 1 mapping; all others have 2 except Overthinking/Burnout/Digital/Self-Acceptance with 1 each. 2 mappings per scenario is the Golden Sample standard but §4.4 allows min 1.)

### Shared Issues Across All 7 Scenarios

| Issue | Affected Scenarios | Count |
|---|---|---|
| `intention: ''` (empty) | All 7 | 7 |
| `humanQuestion: ''` (empty) | All 7 (13 mappings) | 13 |
| `connection: ''` (empty) | All 7 (13 mappings) | 13 |
| `contentVersions` at `{ perspective: 1, journey: 1 }` | All 7 | 7 |
| `version: 1` on all entities | All 7 | — |

---

## Next Actions

1. ✅ Audit complete — all 7 Scenarios assessed against Content Architecture Quality Gates
2. ✅ Submit Perspective rewrites (Priority 1-3) to ChatGPT for English language review
3. ✅ Submit Journey language issues to ChatGPT for softening
4. ✅ Submit 13 mapping humanQuestion + connection fields to ChatGPT
5. ✅ Submit 7 intention fields to ChatGPT
6. ✅ After ChatGPT returns approved English → Engineering integrates into learningMock.js
7. ✅ After integration → update all Quality Gates to ✅
8. ✅ After all gates pass → mark each Scenario "Published"

> **全部完成。** 8 个 Scenario 已全部标记为 Published，内容生产收尾结束。剩余可选项：`npm run build` + UI 手动验收（见 `LEARNING_MODULE_HANDOFF.md` §3）。

---

> **End of Learning Content Review Status**
