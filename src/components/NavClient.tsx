"use client";
import Link from "next/link";
import { useState } from "react";
import { Arrow, Logo } from "./ui";

const MENUS: { label: string; items: { href: string; title: string; desc: string }[] }[] = [
  { label: "AI Solutions", items: [
    { href: "/teachers", title: "AI for Teachers", desc: "Plan, assess and give feedback faster" },
    { href: "/students", title: "AI for Students", desc: "Guided tutoring and study support" },
    { href: "/schools", title: "AI for Schools", desc: "Adopt AI safely and scale responsibly" },
    { href: "/tools", title: "All Tools", desc: "Browse the full tool library" } ] },
  { label: "Outcomes", items: [
    { href: "/outcomes#time", title: "Time saved", desc: "Win back planning hours" },
    { href: "/outcomes#learning", title: "Student learning", desc: "Personalised support that scales" },
    { href: "/safety", title: "Trust & safety", desc: "How we protect your data" } ] },
  { label: "Resources", items: [
    { href: "/resources", title: "Guides & articles", desc: "Practical AI-in-class ideas" },
    { href: "/about", title: "About LessonLoom", desc: "Our story and principles" },
    { href: "/contact", title: "Contact & support", desc: "We're here to help" } ] },
];

export function NavClient({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <div className="container-x flex h-[84px] items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {MENUS.map((m) => (
              <div key={m.label} className="group relative">
                <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-[17px] font-medium text-brand hover:bg-brand-50" aria-haspopup="true">
                  {m.label}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                <div className="invisible absolute left-0 top-full z-50 w-80 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="card p-2">
                    {m.items.map((i) => (
                      <Link key={i.href} href={i.href} className="block rounded-lg px-4 py-3 hover:bg-brand-50">
                        <span className="block font-semibold text-ink-800">{i.title}</span><span className="text-sm text-ink/65">{i.desc}</span>
                      </Link>))}
                  </div>
                </div>
              </div>
            ))}
            <Link href="/pricing" className="rounded-lg px-3 py-2 text-[17px] font-medium text-brand hover:bg-brand-50">Pricing</Link>
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          {signedIn ? (
            <Link href="/dashboard" className="btn-primary !py-2.5">Open dashboard <Arrow /></Link>
          ) : (<>
            <Link href="/login" className="px-4 py-2 text-[17px] font-medium text-brand hover:underline">Sign in</Link>
            <Link href="/signup" className="btn-primary !py-2.5">Get started <Arrow /></Link>
          </>)}
        </div>
        <button className="rounded-lg p-2 text-brand lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-84px)] overflow-y-auto border-t border-ink/10 bg-cream lg:hidden">
          <div className="container-x space-y-1 py-4">
            {MENUS.map((m) => (
              <div key={m.label}>
                <button className="flex w-full items-center justify-between py-3 text-lg font-semibold text-brand" onClick={() => setSub(sub === m.label ? null : m.label)} aria-expanded={sub === m.label}>
                  {m.label}<span>{sub === m.label ? "–" : "+"}</span>
                </button>
                {sub === m.label && <div className="mb-2 space-y-1 border-l-2 border-brand/20 pl-4">{m.items.map((i) => (<Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-ink/80">{i.title}</Link>))}</div>}
              </div>
            ))}
            <Link href="/pricing" onClick={() => setOpen(false)} className="block py-3 text-lg font-semibold text-brand">Pricing</Link>
            <div className="grid gap-3 pt-3">
              {signedIn ? <Link href="/dashboard" className="btn-primary" onClick={() => setOpen(false)}>Open dashboard</Link> : (<>
                <Link href="/signup" className="btn-primary" onClick={() => setOpen(false)}>Get started</Link>
                <Link href="/login" className="btn-outline" onClick={() => setOpen(false)}>Sign in</Link></>)}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
