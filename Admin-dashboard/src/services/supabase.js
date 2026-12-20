import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://ewrredfdrererer.supabase.co";
const supabaseKey = "";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
