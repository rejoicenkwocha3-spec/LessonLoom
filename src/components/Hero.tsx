import Link from "next/link";
import { Arrow, Burst, Sparkle } from "./ui";

function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[640px] sm:aspect-[5/4]">
      <svg viewBox="0 0 640 512" className="absolute inset-0 h-full w-full" aria-hidden>
        <polygon points="40,430 90,250 170,300 250,120 330,200 420,40 480,150 560,110 610,260 590,430 330,462" fill="#FFD9A8" />
        <polygon points="62,420 108,262 176,312 252,142 332,222 418,66 470,166 552,128 592,268 574,418 330,448" fill="#F8B4D9" opacity=".55" />
      </svg>
      <div className="absolute left-[10%] top-[24%] w-[46%] rotate-[-4deg] rounded-xl bg-white p-4 shadow-card">
        <p className="font-display text-xs font-bold uppercase tracking-wider text-brand">Lesson plan</p>
        <p className="mt-1 font-display text-lg font-bold text-ink-800">The Water Cycle · Gr 5</p>
        <div className="mt-3 space-y-2">{[90, 75, 82, 55].map((w, i) => (<div key={i} className="h-2 rounded-full bg-brand-100" style={{ width: `${w}%` }} />))}</div>
        <div className="mt-3 flex gap-2"><span className="rounded-full bg-sun/30 px-2 py-0.5 text-xs font-semibold text-ink-800">45 min</span><span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">Differentiated</span></div>
      </div>
      <div className="absolute right-[6%] top-[12%] w-[44%] rotate-[3deg] rounded-xl bg-white p-4 shadow-card">
        <p className="font-display text-xs font-bold uppercase tracking-wider text-brand">Writing feedback</p>
        <p className="mt-2 text-sm leading-5 text-ink/80">“Your claim is clear. Next, add one piece of evidence from the text to support your second point.”</p>
        <div className="mt-3 flex items-center gap-2"><span className="h-6 w-6 rounded-full bg-gradient-to-br from-brand to-peach" /><span className="text-xs font-semibold text-ink/60">Kind · specific · actionable</span></div>
      </div>
      <div className="absolute bottom-[10%] right-[12%] w-[52%] rotate-[-2deg] rounded-xl bg-white p-4 shadow-card">
        <p className="font-display text-xs font-bold uppercase tracking-wider text-brand">Rubric</p>
        <div className="mt-2 grid grid-cols-4 gap-1 text-[10px] font-semibold text-ink/70">
          {["Ideas", "Evidence", "Clarity", "Voice"].map((h) => (<div key={h} className="rounded bg-brand-50 p-1 text-center">{h}</div>))}
          {Array.from({ length: 8 }).map((_, i) => (<div key={i} className="h-5 rounded bg-ink/5" />))}
        </div>
      </div>
      <Sparkle className="absolute left-[4%] top-[14%] animate-twinkle text-white" size={34} />
      <Sparkle className="absolute right-[2%] top-[4%] animate-twinkle text-brand" size={44} />
      <Burst className="absolute bottom-[8%] left-[28%] animate-floaty" color="#7B3AF5" size={90} />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFA94D] via-[#C7708F] to-[#7B2FF7] text-white">
      <Burst className="absolute -left-16 bottom-16 hidden sm:block" color="#6D28F0" size={300} />
      <Sparkle className="absolute left-[44%] top-24 animate-twinkle text-white" size={26} />
      <div className="container-x relative grid items-center gap-8 pb-20 pt-14 lg:min-h-[640px] lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <div>
          <h1 className="text-[46px] font-bold leading-[1.04] sm:text-6xl lg:text-[68px]">The AI platform for Education</h1>
          <p className="mt-6 max-w-lg text-xl leading-8 text-white/95">Safe, classroom-ready AI that supports teachers, sparks creativity, and helps every student learn with confidence.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/signup" className="btn-light !px-7 !py-4 text-lg">Get started <Arrow /></Link>
            <Link href="/login" className="btn-outline-light !px-7 !py-4 text-lg">Sign in <Arrow /></Link>
          </div>
        </div>
        <HeroArt />
      </div>
      <div className="relative border-t border-white/15">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-8 font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
          {["Lesson planning", "Assessment", "Differentiation", "Feedback", "Family communication", "Student tutoring"].map((t) => (<span key={t} className="flex items-center gap-2"><Sparkle size={12} color="#FFC83D" />{t}</span>))}
        </div>
      </div>
    </section>
  );
}
