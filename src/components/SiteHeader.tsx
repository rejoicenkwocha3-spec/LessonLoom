import { createClient } from "@/lib/supabase/server";
import { NavClient } from "./NavClient";

export async function SiteHeader() {
  let signedIn = false;
  try { const supabase = await createClient(); const { data } = await supabase.auth.getUser(); signedIn = !!data.user; } catch { /* env missing */ }
  return <NavClient signedIn={signedIn} />;
}
