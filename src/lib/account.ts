import { createClient } from "@/lib/supabase/server";
import { getPlan } from "@/lib/plans";

export async function getAccount() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const [{ data: profile }, { data: sub, error: subErr }] = await Promise.all([
    supabase.from("ll_profiles").select("full_name,role,school").eq("id", user.id).maybeSingle(),
    supabase.from("ll_subscriptions").select("plan,status,current_period_end").eq("user_id", user.id).maybeSingle(),
  ]);
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await supabase.from("ll_generations").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", start.toISOString());
  const plan = getPlan(sub?.status === "active" ? sub?.plan : "free");
  const name = profile?.full_name || (user.user_metadata?.full_name as string | undefined) || user.email?.split("@")[0] || "there";
  return { supabase, user, profile, sub, plan, used: count ?? 0, name, dbReady: !subErr };
}
