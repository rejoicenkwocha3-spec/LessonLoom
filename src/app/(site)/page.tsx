import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Accordion } from "@/components/Accordion";
import { Arrow, Checklist, SectionHead, Sparkle, Burst } from "@/components/ui";
import { TOOLS } from "@/lib/tools";

const TRUST = [
  { title: "Your work stays yours", body: "Every lesson, rubric and draft you save is private to your account and protected by database-level Row Level Security, so other users can't read it, even by accident." },
  { title: "Built to keep students' details out", body: "Our tools are designed to work without names or identifying details. Prompts nudge you to use placeholders like [Student], and nothing is shared between accounts." },
  { title: "Responsible AI for education", body: "Outputs are drafts for a professional to review. Tutoring tools guide students with hints and questions instead of handing over finished answers." },
];
const QUOTES = [
  { q: "I planned a whole week of differentiated reading groups during one planning period.", n: "Sample feedback", r: "Upper elementary teacher" },
  { q: "The feedback tool gives me a starting point that sounds like me, and I edit from there.", n: "Sample feedback", r: "High school English teacher" },
  { q: "Our department finally has one place for rubrics and shared planning.", n: "Sample feedback", r: "Department lead" },
];

export default function Home() {
  const loop = [...TOOLS, ...TOOLS];
  return (
    <>
      <Link href="/pricing" className="block bg-gradient-to-r from-ink-800 via-brand to-ink-800 py-3 text-center text-[15px] font-medium text-white">
        New: the Presentation Generator turns any topic into classroom-ready slides. <span className="font-semibold underline">Try it free →</span>
      </Link>
      <Hero />

      {/* Built for learning */}
      <section className="relative overflow-hidden bg-ink-800 py-24 text-white">
        <Sparkle className="absolute left-[18%] top-6 animate-twinkle text-fuchsia-400" size={44} />
        <Sparkle className="absolute left-[14%] top-14 text-blue-400" size={30} />
        <div className="container-x relative">
          <SectionHead light eyebrow="Built for learning" title="Amplify educator impact, unlock student potential" />
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
            <ul className="divide-y divide-white/25">
              {[["Personalize learning with purpose", "#E9D5FF"], ["Strengthen student outcomes", "#FFC83D"], ["Free up time for meaningful work", "#38BDF8"]].map(([t, c]) => (
                <li key={t} className="flex items-center gap-4 py-9 font-display text-2xl font-semibold sm:text-3xl first:pt-0 last:pb-0"><Sparkle color={c} size={30} />{t}</li>))}
            </ul>
            <div className="rounded-2xl bg-cream p-3 shadow-glow">
              <div className="flex items-center gap-2 border-b border-ink/10 px-3 py-2"><span className="font-display text-lg font-extrabold text-brand">LessonLoom</span><span className="ml-auto flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="h-2.5 w-2.5 rounded-full bg-brand-100" />)}</span></div>
              <div className="px-4 py-8 text-center"><Sparkle className="mx-auto text-brand" size={34} /><p className="mt-2 font-display text-xl font-bold text-ink-800">Hi Ms. Johnson, you&apos;re magic</p><div className="mx-auto mt-4 h-10 max-w-md rounded-lg border border-ink/10 bg-white" /></div>
              <div className="grid grid-cols-2 gap-2 px-2 pb-2 sm:grid-cols-3">
                {TOOLS.slice(0, 6).map((t) => (<div key={t.slug} className="flex items-center gap-2 rounded-lg border border-ink/10 bg-white p-3 text-xs font-semibold text-ink-800"><span className="text-xl">{t.icon}</span>{t.name}</div>))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tool marquee */}
      <section className="overflow-hidden bg-gradient-to-b from-[#FFF3C4] to-cream py-10" aria-label="Tools">
        <div className="flex w-max animate-marquee gap-6 pr-6 hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <div key={i} className="card flex w-[360px] items-start gap-4 p-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-3xl" style={{ background: t.tint }}>{t.icon}</span>
              <div><p className="font-display text-lg font-bold text-ink-800">{t.name}</p><p className="mt-1 text-sm text-ink/70">{t.blurb}</p></div>
            </div>))}
        </div>
      </section>

      <section className="py-20"><div className="container-x"><SectionHead title="An AI education platform for every classroom and learner" /></div></section>

      {/* Audience blocks */}
      <section className="space-y-6 pb-24">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card lg:grid-cols-2">
            <div className="p-8 sm:p-14">
              <p className="eyebrow">AI for Schools</p>
              <h3 className="mt-3 text-4xl font-bold leading-tight text-ink-800">Lead with vision.<br />Adopt AI safely.<br />Scale responsibly.</h3>
              <div className="mt-8"><Checklist items={["Private by default", "Role-based accounts", "Usage and plan tracking", "Shared department plans", "Clear guardrails", "Structured rollout support"]} /></div>
              <Link href="/schools" className="btn-outline mt-10">Explore AI for Schools <Arrow /></Link>
            </div>
            <div className="relative min-h-[320px] bg-gradient-to-br from-ink-700 via-brand to-fuchsia-500">
              <Burst className="absolute -right-8 -top-8" color="#FFC83D" size={220} />
              <div className="absolute inset-8 flex flex-col justify-end"><div className="rounded-2xl bg-white/95 p-6 shadow-card"><p className="eyebrow">Admin view</p><p className="mt-2 font-display text-2xl font-bold text-ink-800">Rollout at a glance</p><div className="mt-4 space-y-2">{[78, 54, 91].map((w, i) => (<div key={i} className="h-2.5 rounded-full bg-brand-100"><div className="h-full rounded-full bg-brand" style={{ width: `${w}%` }} /></div>))}</div></div></div>
            </div>
          </div>
        </div>
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card lg:grid-cols-2">
            <div className="relative order-2 min-h-[320px] bg-gradient-to-br from-peach via-[#E8788F] to-brand lg:order-1">
              <Sparkle className="absolute left-10 top-10 animate-twinkle text-white" size={40} />
              <div className="absolute inset-8 grid place-items-center"><div className="w-full max-w-sm rotate-[-2deg] rounded-2xl bg-white p-6 shadow-card"><p className="eyebrow">Today&apos;s plan</p><ul className="mt-3 space-y-2 font-medium text-ink-800">{["Hook: water cycle demo", "Mini-lesson & notes", "Tiered practice stations", "Exit ticket"].map((x) => (<li key={x} className="flex gap-2"><span className="text-brand">✦</span>{x}</li>))}</ul></div></div>
            </div>
            <div className="order-1 p-8 sm:p-14 lg:order-2">
              <p className="eyebrow">AI for Teachers</p>
              <h3 className="mt-3 text-4xl font-bold leading-tight text-ink-800">Save time.<br />Spark creativity.<br />Personalize learning.</h3>
              <div className="mt-8"><Checklist items={[`${TOOLS.filter((t) => t.audience === "teacher").length}+ teacher tools`, "Saved history", "Tiered differentiation", "Feedback in your voice", "Copy & download", "Family messages"]} /></div>
              <Link href="/teachers" className="btn-outline mt-10">Explore AI for Teachers <Arrow /></Link>
            </div>
          </div>
        </div>
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card lg:grid-cols-2">
            <div className="p-8 sm:p-14">
              <p className="eyebrow">AI for Students</p>
              <h3 className="mt-3 text-4xl font-bold leading-tight text-ink-800">Learn confidently.<br />Think critically.<br />Build the future.</h3>
              <div className="mt-8"><Checklist items={["Guided, hint-first tutoring", "Study guides from notes", "Essay coaching, not essay writing", "Built to grow AI literacy"]} /></div>
              <Link href="/students" className="btn-outline mt-10">Explore AI for Students <Arrow /></Link>
            </div>
            <div className="relative min-h-[320px] bg-gradient-to-br from-sky-400 via-brand to-ink-700">
              <Burst className="absolute bottom-6 right-6 animate-floaty" color="#FFC83D" size={120} />
              <div className="absolute inset-8 flex items-center"><div className="w-full space-y-3"><div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white p-4 text-sm font-medium text-ink-800 shadow-card">How do I add 1/3 and 1/4?</div><div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-cream p-4 text-sm text-ink-800 shadow-card">Good question. What do you notice about the denominators? Try finding a number both 3 and 4 divide into. 🍎</div></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="relative overflow-hidden pb-24">
        <div className="h-24 bg-gradient-to-b from-brand to-brand-400" />
        <Burst className="absolute -left-10 top-0" color="#34D399" size={200} />
        <div className="container-x grid gap-12 pt-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Trust and safety</p>
            <h2 className="mt-3 text-4xl font-bold text-ink-800 sm:text-5xl">Safe, secure AI for schools</h2>
            <div className="mt-10"><Accordion items={TRUST} /></div>
            <Link href="/safety" className="btn-outline mt-10">Learn about trust & safety <Arrow /></Link>
          </div>
          <div className="grid place-items-center">
            <div className="relative w-full max-w-md bg-gradient-to-br from-brand to-brand-400 p-8 shadow-glow [clip-path:polygon(0_0,100%_0,100%_72%,50%_100%,0_72%)] pb-28">
              <div className="grid grid-cols-3 gap-4">
                {["Row Level Security", "Private by default", "Encrypted in transit", "Role-based", "Usage limits", "Human review"].map((b) => (<div key={b} className="grid aspect-square place-items-center rounded-full bg-white/95 p-2 text-center text-[11px] font-bold leading-tight text-ink-800">{b}</div>))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden bg-ink-800 py-24 text-white">
        <Sparkle className="absolute left-[8%] top-10 text-violet-300" size={80} />
        <div className="container-x relative">
          <SectionHead light title="Why teachers love LessonLoom" sub="Hear from the educators who inspire everything we build." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {QUOTES.map((x) => (
              <figure key={x.q} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8">
                <Sparkle color="#FFC83D" size={26} />
                <blockquote className="mt-5 flex-1 text-lg leading-8 text-white/90">{x.q}</blockquote>
                <figcaption className="mt-8 border-t border-white/15 pt-4 text-sm"><span className="font-semibold">{x.n}</span><br /><span className="text-white/60">{x.r}</span></figcaption>
              </figure>))}
          </div>
          <p className="mt-6 text-center text-xs text-white/50">Placeholder feedback shown for layout. Replace with verified educator testimonials before launch.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-peach via-[#C7708F] to-brand px-8 py-16 text-center text-white sm:py-20">
            <Sparkle className="absolute left-10 top-8 animate-twinkle" size={36} /><Burst className="absolute -right-10 -bottom-10" color="#FFC83D" size={200} />
            <h2 className="relative mx-auto max-w-2xl text-4xl font-bold sm:text-5xl">Give your week back with LessonLoom</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/90">Create a free account and make your first lesson in minutes. No card required.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn-light !py-4">Get started <Arrow /></Link><Link href="/login" className="btn-outline-light !py-4">Sign in <Arrow /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
