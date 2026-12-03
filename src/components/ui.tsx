import Link from "next/link";

export function Sparkle({ className = "", color = "currentColor", size = 28 }: { className?: string; color?: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" className={className} fill={color}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
    </svg>
  );
}
export function Burst({ className = "", color = "#6D28F0", size = 120 }: { className?: string; color?: string; size?: number }) {
  const pts = Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; const r = i % 2 ? 26 : 48; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`; }).join(" ");
  return <svg aria-hidden width={size} height={size} viewBox="0 0 100 100" className={className}><polygon points={pts} fill={color} /></svg>;
}

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="LessonLoom home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={44} height={44} className={`h-11 w-11 object-contain ${light ? "rounded-full bg-cream" : "mix-blend-multiply"}`} />
      <span className={`font-display text-[26px] font-extrabold tracking-tight ${light ? "text-white" : "text-brand"}`}>LessonLoom</span>
    </Link>
  );
}
export const Arrow = () => (
  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const Check = ({ className = "" }: { className?: string }) => (
  <span className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white ${className}`}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
  </span>
);
export function Checklist({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-8 gap-y-4 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((i) => (<li key={i} className="flex items-start gap-3 text-[17px] text-ink/85"><Check />{i}</li>))}
    </ul>
  );
}
export function SectionHead({ eyebrow, title, sub, center = true, light = false }: { eyebrow?: string; title: string; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-sky-300" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl ${light ? "text-white" : "text-ink-800"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-white/80" : "text-ink/70"}`}>{sub}</p>}
    </div>
  );
}
export function PageHero({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-peach via-[#C7708F] to-[#7B2FF7] text-white">
      <Burst className="absolute -left-10 top-24 opacity-90" size={220} />
      <Sparkle className="absolute right-[12%] top-12 animate-twinkle text-white" size={30} />
      <Sparkle className="absolute right-[6%] top-28 animate-twinkle text-sun" size={18} />
      <div className="container-x relative py-20 sm:py-28">
        {eyebrow && <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/90">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-xl text-white/90">{sub}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}
