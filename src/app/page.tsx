import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getFeed, serializePost } from "@/lib/feed";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { Feed } from "@/components/feed";
import { RightRail } from "@/components/right-rail";
export const dynamic="force-dynamic";
export default async function HomePage(){const user=await getCurrentUser();if(!user)redirect("/login");const [posts,suggestions,groups]=await Promise.all([getFeed(user.id),prisma.user.findMany({where:{id:{not:user.id},status:"ACTIVE"},take:4,orderBy:{createdAt:"desc"},select:{id:true,name:true,username:true,avatarUrl:true,bio:true}}),prisma.group.findMany({take:3,include:{_count:{select:{members:true}}},orderBy:{createdAt:"desc"}})]);const data=posts.slice(0,10).map(p=>serializePost(p,user.id));return <AppShell user={user} right={<RightRail suggestions={suggestions} groups={groups}/>}><div className="mb-7"><p className="text-xs font-bold uppercase tracking-[0.18em] text-moss">Your community</p><h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">Good to see you, {user.name.split(" ")[0]}.</h1></div><Feed initialPosts={data} initialCursor={posts.length>10?"10":null} currentUser={{id:user.id,name:user.name,avatarUrl:user.avatarUrl,username:user.username}}/></AppShell>}
