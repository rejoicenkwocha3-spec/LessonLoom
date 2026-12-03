"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending"); setErr("");
    const { error } = await createClient().from("ll_contact_messages").insert({ name: String(f.get("name")), email: String(f.get("email")), topic: String(f.get("topic")), message: String(f.get("message")) });
    if (error) { setState("error"); setErr("We couldn't send that just now. Please try again in a moment."); return; }
    setState("done");
  }
  if (state === "done") return <div className="card p-10 text-center"><h2 className="text-3xl font-bold text-ink-800">Thank you!</h2><p className="mt-3 text-ink/70">Your message is in. We&apos;ll reply by email.</p></div>;
  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-8">
      <label className="block"><span className="mb-1 block font-semibold">Name</span><input name="name" required maxLength={200} className="input" /></label>
      <label className="block"><span className="mb-1 block font-semibold">Email</span><input name="email" type="email" required maxLength={320} className="input" /></label>
      <label className="block"><span className="mb-1 block font-semibold">Topic</span><select name="topic" className="input"><option>General question</option><option>Account help</option><option>Billing</option><option>School / district enquiry</option></select></label>
      <label className="block"><span className="mb-1 block font-semibold">Message</span><textarea name="message" required minLength={5} maxLength={4000} rows={6} className="input" /></label>
      {state === "error" && <p role="alert" className="text-sm font-medium text-red-600">{err}</p>}
      <button className="btn-primary w-full" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
