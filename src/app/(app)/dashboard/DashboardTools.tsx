"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TOOLS } from "@/lib/tools";
import { createClient } from "@/lib/supabase/client";

export function DashboardTools({ favorites, userId }: { favorites: string[]; userId: string }) {
  const [q, setQ] = useState("");
  const [favs, setFavs] = useState(new Set(favorites));
  const list = useMemo(() => TOOLS.filter((t) => `${t.name} ${t.blurb} ${t.category}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => Number(favs.has(b.slug)) - Number(favs.has(a.slug))), [q, favs]);
  async function toggle(slug: string) {
    const supabase = createClient();
    const next = new Set(favs);
    if (next.has(slug)) { next.delete(slug); setFavs(next); await supabase.from("ll_favorites").delete().eq("user_id", userId).eq("tool", slug); }
    else { next.add(slug); setFavs(next); await supabase.from("ll_favorites").insert({ user_id: userId, tool: slug }); }
  }
  return (
    <>
      <div className="mx-auto mt-8 max-w-xl"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tools…" aria-label="Search tools" className="input !rounded-full !px-6 shadow-card" /></div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => (
          <div key={t.slug} className="card relative transition hover:-translate-y-0.5 hover:border-brand/40">
            <Link href={`/tools/${t.slug}`} className="flex gap-4 p-5 pr-12">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl" style={{ background: t.tint }}>{t.icon}</span>
              <span><span className="block font-display font-bold text-ink-800">{t.name}</span><span className="mt-1 block text-sm leading-5 text-ink/65">{t.blurb}</span></span>
            </Link>
            <button onClick={() => toggle(t.slug)} aria-label={favs.has(t.slug) ? `Unfavorite ${t.name}` : `Favorite ${t.name}`} aria-pressed={favs.has(t.slug)} className={`absolute right-3 top-3 text-xl ${favs.has(t.slug) ? "text-sun" : "text-ink/25 hover:text-sun"}`}>{favs.has(t.slug) ? "★" : "☆"}</button>
          </div>))}
        {list.length === 0 && <p className="col-span-full text-center text-ink/60">No tools match “{q}”.</p>}
      </div>
    </>
  );
}
