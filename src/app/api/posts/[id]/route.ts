import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { apiError,sameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { postInclude,serializePost } from "@/lib/feed";
export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:string}>}){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});const user=await requireUser(),{id}=await params;const {content}=z.object({content:z.string().trim().min(1).max(5000)}).parse(await request.json());const existing=await prisma.post.findFirst({where:{id,authorId:user.id,deletedAt:null}});if(!existing)return NextResponse.json({error:"Post not found"},{status:404});const post=await prisma.post.update({where:{id},data:{content},include:postInclude});return NextResponse.json({post:serializePost(post,user.id)})}catch(e){return apiError(e)}}
export async function DELETE(request:NextRequest,{params}:{params:Promise<{id:string}>}){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});const user=await requireUser(),{id}=await params;const result=await prisma.post.updateMany({where:{id,authorId:user.id,deletedAt:null},data:{deletedAt:new Date()}});if(!result.count)return NextResponse.json({error:"Post not found"},{status:404});return new NextResponse(null,{status:204})}catch(e){return apiError(e)}}
