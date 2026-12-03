"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import type { Tool } from "@/lib/tools";

export function ToolRunner({ tool }: { tool: Omit<Tool, "instruction"> }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [out, setOut] = useState<{ id: string; title: string; output: string; remaining?: number } | null>(null);
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input: Record<string, string> = {};
    tool.fields.forEach((fl) => { input[fl.name] = String(f.get(fl.name) ?? ""); });
    setBusy(true); setErr(""); setOut(null);
    try {
      const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tool: tool.slug, input }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) setErr(j.error || "Something went wrong. Please try again.");
      else setOut(j);
    } catch { setErr("Network error. Check your connection and try again."); }
    setBusy(false);
  }
  const copy = async () => { if (!out) return; await navigator.clipboard.writeText(out.output); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const download = () => { if (!out) return; const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([out.output], { type: "text/markdown" })); a.download = `${tool.slug}.md`; a.click(); URL.revokeObjectURL(a.href); };

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/dashboard" className="text-sm font-semibold text-brand hover:underline">← All tools</Link>
      <div className="mt-3 flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-xl text-3xl" style={{ background: tool.tint }}>{tool.icon}</span><div><h1 className="text-3xl font-bold text-ink-800">{tool.name}</h1><p className="text-ink/65">{tool.blurb}</p></div></div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[400px_1fr]">
        <form onSubmit={onSubmit} className="card h-fit space-y-4 p-6">
          {tool.fields.map((f) => (
            <label key={f.name} className="block"><span className="mb-1 block text-sm font-semibold">{f.label}{f.required && <span className="text-brand"> *</span>}</span>
              {f.type === "textarea" ? <textarea name={f.name} required={f.required} rows={6} maxLength={8000} placeholder={f.placeholder} className="input" />
                : f.type === "select" ? <select name={f.name} required={f.required} className="input">{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                : <input name={f.name} required={f.required} maxLength={500} placeholder={f.placeholder} className="input" />}
            </label>))}
          <p className="text-xs text-ink/50">Tip: use placeholders like [Student] instead of real names.</p>
          <button className="btn-primary w-full" disabled={busy}>{busy ? "Generating…" : "Generate ✦"}</button>
        </form>
        <div className="card min-h-[320px] p-6 sm:p-8" aria-live="polite">
          {busy && <div className="space-y-3" role="status" aria-label="Generating"><div className="h-6 w-1/2 animate-pulse rounded bg-brand-100" />{[90, 80, 95, 70, 85].map((w, i) => <div key={i} className="h-4 animate-pulse rounded bg-brand-50" style={{ width: `${w}%` }} />)}</div>}
          {err && <div role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">{err}{err.includes("Upgrade") && <> <Link href="/billing" className="font-semibold underline">Go to Billing</Link></>}</div>}
          {!busy && !err && !out && <p className="grid h-full min-h-[260px] place-items-center text-center text-ink/45">Your result will appear here, and is saved to your library automatically.</p>}
          {out && !busy && (<>
            <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-ink/10 pb-4">
              <span className="mr-auto font-display font-bold text-ink-800">{out.title}</span>
              <button onClick={copy} className="rounded-lg border border-ink/15 px-3 py-1.5 text-sm font-semibold hover:bg-brand-50">{copied ? "Copied ✓" : "Copy"}</button>
              <button onClick={download} className="rounded-lg border border-ink/15 px-3 py-1.5 text-sm font-semibold hover:bg-brand-50">Download</button>
              <Link href={`/history/${out.id}`} className="rounded-lg border border-ink/15 px-3 py-1.5 text-sm font-semibold hover:bg-brand-50">Open in library</Link>
            </div>
            <div className="prose-ll"><ReactMarkdown>{out.output}</ReactMarkdown></div>
            {typeof out.remaining === "number" && <p className="mt-6 text-xs text-ink/50">{out.remaining} generations left this month.</p>}
          </>)}
        </div>
      </div>
    </div>
  );
}
