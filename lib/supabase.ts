import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.nflpickem_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_nflpickem_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
