-- =============================================================================
-- Migration 003: Multilingual Internationalization & Localization Support
-- Adds preferred_language to organizations and language tracking on quotes
-- =============================================================================

-- 1. Extend organizations table with user/workspace preferred language
ALTER TABLE organizations
  ADD COLUMN IF NOT EXISTS preferred_language TEXT DEFAULT 'en';

-- 2. Extend quotes table with document-level language
ALTER TABLE quotes
  ADD COLUMN IF NOT EXISTS language TEXT DEFAULT 'en';

-- 3. Index for performance if querying by language
CREATE INDEX IF NOT EXISTS idx_organizations_pref_lang ON organizations(preferred_language);
CREATE INDEX IF NOT EXISTS idx_quotes_language ON quotes(language);
