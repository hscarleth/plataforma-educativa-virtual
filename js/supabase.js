
const PEV_URL = "PEGA_AQUI_TU_PROJECT_URL";
const PEV_KEY = "PEGA_AQUI_TU_PUBLISHABLE_KEY";

window.pevSupabase = window.supabase.createClient(
    PEV_URL,
    PEV_KEY
);

