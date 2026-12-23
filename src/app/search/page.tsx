import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AppShell } from "@/components/app-shell";
import { SearchResults } from "@/components/search-results";
export default async function SearchPage({searchParams}:{searchParams:Promise<{q?:string}>}){const me=await getCurrentUser();if(!me)redirect("/login");const {q=""}=await searchParams;return <AppShell user={me}><h1 className="text-3xl font-extrabold">Search</h1><p className="mt-1 text-sm opacity-50">Find people, posts and communities.</p><SearchResults initialQuery={q}/></AppShell>}
