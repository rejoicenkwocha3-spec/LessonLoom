import type { Metadata } from "next";
import Link from "next/link";
import { getAccount } from "@/lib/account";
import { getTool } from "@/lib/tools";
export const metadata: Metadata = { title: "My library" };
export default async function Page() {
  const acct = (await getAccount())!;
  const { data } = await acct.supabase.from("ll_generations").select("id,tool,title,created_at").eq("user_id", acct.user.id).order("created_at", { ascending: false }).limit(100);
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold text-ink-800">My library</h1>
      <p className="mt-1 text-ink/65">Everything you&apos;ve generated, saved automatically.</p>
      {!data?.length ? (
        <div className="card mt-8 p-10 text-center"><p className="text-ink/70">Nothing here yet.</p><Link href="/dashboard" className="btn-primary mt-4">Create something</Link></div>
      ) : (
        <ul className="mt-8 divide-y divide-ink/10 rounded-xl2 border border-ink/10 bg-white">
          {data.map((g) => (<li key={g.id}><Link href={`/history/${g.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-brand-50"><span className="text-2xl">{getTool(g.tool)?.icon ?? "✦"}</span><span className="min-w-0 flex-1 truncate font-medium text-ink-800">{g.title}</span><span className="shrink-0 text-sm text-ink/50">{new Date(g.created_at).toLocaleDateString()}</span></Link></li>))}
        </ul>)}
    </div>
  );
}
