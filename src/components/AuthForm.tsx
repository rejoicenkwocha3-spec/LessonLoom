"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const safeNext = () => {
  const n = new URLSearchParams(window.location.search).get("next");
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard";
};
function friendly(msg: string) {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "That email and password don't match. Please check and try again.";
  if (m.includes("already registered") || m.includes("already been registered")) return "An account with this email already exists. Try signing in instead.";
  if (m.includes("rate limit") || m.includes("too many")) return "Too many attempts. Please wait a minute and try again.";
  if (m.includes("password") && m.includes("character")) return "Your password must be at least 8 characters.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Check your inbox for the link.";
  return msg;
}

function Shell({ title, sub, children, footer }: { title: string; sub: string; children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <div className="w-full max-w-md rounded-3xl bg-cream p-8 shadow-glow sm:p-10">
      <h1 className="text-3xl font-bold text-ink-800">{title}</h1>
      <p className="mt-2 text-ink/70">{sub}</p>
      <div className="mt-7">{children}</div>
      <div className="mt-6 text-center text-[15px] text-ink/70">{footer}</div>
    </div>
  );
}
const Err = ({ msg }: { msg: string }) => (msg ? <p role="alert" data-testid="auth-error" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{msg}</p> : null);

export function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr("");
    const { error } = await createClient().auth.signInWithPassword({ email: String(f.get("email")).trim(), password: String(f.get("password")) });
    if (error) { setErr(friendly(error.message)); setBusy(false); return; }
    router.replace(safeNext()); router.refresh();
  }
  return (
    <Shell title="Welcome back" sub="Sign in to your LessonLoom workspace." footer={<>New here? <Link href="/signup" className="font-semibold text-brand hover:underline">Create a free account</Link></>}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span><input name="email" type="email" required autoComplete="email" className="input" placeholder="you@school.org" /></label>
        <label className="block"><span className="mb-1 flex justify-between text-sm font-semibold">Password<Link href="/forgot-password" className="font-medium text-brand hover:underline">Forgot?</Link></span><input name="password" type="password" required autoComplete="current-password" className="input" /></label>
        <Err msg={err} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </Shell>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password.length < 8) { setErr("Your password must be at least 8 characters."); return; }
    setBusy(true); setErr("");
    const email = String(f.get("email")).trim();
    const { data, error } = await createClient().auth.signUp({
      email, password,
      options: { data: { full_name: String(f.get("name")).trim(), role: String(f.get("role")) }, emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard` },
    });
    if (error) { setErr(friendly(error.message)); setBusy(false); return; }
    // Supabase returns an obfuscated user with no identities when the email is already registered.
    if (data.user && data.user.identities && data.user.identities.length === 0) { setErr(friendly("already registered")); setBusy(false); return; }
    if (data.session) { router.replace("/dashboard"); router.refresh(); return; }
    setSent(email); setBusy(false);
  }
  if (sent) return (
    <Shell title="Check your email" sub={`We sent a confirmation link to ${sent}. Click it to activate your account, then sign in.`} footer={<Link href="/login" className="font-semibold text-brand hover:underline">Back to sign in</Link>}><div /></Shell>
  );
  return (
    <Shell title="Create your account" sub="Free to start. No card required." footer={<>Already have an account? <Link href="/login" className="font-semibold text-brand hover:underline">Sign in</Link></>}>
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-semibold">Full name</span><input name="name" required autoComplete="name" className="input" placeholder="Ms. Johnson" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">I am a…</span><select name="role" className="input" defaultValue="teacher"><option value="teacher">Teacher</option><option value="student">Student</option><option value="admin_staff">School staff</option><option value="school_leader">School leader</option></select></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span><input name="email" type="email" required autoComplete="email" className="input" placeholder="you@school.org" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Password</span><input name="password" type="password" required minLength={8} autoComplete="new-password" className="input" placeholder="At least 8 characters" /></label>
        <Err msg={err} />
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Creating account…" : "Get started"}</button>
        <p className="text-center text-xs text-ink/55">By continuing you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </form>
    </Shell>
  );
}

export function ForgotForm() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    setBusy(true); setErr("");
    const { error } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` });
    setBusy(false);
    if (error) { setErr(friendly(error.message)); return; }
    setDone(true);
  }
  return (
    <Shell title="Reset your password" sub={done ? "If an account exists for that email, a reset link is on its way." : "Enter your email and we'll send you a link."} footer={<Link href="/login" className="font-semibold text-brand hover:underline">Back to sign in</Link>}>
      {!done && (<form onSubmit={onSubmit} className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span><input name="email" type="email" required className="input" /></label>
        <Err msg={err} /><button className="btn-primary w-full" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button></form>)}
    </Shell>
  );
}

export function ResetForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    if (password.length < 8) { setErr("Your password must be at least 8 characters."); return; }
    setBusy(true); setErr("");
    const { error } = await createClient().auth.updateUser({ password });
    if (error) { setErr(friendly(error.message)); setBusy(false); return; }
    router.replace("/dashboard"); router.refresh();
  }
  return (
    <Shell title="Choose a new password" sub="Pick something you haven't used before." footer={<Link href="/login" className="font-semibold text-brand hover:underline">Back to sign in</Link>}>
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block"><span className="mb-1 block text-sm font-semibold">New password</span><input name="password" type="password" required minLength={8} autoComplete="new-password" className="input" /></label>
        <Err msg={err} /><button className="btn-primary w-full" disabled={busy}>{busy ? "Saving…" : "Update password"}</button></form>
    </Shell>
  );
}
