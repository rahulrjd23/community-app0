import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AppShell } from "@/components/app-shell";
import { SettingsForm } from "@/components/settings-form";
export const dynamic="force-dynamic";
export default async function SettingsPage(){const me=await getCurrentUser();if(!me)redirect("/login");return <AppShell user={me}><h1 className="text-3xl font-extrabold">Profile settings</h1><p className="mt-1 text-sm opacity-50">Control your identity and privacy defaults.</p><SettingsForm user={me}/></AppShell>}
