import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Sparkle } from "@/components/ui";
export const metadata: Metadata = { title: "Resources" };
const POSTS = [
  ["Planning", "A 15-minute weekly planning routine with AI", "Draft the week in one sitting: objectives first, activities second, checks for understanding last."],
  ["Differentiation", "Tiering one task three ways", "A simple pattern for support, on-level and challenge versions that share one learning goal."],
  ["Feedback", "Feedback students actually use", "Why one strength, one priority and one next step beats a page of comments."],
  ["Responsible AI", "Writing prompts without student data", "Use placeholders and context, not names, and still get useful output."],
  ["Assessment", "Better quizzes: vary the thinking", "Mix recall, application and analysis, and write distractors that reveal misconceptions."],
  ["Communication", "Family messages in a warm, clear tone", "Short, specific, jargon-free notes that invite a reply."],
];
export default function Page() {
  return (<>
    <PageHero eyebrow="Resources" title="Practical ideas for AI in the classroom" sub="Short guides you can use this week." />
    <section className="py-20"><div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">{POSTS.map(([c, t, d]) => (<article key={t} className="card flex flex-col p-8"><span className="eyebrow">{c}</span><h3 className="mt-3 text-2xl font-bold text-ink-800">{t}</h3><p className="mt-3 flex-1 leading-7 text-ink/75">{d}</p><Link href="/signup" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand"><Sparkle size={14} />Try it in LessonLoom</Link></article>))}</div></section>
  </>);
}
