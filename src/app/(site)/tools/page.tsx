import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/ui";
import { ToolCard } from "@/components/ToolCard";
import { TOOLS } from "@/lib/tools";
export const metadata: Metadata = { title: "All tools" };
export default function Page() {
  const groups = Array.from(new Set(TOOLS.map((t) => t.category)));
  return (
    <>
      <PageHero eyebrow="Tool library" title={`${TOOLS.length} tools, one workspace`} sub="Every tool is a real workflow: fill in a few details, generate, edit, save." />
      <section className="py-20"><div className="container-x space-y-16">
        {groups.map((g) => (
          <div key={g}><SectionHead center={false} title={g} />
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{TOOLS.filter((t) => t.category === g).map((t) => (<ToolCard key={t.slug} tool={t} href="/signup" />))}</div></div>))}
      </div></section>
    </>
  );
}
