// ── Journey Store (Phase 1 Mock) ──────────────────────────────
// Shared state for user_journeys and user_journey_reflections.
// Uses localStorage for persistence across page refreshes.
//
// The API shape is designed to map directly to Supabase tables:
//   user_journeys          — lifecycle tracking
//   user_journey_reflections — reflection records
//
// Phase 2: replace with Supabase queries. The function signatures
// should remain the same for minimal refactoring.

const STORAGE_KEY = 'taomony_learning_journeys';

// ── Cycle window ─────────────────────────────────────────────
// A Journey's `durationDays` (7 or 14) is the suggested exploration rhythm.
// The cycle window is how long the Journey stays available before expiring —
// independent of the rhythm, so a 7-day exploration is not cut off at 7 days.
export const CYCLE_DAYS = 15;

// ── Internal helpers ────────────────────────────────────────

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { activeJourney: null, archive: [] };
    const data = JSON.parse(raw);

    // Phase 1 restructure: 'embrace-your-nature' is now 'self-acceptance'.
    // Rename in place — history is preserved, never cleared.
    let migrated = false;
    if (
      data.activeJourney &&
      data.activeJourney.journeyId === 'embrace-your-nature'
    ) {
      data.activeJourney.journeyId = 'self-acceptance';
      migrated = true;
    }
    if (Array.isArray(data.archive)) {
      data.archive = data.archive.map((record) => {
        if (record.journeyId === 'embrace-your-nature') {
          migrated = true;
          return { ...record, journeyId: 'self-acceptance' };
        }
        return record;
      });
    }
    if (migrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    // Auto-expire if past expiration
    if (
      data.activeJourney &&
      new Date(data.activeJourney.expiresAt) < new Date()
    ) {
      data.archive.push({
        ...data.activeJourney,
        status: 'expired',
        expiredAt: new Date().toISOString(),
      });
      data.activeJourney = null;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
    return data;
  } catch {
    return { activeJourney: null, archive: [] };
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ── Public API ──────────────────────────────────────────────

/** Get the current active journey, or null. */
export function getActiveJourney() {
  return read().activeJourney;
}

/**
 * Begin a new journey. If the same journey was started before,
 * increments the attempt counter for history tracking.
 * Returns the active journey record.
 */
export function beginJourney(journeyId, durationDays) {
  const data = read();

  // Count previous attempts of this journey
  const previousAttempts = data.archive.filter(
    (r) => r.journeyId === journeyId
  ).length;
  const attempt = previousAttempts + 1;

  // durationDays must come from the Journey data (7 or 14). There is no
  // implicit fallback — a missing/invalid value is a data bug, not a default.
  if (!Number.isInteger(durationDays) || durationDays <= 0) {
    throw new Error(
      `beginJourney: invalid durationDays (${durationDays}). Expected a positive integer day count from the Journey data.`
    );
  }

  data.activeJourney = {
    journeyId,
    startedAt: new Date().toISOString(),
    // Expiry uses the cycle window (15 days), not the exploration rhythm.
    expiresAt: new Date(
      Date.now() + CYCLE_DAYS * 24 * 60 * 60 * 1000
    ).toISOString(),
    attempt,
    engagements: {},
  };

  write(data);
  return data.activeJourney;
}

/**
 * Close the active journey with reflection data.
 * Moves journey from active → archive with status 'closed'.
 */
export function closeJourney(journeyId, reflection) {
  const data = read();
  if (!data.activeJourney || data.activeJourney.journeyId !== journeyId) {
    return null;
  }

  const record = {
    ...data.activeJourney,
    journeyId,
    closedAt: new Date().toISOString(),
    status: 'closed',
    reflection,
  };

  data.archive.push(record);
  data.activeJourney = null;
  write(data);
  return record;
}

/**
 * Get all archived (closed or expired) journey records,
 * most recent first.
 */
export function getArchive() {
  return [...read().archive].reverse();
}

/**
 * Get a specific archive record by journeyId.
 * Returns the most recent attempt.
 */
export function getArchiveRecord(journeyId) {
  const archive = read().archive;
  // Find the most recent record for this journey
  const records = archive
    .filter((r) => r.journeyId === journeyId)
    .sort((a, b) => new Date(b.closedAt || b.expiredAt) - new Date(a.closedAt || a.expiredAt));
  return records[0] || null;
}

/**
 * Check if there is any active journey.
 */
export function hasActiveJourney() {
  return read().activeJourney !== null;
}

// ── Engagement (Phase 1 mock) ────────────────────────────────
// An engagement is a personal statement about an exploration — NOT a task.
// The system verifies engagement, not achievement.

export const ENGAGEMENT_STATES = ['explored', 'partially_explored', 'not_sure'];

/**
 * Get the engagement map for a journey.
 * Active journey returns its live map; archived journeys return the
 * recorded map (read-only history).
 * Returns { [practiceOrder]: { state, engagedAt } }.
 */
export function getEngagements(journeyId) {
  const data = read();
  if (data.activeJourney && data.activeJourney.journeyId === journeyId) {
    return data.activeJourney.engagements || {};
  }
  const record = getArchiveRecord(journeyId);
  return record?.engagements || {};
}

/**
 * Record an engagement for the CURRENT ACTIVE journey only.
 * Rejects invalid states. Any exploration may be engaged at any time —
 * explorations are independent, not sequential.
 * Returns the updated engagement map, or null if the record was rejected.
 */
export function recordEngagement(journeyId, order, state) {
  const data = read();
  if (!data.activeJourney || data.activeJourney.journeyId !== journeyId) {
    return null;
  }
  if (!ENGAGEMENT_STATES.includes(state)) return null;
  const engagements = { ...(data.activeJourney.engagements || {}) };
  engagements[order] = { state, engagedAt: new Date().toISOString() };
  data.activeJourney.engagements = engagements;
  write(data);
  return engagements;
}

/**
 * Toggle a skip on an exploration for the CURRENT ACTIVE journey only.
 * A skip is an alternative way to resolve an exploration the user has
 * chosen not to do — mutually exclusive with engagement. Only unresolved
 * or already-skipped explorations may be toggled (engaged ones cannot be skipped).
 * Returns the updated engagement map, or null if the record was rejected.
 */
export function toggleSkip(journeyId, order) {
  const data = read();
  if (!data.activeJourney || data.activeJourney.journeyId !== journeyId) {
    return null;
  }
  const engagements = { ...(data.activeJourney.engagements || {}) };
  const existing = engagements[order];

  if (existing && existing.state !== 'skipped') return null; // engaged → no skip
  if (existing?.state === 'skipped') {
    delete engagements[order]; // un-skip
  } else {
    engagements[order] = { state: 'skipped', engagedAt: new Date().toISOString() };
  }

  data.activeJourney.engagements = engagements;
  write(data);
  return engagements;
}

/**
 * True when the journey's explorations are all resolved: the FIRST
 * exploration is genuinely engaged (never skipped), and every exploration
 * has an entry (engaged or skipped). This gates "Continue to Reflection".
 */
export function isJourneyComplete(engagements, totalOrders) {
  if (!totalOrders || totalOrders <= 0) return false;
  const first = engagements[1];
  if (!first || first.state === 'skipped') return false;
  for (let order = 1; order <= totalOrders; order += 1) {
    if (!engagements[order]) return false;
  }
  return true;
}

// ── Phase 2 migration note ──────────────────────────────────
// Replace the above with Supabase queries:
//
//   getActiveJourney()  → supabase.from('user_journeys').select().eq('status','active').single()
//   beginJourney(id)     → supabase.from('user_journeys').insert({journey_id: id, status:'active'...})
//   closeJourney(id, r)  → supabase.from('user_journeys').update({status:'closed'...})
//                           + supabase.from('user_journey_reflections').insert({...r})
//   getArchive()         → supabase.from('user_journeys').select().neq('status','active').order('closed_at')
