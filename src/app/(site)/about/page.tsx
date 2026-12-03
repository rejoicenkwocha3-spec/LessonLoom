import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, Sparkle, Arrow } from "@/components/ui";
export const metadata: Metadata = { title: "About" };
export default function Page() {
  return (<>
    <PageHero eyebrow="About LessonLoom" title="Weaving time back into the school day" sub="We build AI that supports educators rather than replacing them." />
    <section className="py-20"><div className="container-x grid gap-12 lg:grid-cols-2">
      <div><SectionHead center={false} title="Why we exist" /><p className="mt-6 text-lg leading-8 text-ink/80">Teaching is full of invisible work: planning, differentiating, marking, writing home. LessonLoom takes the first draft of that work off your plate so your attention can go where it matters, with your students.</p><p className="mt-4 text-lg leading-8 text-ink/80">The name comes from how we think about learning: many threads (content, pacing, support, feedback) woven into one coherent experience.</p></div>
      <div className="grid gap-5 sm:grid-cols-2">{[["Teacher in the loop","Every output is a draft you review and own."],["Privacy first","Your work is private to your account."],["Learning over shortcuts","Student tools guide thinking, not copying."],["Practical, not flashy","Tools built around real planning periods."]].map(([t, d]) => (<div key={t} className="card p-6"><Sparkle className="text-brand" size={24} /><h3 className="mt-3 text-xl font-bold text-ink-800">{t}</h3><p className="mt-2 text-ink/70">{d}</p></div>))}</div>
    </div></section>
    <section className="bg-white py-20 text-center"><div className="container-x"><SectionHead title="Come build with us" sub="Questions, ideas or partnership enquiries are always welcome." /><Link href="/contact" className="btn-primary mt-8">Contact us <Arrow /></Link></div></section>
  </>);
}
