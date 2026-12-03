import type { Metadata } from "next";
import { getAccount } from "@/lib/account";
import { SettingsForm } from "./SettingsForm";
export const metadata: Metadata = { title: "Settings" };
export default async function Page() {
  const acct = (await getAccount())!;
  return (<div className="mx-auto max-w-xl"><h1 className="text-3xl font-bold text-ink-800">Settings</h1><p className="mt-1 text-ink/65">Manage your profile and password.</p>
    <SettingsForm userId={acct.user.id} email={acct.user.email ?? ""} name={acct.profile?.full_name ?? acct.name} role={acct.profile?.role ?? "teacher"} school={acct.profile?.school ?? ""} /></div>);
}
