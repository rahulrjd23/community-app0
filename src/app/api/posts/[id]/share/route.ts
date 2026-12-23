import { NextRequest,NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { apiError,sameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
export async function POST(request:NextRequest,{params}:{params:Promise<{id:string}>}){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});const user=await requireUser(),{id}=await params;const original=await prisma.post.findFirst({where:{id,deletedAt:null,visibility:"PUBLIC"}});if(!original)return NextResponse.json({error:"Post not found or not shareable"},{status:404});await prisma.$transaction([prisma.post.create({data:{authorId:user.id,sharedPostId:id,content:`Shared from @${original.authorId}: ${original.content||"a media post"}`.slice(0,5000)}}),prisma.notification.create({data:{recipientId:original.authorId,actorId:user.id,type:"SHARE",entityId:id}})]);return NextResponse.json({shared:true},{status:201})}catch(e){return apiError(e)}}
