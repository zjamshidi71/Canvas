-- ===========================================================================
-- Accessibility: store the AI-generated image description ("alt text") so
-- screen readers can describe each artwork, instead of just reading its title.
-- Run once in Supabase → SQL Editor → New query → Run.
-- ===========================================================================
ALTER TABLE artworks ADD COLUMN IF NOT EXISTS alt_text TEXT NOT NULL DEFAULT '';
