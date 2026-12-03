import Link from "next/link";
import { Logo } from "./ui";

const COLS = [
  { title: "AI Solutions", links: [["AI for Teachers", "/teachers"], ["AI for Students", "/students"], ["AI for Schools", "/schools"], ["All tools", "/tools"]] },
  { title: "Product", links: [["Pricing", "/pricing"], ["Get started", "/signup"], ["Sign in", "/login"], ["Dashboard", "/dashboard"]] },
  { title: "Resources", links: [["Guides & articles", "/resources"], ["Outcomes", "/outcomes"], ["Trust & safety", "/safety"]] },
  { title: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Privacy", "/privacy"], ["Terms", "/terms"]] },
];
export function SiteFooter() {
  return (
    <footer className="bg-ink-900 text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-white/75">AI that gives educators their time back and helps every student learn with confidence.</p>
          <Link href="/signup" className="btn-light mt-6">Get started free</Link>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-sun">{c.title}</h3>
              <ul className="mt-4 space-y-3">{c.links.map(([l, h]) => (<li key={l}><Link href={h} className="text-white/80 hover:text-white hover:underline">{l}</Link></li>))}</ul>
            </div>))}
        </div>
      </div>
      <div className="border-t border-white/10"><div className="container-x flex flex-col justify-between gap-2 py-6 text-sm text-white/60 sm:flex-row"><p>© {new Date().getFullYear()} LessonLoom. All rights reserved.</p><p>Made for classrooms.</p></div></div>
    </footer>
  );
}
