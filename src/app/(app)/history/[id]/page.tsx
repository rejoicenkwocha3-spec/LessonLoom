import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { getAccount } from "@/lib/account";
import { DeleteButton } from "./DeleteButton";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const acct = (await getAccount())!;
  const { data } = await acct.supabase.from("ll_generations").select("id,tool,title,output,created_at").eq("id", id).eq("user_id", acct.user.id).maybeSingle();
  if (!data) notFound();
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/history" className="text-sm font-semibold text-brand hover:underline">← My library</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3"><h1 className="mr-auto text-3xl font-bold text-ink-800">{data.title}</h1><Link href={`/tools/${data.tool}`} className="btn-outline !py-2 !text-base">Run again</Link><DeleteButton id={data.id} /></div>
      <p className="mt-1 text-sm text-ink/50">{new Date(data.created_at).toLocaleString()}</p>
      <article className="card prose-ll mt-6 p-6 sm:p-8"><ReactMarkdown>{data.output}</ReactMarkdown></article>
    </div>
  );
}
