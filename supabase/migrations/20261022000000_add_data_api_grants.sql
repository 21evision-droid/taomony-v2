-- ─────────────────────────────────────────────────────────────
-- Add Data API grants for all tables in the public schema.
--
-- On October 30, 2026, Supabase stops auto-granting Data API
-- access to new tables in "public". Existing tables keep their
-- grants, but any table (re)created by a migration after that
-- date — e.g. `supabase db reset`, preview branches, new
-- projects — needs an explicit GRANT to be reachable via
-- supabase-js / PostgREST / GraphQL.
--
-- RLS policies remain the row-level security boundary; these
-- grants only open the table-level gate. Privileges below mirror
-- each table's RLS policies. service_role (trusted server/edge
-- access) gets full CRUD everywhere.
--
-- Supersedes the old-named `ensure_table_grants.sql` (non-
-- timestamped migrations are skipped by the Supabase CLI).
-- ─────────────────────────────────────────────────────────────

-- ── Profile ─────────────────────────────────────────────────
GRANT SELECT ON public.profiles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO service_role;

-- ── Community content (anyone read, authenticated write) ────
GRANT SELECT ON public.comments TO anon;
GRANT SELECT, INSERT, UPDATE ON public.comments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.comments TO service_role;

GRANT SELECT ON public.journey_posts TO anon;
GRANT SELECT, INSERT, UPDATE ON public.journey_posts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.journey_posts TO service_role;

-- ── Reflections (Resonance v2) ──────────────────────────────
GRANT SELECT ON public.reflections TO anon;
GRANT SELECT, INSERT ON public.reflections TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reflections TO service_role;

GRANT SELECT ON public.reflection_likes TO anon;
GRANT SELECT, INSERT, DELETE ON public.reflection_likes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reflection_likes TO service_role;

GRANT SELECT ON public.reflection_comments TO anon;
GRANT SELECT, INSERT ON public.reflection_comments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reflection_comments TO service_role;

-- ── Harmony Resonance taxonomy + pipeline ───────────────────
GRANT SELECT ON public.categories TO anon;
GRANT SELECT ON public.categories TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories TO service_role;

GRANT SELECT ON public.channels TO anon;
GRANT SELECT ON public.channels TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.channels TO service_role;

GRANT SELECT ON public.raw_fragments TO anon;
GRANT SELECT, INSERT, UPDATE ON public.raw_fragments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.raw_fragments TO service_role;

GRANT SELECT ON public.distilled_posts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.distilled_posts TO service_role;

GRANT SELECT ON public.master_agent_runs TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.master_agent_runs TO service_role;

-- ── Observability (service_role only, internal) ─────────────
GRANT SELECT, INSERT, UPDATE, DELETE ON public.workflow_events TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.master_agent_logs TO service_role;

-- ── Private user data (own rows only) ───────────────────────
GRANT SELECT, INSERT, UPDATE ON public.submissions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.submissions TO service_role;

-- ── Meditation module ───────────────────────────────────────
GRANT SELECT ON public.meditation_dimensions TO anon;
GRANT SELECT ON public.meditation_dimensions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_dimensions TO service_role;

GRANT SELECT ON public.meditation_subtasks TO anon;
GRANT SELECT ON public.meditation_subtasks TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_subtasks TO service_role;

GRANT SELECT ON public.meditation_combinations TO anon;
GRANT SELECT ON public.meditation_combinations TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_combinations TO service_role;

GRANT SELECT ON public.meditation_harvest_config TO anon;
GRANT SELECT ON public.meditation_harvest_config TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_harvest_config TO service_role;

GRANT SELECT, INSERT, UPDATE ON public.meditation_subtask_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_subtask_attempts TO service_role;

GRANT SELECT, INSERT, UPDATE ON public.meditation_combination_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_combination_attempts TO service_role;

GRANT SELECT, INSERT ON public.meditation_harvest_submissions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meditation_harvest_submissions TO service_role;
