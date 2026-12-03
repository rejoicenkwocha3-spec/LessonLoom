import type { Metadata } from "next";
import { PageHero, SectionHead, Checklist } from "@/components/ui";
export const metadata: Metadata = { title: "Outcomes" };
export default function Page() {
  return (<>
    <PageHero eyebrow="Outcomes" title="What changes when planning gets easier" sub="The goal isn't more content. It's more time and better support for the students in front of you." />
    <section id="time" className="py-20"><div className="container-x grid gap-10 lg:grid-cols-2"><div><p className="eyebrow">Time saved</p><h2 className="mt-3 text-4xl font-bold text-ink-800">Win back your planning hours</h2><p className="mt-4 text-lg text-ink/75">Move from blank page to editable draft in a minute, then spend your energy refining rather than starting over.</p></div><Checklist cols={1} items={["Lesson, unit and slide drafts on demand", "Quizzes with answer keys generated instantly", "Family messages drafted in your tone", "Everything saved so you never redo work"]} /></div></section>
    <section id="learning" className="bg-white py-20"><div className="container-x grid gap-10 lg:grid-cols-2"><div><p className="eyebrow">Student learning</p><h2 className="mt-3 text-4xl font-bold text-ink-800">Support that meets each learner</h2><p className="mt-4 text-lg text-ink/75">Tiered tasks, adjusted reading levels and guided tutoring help more students access the same learning goal.</p></div><Checklist cols={1} items={["Tiered activities in one click", "Texts rewritten for any reading level", "Hint-first tutoring and study guides", "Specific feedback students can act on"]} /></div></section>
    <section className="py-20"><div className="container-x"><SectionHead title="Measure what matters" sub="Your Billing page shows monthly usage so you can see how LessonLoom fits your routine." /></div></section>
  </>);
}
