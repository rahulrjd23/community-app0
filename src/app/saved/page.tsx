import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { postInclude,serializePost } from "@/lib/feed";
import { AppShell } from "@/components/app-shell";
import { Feed } from "@/components/feed";
export const dynamic="force-dynamic";
export default async function SavedPage(){const me=await getCurrentUser();if(!me)redirect("/login");const saved=await prisma.savedPost.findMany({where:{userId:me.id,post:{deletedAt:null}},include:{post:{include:postInclude}},orderBy:{createdAt:"desc"},take:50});return <AppShell user={me}><h1 className="text-3xl font-extrabold">Saved posts</h1><p className="mb-7 mt-1 text-sm opacity-50">Only you can see this collection.</p><Feed profileMode initialCursor={null} initialPosts={saved.map(s=>serializePost(s.post,me.id))} currentUser={{id:me.id,name:me.name,avatarUrl:me.avatarUrl,username:me.username}}/></AppShell>}
