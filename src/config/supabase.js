import { createClient } from "@supabase/supabase-js";

// Optional safety check (very helpful during development)
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
  console.error("❌ Supabase environment variables missing");
  console.error("SUPABASE_URL:", process.env.SUPABASE_URL);
  console.error("SUPABASE_KEY:", process.env.SUPABASE_KEY);
  throw new Error("Supabase credentials are not set in .env file");
}

export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);