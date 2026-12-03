import type { Metadata } from "next";
import { PageHero, SectionHead, Sparkle } from "@/components/ui";
export const metadata: Metadata = { title: "Trust & safety" };
const ITEMS = [
  ["Private accounts", "All saved work is protected by Row Level Security in the database. Queries are scoped to the signed-in user."],
  ["Secure authentication", "Sign-in is handled by Supabase Auth. Sessions use secure, http-only cookies refreshed on the server."],
  ["Server-side AI calls", "AI provider keys never reach the browser. Requests are authenticated and rate-limited by your plan."],
  ["Plans enforced on the server", "Subscription status can only be changed by a trusted administrator, never from the client."],
  ["Human in the loop", "Outputs are drafts. Teachers review, edit and decide what reaches students and families."],
  ["Avoid identifying details", "Prompts encourage placeholders instead of student names, and tools are designed to work without them."],
];
export default function Page() {
  return (<>
    <PageHero eyebrow="Trust and safety" title="Safe, secure AI for schools" sub="Here's exactly how LessonLoom is built to protect you and your students." />
    <section className="py-20"><div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">{ITEMS.map(([t, d]) => (<div key={t} className="card p-8"><Sparkle className="text-brand" size={26} /><h3 className="mt-4 text-xl font-bold text-ink-800">{t}</h3><p className="mt-2 leading-7 text-ink/75">{d}</p></div>))}</div></section>
    <section className="bg-white py-16"><div className="container-x max-w-3xl"><SectionHead title="A note on certifications" /><p className="mt-4 text-center text-ink/70">LessonLoom has not yet completed third-party compliance audits such as SOC 2. We will list certifications here only once they are earned. For a school review, contact us and we&apos;ll share our current practices.</p></div></section>
  </>);
}
