import type { SupabaseClient, User } from "@supabase/supabase-js";

export async function getSupabaseUser(supabase: SupabaseClient) {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return {
    user: user as User | null,
    error,
  };
}
