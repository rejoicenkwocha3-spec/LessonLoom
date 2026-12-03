import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, Checklist, Arrow, Sparkle } from "@/components/ui";
import { ToolCard } from "@/components/ToolCard";
import { TOOLS } from "@/lib/tools";
export const metadata: Metadata = { title: 'AI for Teachers' };
const BLOCKS = [
      { t: 'Plan in minutes', d: 'Generate lessons, units and slide outlines with objectives, timing and checks for understanding built in.' },
      { t: 'Differentiate with ease', d: 'Tier any task into support, on-level and challenge versions, or rewrite text for a new reading level.' },
      { t: 'Feedback that sounds human', d: 'Get specific strengths and next steps on student writing, and edit them into your own voice.' },
];
export default function Page() {
  const tools = TOOLS.filter((t) => t.audience === "teacher");
  return (
    <>
      <PageHero eyebrow='AI for Teachers' title='Save time. Spark creativity. Personalize learning.' sub='Plan lessons, build assessments and give meaningful feedback in a fraction of the time, then spend that time on your students.'>
        <Link href="/signup" className="btn-light">Get started <Arrow /></Link>
        <Link href="/login" className="btn-outline-light">Sign in <Arrow /></Link>
      </PageHero>
      <section className="py-20"><div className="container-x">
        <SectionHead title="What you can do" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BLOCKS.map((b) => (<div key={b.t} className="card p-8"><Sparkle className="text-brand" size={28} /><h3 className="mt-4 text-2xl font-bold text-ink-800">{b.t}</h3><p className="mt-3 leading-7 text-ink/75">{b.d}</p></div>))}
        </div>
      </div></section>
      <section className="bg-white py-20"><div className="container-x">
        <SectionHead eyebrow="Included tools" title="Ready-made workflows" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{tools.map((t) => (<ToolCard key={t.slug} tool={t} href="/signup" />))}</div>
      </div></section>
      <section className="py-20"><div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div><p className="eyebrow">Why it works</p><h2 className="mt-3 text-4xl font-bold text-ink-800">Designed around real school days</h2></div>
        <Checklist cols={1} items={['Every result is an editable draft you stay in control of', 'Save, search and revisit everything you generate', 'Copy or download results to use anywhere', 'Works for any subject and grade from K to college']} />
      </div></section>
    </>
  );
}
