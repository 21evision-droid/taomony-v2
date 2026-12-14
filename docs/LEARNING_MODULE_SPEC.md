# Taomony Learning Module — Product Constitution

> **Status:** Approved  
> **Version:** 1.0  
> **Last Updated:** 2026-08-06  
> **Role:** Single source of truth for all Learning module implementation.  
> All data structures, mock data, UI design, component implementation, Supabase schema, and AI-assisted features must reference this document as the highest authority.  
> **If code conflicts with this SPEC, fix the code — not the principles.**

---

## 1. Product Philosophy

### 1.1 What Learning Is

Learning is a module that helps modern people discover Tao wisdom through their own life situations.

It is not a Tao Te Ching reading application.  
It is not a course platform.  
It is not a task management system.  
It is not a habit tracker.

It is:

> **A guided path that transforms modern life situations into Tao-based awareness, practice, and reflection — moving toward Harmony.**

### 1.2 Core Direction

```
Modern Life Situation
        ↓
Tao Perspective        (a new way of seeing)
        ↓
Relevant Tao Te Ching Passage   (philosophical foundation)
        ↓
Tao Journey            (guided exploration)
        ↓
Reflection             (integration)
        ↓
Harmony                (the goal, not a metric)
```

### 1.3 What Learning Is NOT

Learning must never become:

- **A Tao Te Ching reading app.** Users do not enter through chapters. Chapters are references, not navigation.
- **A productivity system.** No points, badges, streaks, completion rates, or achievement pressure.
- **A social network.** Tao Journey is individual exploration. Reflection is private by default.
- **An AI content generator.** All philosophical content is human-curated. AI only assists discovery.

### 1.4 Language Rules

| Prohibited | Recommended |
|---|---|
| Task | Exploration / Practice |
| Progress | Status |
| Score / Points | *(none — removed)* |
| Achievement | *(none — removed)* |
| Ranking | *(none — removed)* |
| Completion Rate | *(none — removed)* |
| Failed / Missed | Continue Exploring |
| Streak | *(none — removed)* |
| Check-in | *(none — removed)* |

> **Exploration tracking (Phase 1):** A per-exploration checkbox lets the user mark an exploration as done ("勾选 = 已完成"). This is personal self-tracking, not a productivity metric — there is still no aggregate completion rate, no percentage, no streak, and no progress bar.

### 1.5 Harmony Principle

Harmony is the product goal. It is **not** a user metric.

There is no:
- Harmony Score
- Harmony Level
- Progress Percentage

Harmony is what the user moves toward through the experience — it is never measured or displayed as a number.

### 1.6 Relationship with Other Modules

```
Learning     →  Personal exploration (this module)
Meditate     →  Meditation practice
Sleep        →  Sleep harmony
TaoWeight    →  Eating practice
Resonance    →  Interpersonal resonance (collective wisdom)
```

**Learning ↔ Resonance boundary:**  
Learning Reflection is private by default. It does not automatically become Resonance content. The user must actively choose to share — and that bridge is outside Phase 1 scope.

---

## 2. User Entry Architecture

### 2.1 Entry Principle

Users do not enter Learning because they want to study a chapter.

They enter because:

> "I am experiencing something in my life, and I want to find a new way of understanding it."

### 2.2 Dual Entry Structure

```
                        Learning Home
                             |
              ┌──────────────┴──────────────┐
              |                             |
     Explore by Life                 Tao Guide AI
     Dimensions                      (optional, future)
     (Primary Entry)
              |
        Scenario Tags
              |
         Tao Journey
```

### 2.3 Primary Entry: Life Dimensions

The default entry is **6 Life Dimension cards**.

User flow:
1. User sees 6 Life Dimensions
2. User selects one that resonates with their current experience
3. User browses Scenario Tags under that Dimension
4. User selects a Scenario that matches their situation
5. User enters the Tao Journey

### 2.4 Secondary Entry: Tao Guide AI (Future)

A text input on Learning Home:

> "Not sure where to start? Describe what you're experiencing."

AI matches the user's description to the closest Scenario Tags in the existing library.

**AI constraint:** AI only discovers and recommends existing preset content. It does not generate Tao Perspective, Tao Journey, or Tao Principles.

### 2.5 Why Not Flat Scenario List?

Displaying all 20+ Scenario Tags directly would:
- Create cognitive overload
- Frame Taomony as a "problem-solving tool" rather than a "life exploration guide"
- Reduce the philosophical depth of the product

The Dimension → Scenario hierarchy preserves the sense of exploration.

---

## 3. Life Dimensions & Scenario System

### 3.1 Life Dimensions (Layer 1)

Life Dimensions are the top-level exploration categories. They represent major areas of modern human experience.

The 6 Dimensions:

| # | Dimension | Slug | Description |
|---|---|---|---|
| 1 | Mind & Emotions | `mind-emotions` | Anxiety, stress, fear, inner conflicts |
| 2 | Relationships | `relationships` | Connection, attachment, family, letting go |
| 3 | Career & Purpose | `career-purpose` | Direction, ambition, burnout, meaning |
| 4 | Money & Consumption | `money-consumption` | Desire, security, relationship with possessions |
| 5 | Modern Life | `modern-life` | Distraction, loneliness, stimulation, meaning |
| 6 | Self & Growth | `self-growth` | Identity, acceptance, confidence, transformation |

### 3.2 Scenario Tags (Layer 2)

Scenario Tags represent specific modern life situations. They must be concrete, relatable, and based on real human problems.

A Scenario Tag **can belong to multiple Life Dimensions** because real-life problems are multi-dimensional.

**Scenario Tag is the user's final selection unit.** Users do not directly select a Tao Principle, Chapter, or Journey — the system layer handles those mappings.

### 3.3 Scenario Tag Relationship

```
Life Dimension  ←→  Scenario Tag (many-to-many)
Scenario Tag    →   Tao Journey   (one-to-many, Phase 1: one)
Scenario Tag    →   Tao Mapping   (one-to-many)
```

### 3.4 Phase 1 Scenario Tags

Phase 1 includes 8-10 representative Scenario Tags across all 6 Dimensions:

| Dimension | Scenario Tags |
|---|---|
| Mind & Emotions | Anxiety, Overthinking |
| Relationships | Attachment |
| Career & Purpose | Feeling Behind |
| Money & Consumption | Financial Anxiety |
| Modern Life | Digital Distraction |
| Self & Growth | Self-Acceptance |

Additional scenarios may be added to reach 8-10 total for adequate coverage.

### 3.5 User Navigation Flow

```
Learning Home
    → 6 Dimension cards (title + description)
        → DimensionScenarios page
            → Scenario cards (title + short description)
                → ScenarioDetail page
                    → Modern Life Situation description
                    → Tao Perspective
                    → Relevant Tao Te Ching Passage
                    → Journey introduction
                    → "Begin Journey" / "Continue Journey"
```

---

## 4. Tao Perspective Framework

### 4.1 What Is Tao Perspective?

Tao Perspective is the content bridge between a modern life situation and Tao wisdom.

It does not explain a chapter.  
It does not give advice.

It offers:

> **A different way of seeing the same situation — rooted in Tao philosophy.**

### 4.2 Example Structure

**Scenario:** Feeling Behind

**Life Situation:**
> "I feel like everyone around me is progressing faster than I am."

**Tao Perspective:**
> You may not be suffering because your life lacks progress.
> You may be suffering because you measure your life through another person's timeline.
> The Tao reminds us that every being follows its own natural path.
> The question is not: "Am I ahead or behind?"
> The question is: "Am I moving in harmony with my own nature?"

### 4.3 Creation Rules

- All Tao Perspectives are **human-curated and preset**.
- AI does not generate Tao Perspectives.
- Each Perspective is written for a specific Scenario Tag.
- A Perspective should be 3-6 sentences — enough to shift viewpoint, not a full article.

### 4.4 Display Rules

On the ScenarioDetail page, the Tao Perspective is displayed **before** the Tao Te Ching passage. This preserves the "experience first, philosophy second" direction.

---

## 5. Tao Te Ching Reference Rules

### 5.1 Role of Tao Te Ching

Tao Te Ching is the **wisdom source** and **philosophical authority** behind every Tao Journey. It provides:
- Authenticity
- Philosophical depth
- Reference credibility

But it is **not**:
- Navigation structure
- Content category
- Learning curriculum
- User entry point

### 5.2 Chapter Display Rules

When displaying a Tao Te Ching passage:

1. **Primary display:** The passage text itself (Chinese original + English translation)
2. **Secondary information:** "Source: Tao Te Ching — Chapter 46"

The chapter number is a reference label, not a navigation target. Do not make chapter numbers clickable to a "chapter browser" or "chapter library" within the Learning flow.

### 5.3 Wrong Path vs. Right Path

**Wrong (old architecture):**
```
Browse Chapters → Chapter 46 → Read explanation → Maybe find application
```

**Right (new architecture):**
```
Feeling Behind → Tao Perspective → "Knowing contentment is true wealth" (Ch.46) → Journey
```

---

## 6. Tao Journey Definition

### 6.1 What Tao Journey Is

Tao Journey is a **guided exploration cycle** that helps users transform a modern life situation through Tao-based awareness and practice.

It is not a course.  
It is not a task list.  
It is not a habit tracker.

It combines:
- **Tao Perspective** — a new way of seeing the situation
- **Tao Te Ching wisdom** — the philosophical foundation
- **Explorations** — practical awareness and behavior practices
- **Reflection** — integration of the experience

### 6.2 Journey Structure

Every Tao Journey follows this general arc:

```
1. Awareness    — Recognize the current pattern
2. Observation  — See the pattern without judgment
3. Practice     — Apply Tao principles through small explorations
4. Reflection   — Integrate the experience
5. Continuation — Decide how Tao remains part of daily life
```

### 6.3 Example Journey

**Scenario:** Feeling Behind  
**Journey Title:** Returning to Your Own Path  
**Duration:** 7 days

| Day | Exploration | Purpose |
|---|---|---|
| 1 | Notice moments of comparing yourself to others. Don't judge — just observe. | Develop awareness of the hidden pattern |
| 2 | Reduce one source of unnecessary comparison (e.g., social media, career talk). | Create space between yourself and external measurement |
| 3 | Write down three things already complete in your life. | Experience the Tao principle of contentment |
| 4-6 | Choose one small action aligned with your own values — not to prove something, but because it feels natural. | Live your own path |
| 7 | Reflect: "What did I discover about my definition of success?" "What changes when I stop comparing?" "What does my own natural path look like?" | Integrate and gather insight |

### 6.4 Scenario ↔ Journey Relationship

- Database supports **one-to-many** (one Scenario can have multiple Journeys with different durations/perspectives).
- **Phase 1 limits to one primary Journey per Scenario.**
- The `tao_journeys.scenario_id` column does NOT have a unique constraint (allows future expansion).

### 6.5 Journey Content JSON Structure

Stored in `tao_journeys.content` (JSONB):

```json
{
  "introduction": "A brief welcoming message for the journey",
  "practices": [
    {
      "order": 1,
      "title": "Observe Comparison",
      "invitation": "Notice moments when you compare yourself with others. Do not judge or change the thought. Simply observe: 'When did comparison appear?'",
      "purpose": "Develop awareness of the hidden pattern",
      "durationHint": "Day 1"
    }
  ],
  "closingReflection": [
    "What did I discover about my definition of success?",
    "What changes when I stop comparing my path with others?",
    "What does my own natural path look like?"
  ]
}
```

### 6.6 Journey Content Delivery

When a user clicks "Begin Journey," the **complete Journey content becomes immediately available**. Users can freely browse all explorations and reflection questions according to their own rhythm.

No progressive unlocking.  
No daily gates.  
No forced sequence.

Each exploration can be marked done individually via a checkbox — self-tracking only; it never gates or unlocks content.

### 6.7 Content Authority

All Journey content is **preset and human-curated**. Content editors manually define:
1. Scenario definition
2. Relevant Tao Principles
3. Relevant Tao Te Ching passages
4. Tao Perspective (modern interpretation)
5. Tao Journey (explorations + reflection questions)

AI does not generate any of these.

---

## 7. Journey Lifecycle

### 7.1 Lifecycle States

```
Available ──→ Active ──→ Closed
                 │
                 └──→ Expired
```

### 7.2 State Definitions

| State | Meaning |
|---|---|
| **Available** | User has not started this Journey. ScenarioDetail shows "Begin Journey." |
| **Active** | User has started. Journey content is accessible. Only ONE Journey can be active at a time. |
| **Closed** | User has manually chosen to close the exploration cycle. |
| **Expired** | Journey reached its expiration date without the user closing it. |

### 7.3 Rules

1. **Single active Journey:** A user can have only one Active Journey at a time.
2. **Expiration window:** A fixed 15-day cycle — `expires_at = started_at + 15 days`. `duration_days` (7 or 14) is the suggested exploration rhythm, not the expiration window.
3. **Closing is voluntary:** The user chooses when to close. Closing means "I have finished this exploration cycle," not "I completed every practice perfectly."
4. **Expired ≠ Failed:** An expired Journey simply means the exploration cycle ended. No negative language.
5. **Restart allowed:** Users can start the same Journey again. Each attempt creates a new `user_journeys` record. Previous records are preserved — never overwritten.
6. **Blocking new Journey:** A new Journey can only start after the previous Journey reaches Closed or Expired status.

### 7.4 Lifecycle Triggers

| Trigger | Action |
|---|---|
| User clicks "Begin Journey" | Create `user_journeys` record. Status → Active. Set `started_at`, `expires_at` (started_at + 15-day cycle). |
| User clicks "Close Journey" | Status → Closed. Set `closed_at`. |
| System check: `now() > expires_at` AND status = Active | Status → Expired. |
| User restarts same Journey | Create NEW `user_journeys` record. Do not modify old record. |

### 7.5 Reminder Behavior

When a Journey reaches its planned end date (`started_at + duration_days`), if the user has not closed the Journey, the system may send a gentle reminder:

> "Your Tao Journey has reached its reflection point. Take a moment to revisit what you discovered."

This is an **invitation**, not pressure. Reminders stop after expiration.

---

## 8. Reflection System

### 8.1 What Reflection Is

Reflection is the user's personal integration of their Journey experience. It is not an evaluation, not a test, and not a performance review.

### 8.2 Reflection Status Options

For each exploration in a Journey, the user can mark:

| Status | Meaning |
|---|---|
| **Explored** | "I engaged with this exploration." |
| **Partially Explored** | "I engaged with this to some degree." |
| **Continue Exploring** | "This is still alive for me. I want to keep it present." |

Prohibited labels: Failed, Missed, Incomplete, Skipped.

### 8.3 Reflection Data

Stored in `user_journey_reflections` table:

```sql
id              uuid PRIMARY KEY
user_journey_id uuid → user_journeys.id
practice_ref    text          -- reference to which practice in the Journey JSON
status          text          -- explored | partially_explored | continue_exploring
reflection_text text          -- user's personal reflection (optional)
created_at      timestamptz
updated_at      timestamptz
```

### 8.4 Privacy

**Reflection is private by default.** It does not:
- Appear in any public feed
- Feed into Resonance module
- Become community content
- Appear in any other user's view

If future versions allow sharing, the user must explicitly choose to convert a Reflection into shared content. This bridge is outside Phase 1 scope.

### 8.5 Reflection Flow

1. User reaches JourneyView and sees all explorations
2. User can mark each exploration's status at any time during the Journey
3. At Journey completion, user sees ReflectionSpace with closing reflection questions
4. User writes (optional) personal reflection text
5. User clicks "Close Journey" → Journey moves to Closed

---

## 9. AI Role Boundary

### 9.1 AI Constraint

> **AI may assist users in discovering preset experiences, but cannot create philosophical content.**

### 9.2 What AI CAN Do

- Match user's natural-language description to the closest Scenario Tags in the library
- Recommend relevant existing Journeys based on user's stated situation
- Answer navigational questions ("Where can I find help with career anxiety?")

### 9.3 What AI CANNOT Do

- Generate Tao Perspective
- Generate Tao Journey content
- Generate Tao Principle explanations
- Create new Scenario Tags
- Establish Tao Mapping relationships
- Interpret Tao Te Ching passages independently

### 9.4 Rationale

All philosophical content in Taomony must pass human editorial review to ensure:
- Philosophical accuracy
- Consistency with Tao principles
- Quality and depth
- Alignment with Taomony's vision

AI is a navigation tool, not a wisdom source.

### 9.5 Implementation Note

The AI-guided entry (Tao Guide) is a **future feature**. Phase 1 does not include it. The architecture reserves space for it on Learning Home (a text input below the Dimension cards), but the implementation is deferred.

---

## 10. Data Architecture

### 10.1 Data Direction

Old (removed):
```
Chapter → Content → User
```

New:
```
Human Experience → Tao Wisdom → Tao Journey → Reflection
```

### 10.2 Content Layer Schema

```sql
-- Life Dimensions (top-level exploration categories)
CREATE TABLE life_dimensions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         text UNIQUE NOT NULL,
  title_zh     text NOT NULL,
  title_en     text NOT NULL,
  subtitle_zh  text,
  subtitle_en  text,
  description_zh text,
  description_en text,
  sort_order   integer DEFAULT 0,
  icon         text,               -- Lucide icon name
  version      integer NOT NULL DEFAULT 1,
  created_at   timestamptz DEFAULT now()
);

-- Scenario Tags (specific modern life situations)
CREATE TABLE scenario_tags (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            text UNIQUE NOT NULL,
  title_zh        text NOT NULL,
  title_en        text NOT NULL,
  description_zh  text NOT NULL,    -- The life situation description the user sees
  description_en  text NOT NULL,
  status          text NOT NULL DEFAULT 'published',
  version         integer NOT NULL DEFAULT 1,
  created_at      timestamptz DEFAULT now(),
  CHECK (status IN ('draft', 'published', 'retired'))
);

-- Many-to-many: Scenario ↔ Dimension
CREATE TABLE scenario_dimensions (
  scenario_id  uuid REFERENCES scenario_tags(id) ON DELETE CASCADE,
  dimension_id uuid REFERENCES life_dimensions(id) ON DELETE CASCADE,
  PRIMARY KEY (scenario_id, dimension_id)
);

-- Tao Journeys (guided exploration cycles)
CREATE TABLE tao_journeys (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scenario_id       uuid REFERENCES scenario_tags(id) ON DELETE CASCADE,
  slug              text UNIQUE NOT NULL,
  title_zh          text NOT NULL,
  title_en          text NOT NULL,
  duration_days     integer NOT NULL DEFAULT 7,
  intention         text,             -- One-line summary of what the Journey invites
  perspective       jsonb NOT NULL,   -- Tao Perspective: { currentPerception, perspectiveShift, innerTransformation }
  content           jsonb NOT NULL,   -- Practices + reflection questions (see §6.5)
  content_versions  jsonb,            -- { perspective: number, journey: number }
  is_primary        boolean DEFAULT false, -- Primary Journey for this Scenario (Phase 1)
  sort_order        integer DEFAULT 0,
  version           integer NOT NULL DEFAULT 1,
  created_at        timestamptz DEFAULT now()
);
-- Note: scenario_id does NOT have a unique constraint. One Scenario can have multiple Journeys.

-- Tao Mapping (philosophical relationship layer)
CREATE TABLE tao_mapping (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scenario_id       uuid REFERENCES scenario_tags(id) ON DELETE CASCADE,
  tao_principle_zh  text,             -- Reserved (Phase 1 English-only)
  tao_principle_en  text,
  chapter_number    integer NOT NULL,
  chapter_excerpt_zh text,            -- Reserved (Phase 1 English-only)
  chapter_excerpt_en text,
  human_question    text,             -- The user's real-life question this mapping addresses
  connection        text,             -- How this Tao principle connects to the scenario
  version           integer NOT NULL DEFAULT 1,
  created_at        timestamptz DEFAULT now()
);
```

### 10.3 User Layer Schema

```sql
-- User Journey state (lifecycle tracking)
CREATE TABLE user_journeys (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  journey_id   uuid REFERENCES tao_journeys(id) ON DELETE CASCADE,
  status       text NOT NULL DEFAULT 'active'
               CHECK (status IN ('active', 'closed', 'expired')),
  started_at   timestamptz DEFAULT now(),
  closed_at     timestamptz,
  expires_at   timestamptz NOT NULL,
  created_at   timestamptz DEFAULT now()
);

-- Unique constraint: one active Journey per user
CREATE UNIQUE INDEX idx_one_active_journey
  ON user_journeys (user_id) WHERE status = 'active';

-- User Journey Reflections (personal integration records)
CREATE TABLE user_journey_reflections (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_journey_id  uuid REFERENCES user_journeys(id) ON DELETE CASCADE,
  practice_ref     text NOT NULL,
  status           text NOT NULL
                   CHECK (status IN ('explored', 'partially_explored', 'continue_exploring')),
  reflection_text  text,
  created_at       timestamptz DEFAULT now(),
  updated_at       timestamptz DEFAULT now()
);
```

### 10.4 Entity Relationship Diagram

```
life_dimensions ──→ scenario_dimensions ←── scenario_tags
                                              │
                         ┌────────────────────┼────────────────────┐
                         ↓                    ↓                    ↓
                    tao_mapping          tao_journeys         scenario_tags
                    (philosophical       (experience           (content
                     knowledge)           layer)                entity)
                                             │
                                             ↓
                                       user_journeys
                                        (lifecycle)
                                             │
                                             ↓
                                   user_journey_reflections
                                        (personal)
```

### 10.5 Legacy Data

All old Home-related tables and data are **removed** — not migrated:

- `journey_posts` table → removed
- `chapter_media` table → removed  
- `comments` data with `module = 'home'` → removed
- `commentStore.js` → not used in Learning module

The new Learning module starts from a clean architecture. Old data structures represent the previous product philosophy and must not constrain the new system.

---

## 11. Frontend Architecture

### 11.1 Routes

| Route | Page Component | Purpose |
|---|---|---|
| `/learning` | `LearningHome` | 6 Life Dimension cards |
| `/learning/:dimensionSlug` | `DimensionScenarios` | Scenario Tags under a Dimension |
| `/learning/scenario/:scenarioSlug` | `ScenarioDetail` | Tao Perspective + Journey entry |
| `/learning/journey/:journeyId` | `JourneyView` | Full Journey content + explorations |
| `/learning/journey/:journeyId/reflection` | `JourneyReflection` | Closing Reflection stage |

### 11.2 Component Tree

**Pages** (`src/pages/`):
- `LearningHome.jsx` — 6 Dimension cards, optional AI entry placeholder
- `DimensionScenarios.jsx` — Scenario list for a given Dimension
- `ScenarioDetail.jsx` — Core transition page (Situation → Perspective → Passage → Journey)
- `JourneyView.jsx` — Journey content + explorations + JourneyStatus
- `JourneyReflection.jsx` — ReflectionSpace + Close Journey

**Components** (`src/components/learning/`):
- `DimensionCard.jsx` — Single Dimension card (title + description + icon)
- `ScenarioCard.jsx` — Single Scenario Tag card
- `TaoPerspective.jsx` — Tao Perspective article display
- `TaoPassage.jsx` — Tao Te Ching passage display (text + chapter reference)
- `JourneyIntroduction.jsx` — Journey title, duration, preview before starting
- `ExplorationCard.jsx` — Single exploration/practice content card
- `JourneyStatus.jsx` — Journey lifecycle status indicator (NOT progress)
- `ReflectionSpace.jsx` — Closing reflection form (exploration status + personal reflection)

### 11.3 Data Files

- `src/data/learningMock.js` — Phase 1 mock data (6 Dimensions, 8-10 Scenarios, Journeys, Mappings)
- `src/data/learningStore.js` — Supabase CRUD operations (Phase 2+)

### 11.4 Navigation Update

`BottomNav.jsx` changes:
- Tab 1: "Home" → "Learning"
- Icon: Home → appropriate alternative (e.g., Compass, BookOpen, or Sparkles)
- Route: `/home` → `/learning`

### 11.5 Legacy Removal

Files to remove (after Learning routes are functional):
```
src/pages/Home.jsx
src/components/home/TaomonyGuidance.jsx
src/components/home/WisdomLibrary.jsx
src/components/home/PractitionerJourney.jsx
src/components/home/ChapterCard.jsx
src/components/home/WelcomeOverlay.jsx
src/components/home/VideoPlayer.jsx
```

### 11.6 ScenarioDetail Page Structure

This is the most important page in the Learning module — the transition point from life experience to Tao wisdom.

Display order:
```
1. Modern Life Situation
   "I feel like everyone around me is progressing faster than I am."

2. Tao Perspective
   "You may not be suffering because your life lacks progress..."

3. Relevant Tao Te Ching Passage
   "知足之足，常足矣。"
   Source: Tao Te Ching — Chapter 46

4. Journey Introduction
   Title: "Returning to Your Own Path"
   Duration: 7 days
   Preview of explorations

5. Action Button
   - "Begin Journey" (if no active Journey)
   - "Continue Your Journey" (if user has this Journey active)
   - "Close Your Current Journey First" (if another Journey is active)
```

---

## 12. Phase 1 Scope

### 12.1 Goal

Validate the complete Learning experience chain:

```
Life Dimension → Scenario Tag → Tao Perspective → Tao Passage → Tao Journey → Reflection → Archive
```

### 12.2 In Scope

| Item | Details |
|---|---|
| Life Dimensions | All 6 Dimensions with full content |
| Scenario Tags | 8-10 representative Scenarios |
| Scenario Detail | Tao Perspective + Tao Passage + Journey introduction |
| Tao Journey | One primary Journey per Scenario |
| Journey Lifecycle | Active / Closed / Expired states |
| Journey Content | Full display of all explorations (JSONB mock data) |
| Reflection | Mark exploration status + personal reflection text |
| Journey History | Learning Archive (closed + expired Journey list) |
| BottomNav | "Home" → "Learning" |
| Legacy Removal | Delete old Home components and pages |
| Member Profile | Learning Archive section only (placeholder for other 4 modules) |
| Spec Document | This file — maintained as the product constitution |

### 12.3 Out of Scope (Phase 2+)

| Item | Notes |
|---|---|
| Tao Guide AI | AI-assisted Scenario discovery |
| Multiple Journeys per Scenario | Phase 1: one primary Journey |
| Supabase content tables | Phase 1 uses mock data |
| Full Member Profile | Only Learning Archive in Phase 1 |
| Other module archives | Meditate, Sleep, TaoWeight, Resonance |
| Full Scenario Library | 20+ Scenarios |
| Community/sharing features | All Reflection is private |
| Notification system | Beyond basic in-app Journey reminders |

### 12.4 Implementation Sequence

```
Step 0: Create and approve LEARNING_MODULE_SPEC.md  ← CURRENT STATE
        ↓
Step 1: Remove legacy Home code + create route skeleton + learningMock.js
        ↓
Step 2: LearningHome + DimensionCard + BottomNav update
        ↓
Step 3: DimensionScenarios + ScenarioCard
        ↓
Step 4: ScenarioDetail + TaoPerspective + TaoPassage + JourneyIntroduction
        ↓
Step 5: JourneyView + ExplorationCard + JourneyStatus
        ↓
Step 6: JourneyReflection + ReflectionSpace
        ↓
Step 7: Journey History / Learning Archive
        ↓
Step 8: Integration testing + cleanup + final BottomNav switch
```

### 12.5 Development Rule

Before implementing any component, re-read the relevant section of this SPEC. Update the SPEC whenever a product decision changes. This document is the single source of truth.

---

## Appendix A: Mock Data Structure Reference

All Phase 1 mock data must follow this structure to ensure direct convertibility to Supabase:

```javascript
// learningMock.js

export const LIFE_DIMENSIONS = [
  {
    id: "mind-emotions",
    slug: "mind-emotions",
    titleZh: "心与情绪",
    titleEn: "Mind & Emotions",
    subtitleEn: "Anxiety, stress, fear, and inner conflicts",
    icon: "Brain",
    sortOrder: 1,
    version: 1,
  },
  // ... 5 more
];

export const SCENARIO_TAGS = [
  {
    id: "feeling-behind",
    slug: "feeling-behind",
    titleZh: "落后感",
    titleEn: "Feeling Behind",
    descriptionEn:
      "I feel like everyone around me is progressing faster than I am.",
    dimensionIds: ["career-purpose", "mind-emotions"],
    status: "published",
    version: 3,
  },
  // ... 7-9 more
];

export const TAO_JOURNEYS = [
  {
    id: "returning-to-your-own-path",
    scenarioId: "feeling-behind",
    slug: "returning-to-your-own-path",
    titleZh: "回归自己的路",
    titleEn: "Returning to Your Own Path",
    durationDays: 7,
    perspective: {
      currentPerception: "You may not be suffering because your life lacks progress...",
      perspectiveShift: "The Tao offers another way of seeing progress...",
      innerTransformation: "What becomes possible when progress follows your own path?",
    },
    content: {
      introduction: "A 7-day exploration...",
      practices: [
        {
          order: 1,
          title: "Observe Comparison",
          invitation: "Notice moments when you compare yourself...",
          purpose: "Develop awareness of the hidden pattern",
          durationHint: "Day 1",
        },
        // ... more practices
      ],
      closingReflection: [
        "What did I discover about my definition of success?",
        "What changes when I stop comparing my path with others?",
        "What does my own natural path look like?",
      ],
    },
    isPrimary: true,
    sortOrder: 1,
    version: 3,
    intention: "This Journey invites the user to explore their relationship with comparison...",
    contentVersions: { perspective: 3, journey: 3 },
  },
  // ... more journeys
];

export const TAO_MAPPINGS = [
  {
    id: "map-feeling-behind-contentment",
    scenarioId: "feeling-behind",
    taoPrincipleEn: "Contentment",
    chapterNumber: 46,
    chapterExcerptEn: "Knowing contentment is true wealth.",
    humanQuestion: "How do I know when I already have enough?",
    connection: "Feeling behind often comes from focusing on what seems missing...",
    version: 2,
  },
  // ... more mappings
];
```

> **Phase 1 language note:** Phase 1 content currently carries the English fields only. Chinese mapping fields (`taoPrincipleZh`, `chapterExcerptZh`) are reserved for a future bilingual content layer and are not part of the current Phase 1 data contract.

---

## Appendix B: Naming Convention Reference

| Concept | Component Name | Route | Data Key |
|---|---|---|---|
| Life Dimension | `DimensionCard` | `/learning/:dimensionSlug` | `life_dimensions` |
| Scenario Tag | `ScenarioCard` | `/learning/scenario/:scenarioSlug` | `scenario_tags` |
| Tao Perspective | `TaoPerspective` | (in ScenarioDetail) | `tao_journeys.perspective` |
| Tao Passage | `TaoPassage` | (in ScenarioDetail) | `tao_mapping` |
| Tao Journey | `JourneyView` | `/learning/journey/:journeyId` | `tao_journeys` |
| Exploration | `ExplorationCard` | (in JourneyView) | `tao_journeys.content.practices[]` |
| Journey Status | `JourneyStatus` | (in JourneyView) | `user_journeys.status` |
| Reflection | `ReflectionSpace` | `/learning/journey/:journeyId/reflection` | `user_journey_reflections` |
| Journey History | (in Learning Archive) | (under Profile or /learning/history) | `user_journeys` (status != active) |

---

## Appendix C: Design Decision Log

| # | Decision | Result | Date |
|---|---|---|---|
| 1 | Scenario granularity | Concrete life situations (not broad categories, not symptoms) | 2026-08-06 |
| 2 | Dimension role | Pure navigation layer; same Tag → same content | 2026-08-06 |
| 3 | Tao Journey definition | Guided exploration cycle, not course/task/habit | 2026-08-06 |
| 4 | Tao Mapping implementation | Independent DB table (A+B hybrid) | 2026-08-06 |
| 5 | Mapping ↔ Journey separation | Separate tables for philosophical layer vs experience layer | 2026-08-06 |
| 6 | User entry | Dimension cards (primary) + AI assistant (future secondary) | 2026-08-06 |
| 7 | Old Home handling | Remove entirely; clean architecture | 2026-08-06 |
| 8 | Journey content delivery | Full content available immediately on Begin | 2026-08-06 |
| 9 | Journey lifecycle | 15-day expiration; single active; Completed/Expired states | 2026-08-06 |
| 10 | Legacy data | All old tables and data removed | 2026-08-06 |
| 11 | DB Schema | Scenario:Journey 1:many; JSONB content; Reflection separate table | 2026-08-06 |
| 12 | Phase 1 content source | Mock data following final schema structure | 2026-08-06 |
| 13 | Routes & components | 5 routes; 5 pages; 8 learning components | 2026-08-06 |
| 14 | Journey history | Permanently accessible; restartable as new record | 2026-08-06 |
| 15 | Member Profile | Progressive; Phase 1: Learning Archive only | 2026-08-06 |
| 16 | Implementation sequence | Step 0 (SPEC) → Step 1-8 (build) | 2026-08-06 |
| 17 | AI role boundary | Discovery assistant only; no content generation | 2026-08-06 |
| 18 | Scenario as minimum unit | Scenario Tag is user's final selection | 2026-08-06 |
| 19 | Phase 1 Journey count | One primary Journey per Scenario | 2026-08-06 |
| 20 | Journey JSON structure | Defined in §6.5; practices[] + closingReflection[] | 2026-08-06 |
| 21 | Reflection privacy | Private by default; no public/Resonance feed | 2026-08-06 |
| 22 | Learning ↔ Resonance boundary | Learning = personal; Resonance = interpersonal; explicit opt-in required | 2026-08-06 |
| 23 | No Harmony metrics | Harmony is product goal, not user score/level/percentage | 2026-08-06 |

---

> **End of Taomony Learning Module Product Constitution**  
> **All implementation must reference this document as the highest authority.**
