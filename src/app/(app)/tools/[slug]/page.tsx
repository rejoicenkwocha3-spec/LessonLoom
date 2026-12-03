import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTool } from "@/lib/tools";
import { ToolRunner } from "./ToolRunner";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTool((await params).slug); return { title: t?.name ?? "Tool" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const { instruction: _i, ...pub } = tool;
  return <ToolRunner tool={pub} />;
}
