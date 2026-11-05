import { createClient } from "@supabase/supabase-js";
import { hasSupabaseEnv } from "@/lib/supabase/env";

/**
 * Cookie-free anon client for public content reads.
 * Avoids forcing dynamic rendering via next/headers cookies().
 */
export function tryCreatePublicClient() {
  if (!hasSupabaseEnv()) return null;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
