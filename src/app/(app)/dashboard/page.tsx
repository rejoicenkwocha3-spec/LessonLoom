import type { Metadata } from "next";
import { getAccount } from "@/lib/account";
import { Sparkle } from "@/components/ui";
import { DashboardTools } from "./DashboardTools";
export const metadata: Metadata = { title: "Dashboard" };

export default async function Page() {
  const acct = (await getAccount())!;
  const { data: favs } = await acct.supabase.from("ll_favorites").select("tool").eq("user_id", acct.user.id);
  const { data: recent } = await acct.supabase.from("ll_generations").select("id,title,created_at").eq("user_id", acct.user.id).order("created_at", { ascending: false }).limit(4);
  return (
    <div className="mx-auto max-w-5xl">
      <div className="text-center">
        <Sparkle className="mx-auto text-brand" size={40} />
        <h1 className="mt-3 text-3xl font-bold text-ink-800 sm:text-4xl">Hi {acct.name}, you&apos;re magic</h1>
        <p className="mt-2 text-ink/65">What would you like to create today?</p>
      </div>
      <DashboardTools favorites={(favs ?? []).map((f) => f.tool)} userId={acct.user.id} />
      {recent && recent.length > 0 && (
        <section className="mt-14"><h2 className="text-xl font-bold text-ink-800">Recent</h2>
          <ul className="mt-4 divide-y divide-ink/10 rounded-xl2 border border-ink/10 bg-white">
            {recent.map((r) => (<li key={r.id}><a href={`/history/${r.id}`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-brand-50"><span className="font-medium text-ink-800">{r.title}</span><span className="shrink-0 text-sm text-ink/50">{new Date(r.created_at).toLocaleDateString()}</span></a></li>))}
          </ul></section>)}
    </div>
  );
}
