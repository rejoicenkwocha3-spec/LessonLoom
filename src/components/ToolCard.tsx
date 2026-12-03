import Link from "next/link";
import type { Tool } from "@/lib/tools";
export function ToolCard({ tool, href }: { tool: Tool; href: string }) {
  return (
    <Link href={href} className="card group flex gap-4 p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-glow/40">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-3xl" style={{ background: tool.tint }}>{tool.icon}</span>
      <span>
        <span className="block font-display text-lg font-bold text-ink-800 group-hover:text-brand">{tool.name}</span>
        <span className="mt-1 block text-sm leading-5 text-ink/70">{tool.blurb}</span>
      </span>
    </Link>
  );
}
