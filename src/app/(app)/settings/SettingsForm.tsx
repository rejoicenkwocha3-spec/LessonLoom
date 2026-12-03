"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function SettingsForm({ userId, email, name, role, school }: { userId: string; email: string; name: string; role: string; school: string }) {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  async function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("ll_profiles").upsert({ id: userId, full_name: String(f.get("name")).trim(), role: String(f.get("role")), school: String(f.get("school")).trim() || null });
    setMsg(error ? { ok: false, t: "Couldn't save your profile. Has the database migration been run?" } : { ok: true, t: "Profile saved." });
  }
  async function changePw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const pw = String(new FormData(form).get("password"));
    if (pw.length < 8) return setMsg({ ok: false, t: "Password must be at least 8 characters." });
    const { error } = await createClient().auth.updateUser({ password: pw });
    if (!error) form.reset();
    setMsg(error ? { ok: false, t: error.message } : { ok: true, t: "Password updated." });
  }
  return (
    <div className="mt-8 space-y-8">
      {msg && <p role="status" className={`rounded-lg px-4 py-3 text-sm font-medium ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.t}</p>}
      <form onSubmit={saveProfile} className="card space-y-4 p-6"><h2 className="text-xl font-bold">Profile</h2>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Email</span><input value={email} disabled className="input bg-ink/5" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Full name</span><input name="name" defaultValue={name} required className="input" /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Role</span><select name="role" defaultValue={role} className="input"><option value="teacher">Teacher</option><option value="student">Student</option><option value="admin_staff">School staff</option><option value="school_leader">School leader</option></select></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">School (optional)</span><input name="school" defaultValue={school} className="input" /></label>
        <button className="btn-primary">Save profile</button></form>
      <form onSubmit={changePw} className="card space-y-4 p-6"><h2 className="text-xl font-bold">Change password</h2>
        <label className="block"><span className="mb-1 block text-sm font-semibold">New password</span><input name="password" type="password" minLength={8} required autoComplete="new-password" className="input" /></label>
        <button className="btn-outline">Update password</button></form>
    </div>
  );
}
