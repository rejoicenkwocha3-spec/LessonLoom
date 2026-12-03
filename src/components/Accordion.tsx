"use client";
import { useState } from "react";
export function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((it, i) => (
        <div key={it.title}>
          <button className="flex w-full items-center justify-between gap-4 py-7 text-left font-display text-2xl font-bold text-ink-800 sm:text-[28px]" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {it.title}
            <svg className={`shrink-0 transition ${open === i ? "rotate-180" : ""}`} width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          {open === i && <p className="-mt-2 pb-7 text-lg leading-8 text-ink/80">{it.body}</p>}
        </div>))}
    </div>
  );
}
