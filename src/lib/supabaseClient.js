import { createClient } from "@supabase/supabase-js";

// Ces variables sont injectées par Vite depuis .env.local (dev)
// et depuis les Environment Variables du projet Vercel (production).
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Exemple d'utilisation future : enregistrer une inscription à la liste
 * d'attente ou tracker un clic sur le bouton d'achat dans une table Supabase.
 *
 * await supabase.from("leads").insert({ email, source: "landing_page" });
 */
