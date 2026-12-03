import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, Checklist, Arrow, Sparkle } from "@/components/ui";
import { ToolCard } from "@/components/ToolCard";
import { TOOLS } from "@/lib/tools";
export const metadata: Metadata = { title: 'AI for Students' };
const BLOCKS = [
      { t: 'Guided tutoring', d: "Hints, worked examples and check-for-understanding questions at the student's grade level." },
      { t: 'Study smarter', d: 'Turn class notes into study guides, practice questions and a simple study plan.' },
      { t: 'Coaching, not shortcuts', d: 'The essay coach asks questions and offers structure; it never writes the assignment for you.' },
];
export default function Page() {
  const tools = TOOLS.filter((t) => t.audience === "student");
  return (
    <>
      <PageHero eyebrow='AI for Students' title='Learn confidently. Think critically. Build the future.' sub='Tutoring and study tools that guide students toward understanding instead of handing over answers.'>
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
        <Checklist cols={1} items={['Hint-first responses that build real understanding', 'Age-appropriate language for every grade', 'Teacher-led use keeps students on track', 'Builds practical AI literacy and critical thinking']} />
      </div></section>
    </>
  );
}
