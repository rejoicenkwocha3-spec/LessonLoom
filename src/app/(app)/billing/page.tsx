import type { Metadata } from "next";
import { getAccount } from "@/lib/account";
import { PLANS } from "@/lib/plans";
import { Check } from "@/components/ui";
export const metadata: Metadata = { title: "Billing" };
export default async function Page() {
  const acct = (await getAccount())!;
  const pct = Math.min(100, (acct.used / acct.plan.limit) * 100);
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold text-ink-800">Billing & usage</h1>
      <div className="card mt-8 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Current plan</p><p className="mt-1 font-display text-4xl font-extrabold text-ink-800">{acct.plan.name}</p>
          {acct.sub?.current_period_end && <p className="mt-1 text-sm text-ink/60">Renews / ends {new Date(acct.sub.current_period_end).toLocaleDateString()}</p>}</div>
          <p className="text-right"><span className="font-display text-3xl font-bold text-brand">{acct.used}</span><span className="text-ink/60"> / {acct.plan.limit} generations this month</span></p></div>
        <div className="mt-4 h-3 rounded-full bg-brand-100"><div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} /></div>
      </div>
      <h2 className="mt-12 text-2xl font-bold text-ink-800">Upgrade</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {PLANS.filter((p) => p.id !== "free").map((p) => (
          <div key={p.id} className={`card flex flex-col p-6 ${p.id === acct.plan.id ? "border-2 border-brand" : ""}`}>
            <h3 className="font-display text-xl font-bold">{p.name}</h3><p className="mt-1 font-display text-3xl font-extrabold text-brand">{p.price}<span className="text-sm font-medium text-ink/50"> / month</span></p>
            <ul className="my-4 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check />{f}</li>)}</ul>
            {p.id === acct.plan.id ? <span className="btn-outline pointer-events-none">Current plan</span> : <a className="btn-primary" target="_blank" rel="noopener noreferrer" href={p.href}>Choose {p.name}</a>}
          </div>))}
      </div>
      <p className="mt-6 rounded-xl bg-brand-50 p-4 text-sm text-ink/75">Checkout opens on Selar. Use <strong>{acct.user.email}</strong> as the checkout email. Your plan is switched on after payment is verified, not just when you return from checkout. Need help? <a className="font-semibold text-brand underline" href="/contact">Contact us</a>.</p>
    </div>
  );
}
