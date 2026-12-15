-- ─────────────────────────────────────────────────────────────
-- Migration: Create reflection reactions (likes + comments)
-- Resonance v2 — per-reflection likes and inline comments.
-- ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.reflection_likes (
  reflection_id uuid NOT NULL REFERENCES public.reflections(id) ON DELETE CASCADE,
  user_id       uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (reflection_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.reflection_comments (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reflection_id uuid NOT NULL REFERENCES public.reflections(id) ON DELETE CASCADE,
  user_id       uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content       text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reflection_comments_reflection
  ON reflection_comments (reflection_id, created_at);

ALTER TABLE public.reflection_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reflection_comments ENABLE ROW LEVEL SECURITY;

-- ── Likes: everyone can read; users manage only their own ──
DROP POLICY IF EXISTS "Anyone can read likes" ON public.reflection_likes;
CREATE POLICY "Anyone can read likes" ON public.reflection_likes
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can like" ON public.reflection_likes;
CREATE POLICY "Users can like" ON public.reflection_likes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can unlike" ON public.reflection_likes;
CREATE POLICY "Users can unlike" ON public.reflection_likes
  FOR DELETE USING (auth.uid() = user_id);

-- ── Comments: everyone can read; users insert only their own ──
DROP POLICY IF EXISTS "Anyone can read comments" ON public.reflection_comments;
CREATE POLICY "Anyone can read comments" ON public.reflection_comments
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can insert comments" ON public.reflection_comments;
CREATE POLICY "Users can insert comments" ON public.reflection_comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── Data API grants ──
GRANT SELECT ON public.reflection_likes TO anon;
GRANT SELECT, INSERT, DELETE ON public.reflection_likes TO authenticated;
GRANT SELECT, INSERT, DELETE ON public.reflection_likes TO service_role;

GRANT SELECT ON public.reflection_comments TO anon;
GRANT SELECT, INSERT ON public.reflection_comments TO authenticated;
GRANT SELECT, INSERT, DELETE ON public.reflection_comments TO service_role;
