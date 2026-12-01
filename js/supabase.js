
const PEV_URL = "TU_PROJECT_URL";
const PEV_KEY = "TU_PUBLISHABLE_KEY";

window.pevSupabase = window.supabase.createClient(
    PEV_URL,
    PEV_KEY
);

