import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const ENQUIRIES_TABLE = "ac_enquiries";

export type EnquiryRow = {
  name: string;
  phone: string;
  email: string | null;
  service: string | null;
  area: string | null;
  message: string | null;
  source_page: string | null;
  form: string | null;
};

let client: SupabaseClient | null = null;

// Server-only client using the service role key (bypasses RLS). Never import
// this from a client component.
export function getSupabase(): SupabaseClient | null {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;
  client ??= createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
