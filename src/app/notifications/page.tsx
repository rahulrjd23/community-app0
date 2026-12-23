import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { Avatar } from "@/components/avatar";
import { MarkRead } from "@/components/mark-read";
import { timeAgo } from "@/lib/utils";
export const dynamic="force-dynamic";
export default async function NotificationsPage(){const me=await getCurrentUser();if(!me)redirect("/login");const items=await prisma.notification.findMany({where:{recipientId:me.id},include:{actor:true},orderBy:{createdAt:"desc"},take:100});const labels:any={FRIEND_REQUEST:"sent you a friend request",FRIEND_ACCEPTED:"accepted your friend request",REACTION:"reacted to your post",COMMENT:"commented on your post",REPLY:"replied to a conversation",SHARE:"shared your post",MESSAGE:"sent you a message",MENTION:"mentioned you",GROUP:"posted group activity"};return <AppShell user={me}><div className="mb-6 flex items-center justify-between"><div><h1 className="text-3xl font-extrabold">Notifications</h1><p className="mt-1 text-sm opacity-50">Updates from your community.</p></div><MarkRead/></div><div className="card divide-y divide-black/5 dark:divide-white/5">{items.map(n=><Link href={n.actor?`/profile/${n.actor.username}`:"/notifications"} key={n.id} className={`flex items-center gap-3 p-4 ${!n.readAt?"bg-mint/40 dark:bg-moss/10":""}`}>{n.actor&&<Avatar name={n.actor.name} src={n.actor.avatarUrl}/>}<p className="flex-1 text-sm"><strong>{n.actor?.name||"Kinora"}</strong> {labels[n.type]}<span className="mt-1 block text-xs opacity-50">{timeAgo(n.createdAt)}</span></p>{!n.readAt&&<span className="h-2 w-2 rounded-full bg-coral"/>}</Link>)}{!items.length&&<p className="p-10 text-center text-sm opacity-50">You’re all caught up.</p>}</div></AppShell>}
