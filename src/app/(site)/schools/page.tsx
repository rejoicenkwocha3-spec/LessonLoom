import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, Checklist, Arrow, Sparkle } from "@/components/ui";
import { ToolCard } from "@/components/ToolCard";
import { TOOLS } from "@/lib/tools";
export const metadata: Metadata = { title: 'AI for Schools' };
const BLOCKS = [
      { t: 'Private by default', d: "Each account's work is isolated with database-level Row Level Security." },
      { t: 'Plans that scale', d: 'From individual teachers to department-wide allowances, with usage tracked per account.' },
      { t: 'A guided rollout', d: 'Start with a pilot group, share what works, and expand with confidence.' },
];
export default function Page() {
  const tools = TOOLS.filter((t) => true);
  return (
    <>
      <PageHero eyebrow='AI for Schools' title='Lead with vision. Adopt AI safely. Scale responsibly.' sub='Give your staff capable AI tools with clear guardrails, private accounts and plans that fit how your school works.'>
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
        <Checklist cols={1} items={['Role-based accounts for teachers, students and staff', 'Clear monthly usage allowances and visibility', 'Responsible-use guidance to share with staff', 'Talk to us about a tailored rollout']} />
      </div></section>
    </>
  );
}
