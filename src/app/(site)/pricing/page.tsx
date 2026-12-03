import type { Metadata } from "next";
import Link from "next/link";
import { PLANS } from "@/lib/plans";
import { Check, PageHero, SectionHead, Arrow } from "@/components/ui";
import { Accordion } from "@/components/Accordion";
export const metadata: Metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple plans for every classroom" sub="Start free. Upgrade when LessonLoom becomes part of your weekly routine." />
      <section className="py-20">
        <div className="container-x grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p) => (
            <div key={p.id} className={`card relative flex flex-col p-8 ${p.highlight ? "border-2 border-brand shadow-glow/30" : ""}`}>
              {p.highlight && <span className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Most popular</span>}
              <h3 className="font-display text-2xl font-bold text-ink-800">{p.name}</h3>
              <p className="mt-1 min-h-[48px] text-ink/65">{p.tagline}</p>
              <p className="mt-4 font-display text-5xl font-extrabold text-brand">{p.price}<span className="text-base font-medium text-ink/50"> / month</span></p>
              <ul className="mt-6 flex-1 space-y-3">{p.features.map((f) => (<li key={f} className="flex gap-3 text-ink/85"><Check />{f}</li>))}</ul>
              {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className={`${p.highlight ? "btn-primary" : "btn-outline"} mt-8`}>Choose {p.name} <Arrow /></a> : <Link href="/signup" className="btn-outline mt-8">Get started free</Link>}
            </div>))}
        </div>
        <p className="container-x mt-8 text-center text-ink/60">Checkout is handled securely by Selar. Use the same email as your LessonLoom account; your plan is activated once payment is confirmed.</p>
      </section>
      <section className="bg-white py-20">
        <div className="container-x max-w-3xl">
          <SectionHead title="Questions, answered" />
          <div className="mt-10"><Accordion items={[
            { title: "What counts as a generation?", body: "Each time you run a tool and receive a result, that's one generation. Your allowance resets at the start of every calendar month (UTC)." },
            { title: "How do I upgrade?", body: "Choose a plan, complete checkout on Selar using your account email, and your plan is switched on after payment is verified. You can see your plan and usage on the Billing page." },
            { title: "Can I cancel?", body: "Yes. Contact us and your plan returns to Free at the end of the paid period. Your saved work stays in your account." },
            { title: "Do you offer school pricing?", body: "The School plan suits department leads and small schools. For a wider rollout, get in touch and we'll tailor something." },
          ]} /></div>
        </div>
      </section>
    </>
  );
}
