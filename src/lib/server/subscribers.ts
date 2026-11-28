import "server-only";

import { getSupabaseServer } from "./supabase";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Trims and lowercases, then returns the email if it looks valid, otherwise null
export function normalizeEmail(value: unknown): string | null {
  const email = String(value ?? "").trim().toLowerCase();
  return email.length <= 254 && EMAIL.test(email) ? email : null;
}

// Inserts into public.subscribers. A duplicate is not an error, it reports "exists".
export async function addSubscriber(
  email: string,
  source = "site"
): Promise<"added" | "exists"> {
  const { error } = await getSupabaseServer().from("subscribers").insert({ email, source });
  if (!error) return "added";
  if (error.code === "23505") return "exists"; // unique_violation on email
  throw new Error(`Could not save subscriber: ${error.message}`);
}
