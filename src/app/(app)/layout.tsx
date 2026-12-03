import Link from "next/link";
import { redirect } from "next/navigation";
import { getAccount } from "@/lib/account";
import { Logo } from "@/components/ui";

const NAV = [["/dashboard", "Home"], ["/history", "My library"], ["/billing", "Billing"], ["/settings", "Settings"]];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const acct = await getAccount();
  if (!acct) redirect("/login");
  const remaining = Math.max(acct.plan.limit - acct.used, 0);
  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-ink/10 bg-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-3 lg:block lg:py-6"><Logo />
          <form action="/auth/signout" method="post" className="lg:hidden"><button className="text-sm font-semibold text-brand">Log out</button></form></div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:pb-0" aria-label="App">
          {NAV.map(([h, l]) => (<Link key={h} href={h} className="whitespace-nowrap rounded-lg px-4 py-2.5 font-semibold text-ink-800 hover:bg-brand-50 hover:text-brand">{l}</Link>))}
        </nav>
        <div className="hidden px-5 pt-8 lg:block">
          <div className="rounded-xl bg-brand-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">{acct.plan.name} plan</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink-800">{remaining}<span className="text-sm font-medium text-ink/60"> left this month</span></p>
            <div className="mt-2 h-2 rounded-full bg-white"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (acct.used / acct.plan.limit) * 100)}%` }} /></div>
          </div>
          <p className="mt-6 truncate text-sm text-ink/60">{acct.user.email}</p>
          <form action="/auth/signout" method="post"><button className="mt-2 text-sm font-semibold text-brand hover:underline">Log out</button></form>
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 sm:px-10 lg:py-12">
        {!acct.dbReady && <div role="alert" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">The database tables haven&apos;t been created yet. Run <code>supabase/migrations/001_init.sql</code> in the Supabase SQL editor, then refresh.</div>}
        {children}
      </main>
    </div>
  );
}
