-- ─────────────────────────────────────────────────────────────
-- Migration: Enforce username rule on profiles.display_name
-- Username = 1–10 characters, English letters and digits only.
-- ─────────────────────────────────────────────────────────────

-- 1. Fix existing non-conforming values before adding the constraint.
UPDATE public.profiles SET display_name = 'testuser0' WHERE display_name = 'Test User 0';
UPDATE public.profiles SET display_name = 'testuser1' WHERE display_name = 'Test User 1';
UPDATE public.profiles SET display_name = 'testuser2' WHERE display_name = 'Test User 2';
UPDATE public.profiles SET display_name = 'testuser3' WHERE display_name = 'Test User 3';
UPDATE public.profiles SET display_name = 'testuser4' WHERE display_name = 'Test User 4';

-- 2. Add the CHECK constraint.
ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_display_name_check;
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_display_name_check
  CHECK (display_name ~ '^[A-Za-z0-9]{1,10}$');

-- 3. Keep the signup trigger fallback compliant so signups without a
--    display_name (e.g. created outside the app) never violate the CHECK.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  candidate text;
BEGIN
  candidate := new.raw_user_meta_data->>'display_name';
  IF candidate IS NULL OR candidate !~ '^[A-Za-z0-9]{1,10}$' THEN
    candidate := COALESCE(
      NULLIF(
        left(
          regexp_replace(split_part(new.email, '@', 1), '[^A-Za-z0-9]', '', 'g'),
          10
        ),
        ''
      ),
      'user'
    );
  END IF;

  INSERT INTO public.profiles (id, display_name)
  VALUES (new.id, candidate);
  RETURN new;
END;
$$;
