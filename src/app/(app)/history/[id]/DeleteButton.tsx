"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export function DeleteButton({ id }: { id: string }) {
  const router = useRouter();
  return <button className="rounded-lg border border-red-200 px-4 py-2 font-semibold text-red-600 hover:bg-red-50" onClick={async () => { if (!confirm("Delete this item permanently?")) return; await createClient().from("ll_generations").delete().eq("id", id); router.replace("/history"); router.refresh(); }}>Delete</button>;
}
