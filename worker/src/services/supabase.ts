import { createClient } from "@supabase/supabase-js";

export function createSupabaseAdminClient(
  supabaseUrl: string,
  supabaseServiceRoleKey: string
) {
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

