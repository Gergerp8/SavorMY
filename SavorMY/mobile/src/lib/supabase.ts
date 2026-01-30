import { createClient } from "@supabase/supabase-js";

// Put these in app.json extra later if you want.
// For now keep it safe so it doesn't crash builds.
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

export const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
