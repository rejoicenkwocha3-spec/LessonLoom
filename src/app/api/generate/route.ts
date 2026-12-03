import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { buildPrompt, getTool } from "@/lib/tools";
import { getPlan } from "@/lib/plans";

export const maxDuration = 60;
const Body = z.object({ tool: z.string().min(1), input: z.record(z.string().max(8000)) });

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const tool = getTool(parsed.data.tool);
  if (!tool) return NextResponse.json({ error: "Unknown tool." }, { status: 404 });
  const missing = tool.fields.filter((f) => f.required && !parsed.data.input[f.name]?.trim());
  if (missing.length) return NextResponse.json({ error: `Please fill in: ${missing.map((m) => m.label).join(", ")}.` }, { status: 400 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI generation isn't configured yet (missing GEMINI_API_KEY on the server)." }, { status: 503 });

  // Quota: plan allowance minus generations this calendar month (UTC).
  const { data: sub, error: subErr } = await supabase.from("ll_subscriptions").select("plan,status").eq("user_id", user.id).maybeSingle();
  if (subErr) return NextResponse.json({ error: "Database isn't set up yet. Run supabase/migrations/001_init.sql." }, { status: 503 });
  const plan = getPlan(sub?.status === "active" ? sub?.plan : "free");
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await supabase.from("ll_generations").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", start.toISOString());
  if ((count ?? 0) >= plan.limit) return NextResponse.json({ error: `You've used all ${plan.limit} generations on the ${plan.name} plan this month. Upgrade on the Billing page.` }, { status: 402 });

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  let output = "";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: buildPrompt(tool, parsed.data.input) }] }], generationConfig: { temperature: 0.7, maxOutputTokens: 4096 } }),
      signal: AbortSignal.timeout(55000),
    });
    const j = await r.json();
    if (!r.ok) return NextResponse.json({ error: `The AI service returned an error (${r.status}). Please try again.` }, { status: 502 });
    output = (j?.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("").trim();
  } catch {
    return NextResponse.json({ error: "The AI service timed out. Please try again." }, { status: 504 });
  }
  if (!output) return NextResponse.json({ error: "The AI returned an empty response (it may have been blocked). Try rephrasing." }, { status: 502 });

  const title = `${tool.name}: ${parsed.data.input.topic || parsed.data.input.assignment || parsed.data.input.purpose || parsed.data.input.question || "Untitled"}`.slice(0, 120);
  const { data: saved, error } = await supabase.from("ll_generations").insert({ user_id: user.id, tool: tool.slug, title, input: parsed.data.input, output }).select("id").single();
  if (error) return NextResponse.json({ error: "Generated, but saving failed.", output }, { status: 500 });
  return NextResponse.json({ id: saved.id, title, output, remaining: plan.limit - (count ?? 0) - 1 });
}
