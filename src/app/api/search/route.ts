import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { apiError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
export async function GET(request:NextRequest){try{const user=await requireUser();const q=z.string().trim().min(1).max(100).parse(request.nextUrl.searchParams.get("q"));const [people,posts,groups]=await Promise.all([prisma.user.findMany({where:{OR:[{name:{contains:q,mode:"insensitive"}},{username:{contains:q,mode:"insensitive"}}],status:"ACTIVE"},take:10,select:{id:true,name:true,username:true,avatarUrl:true,bio:true}}),prisma.post.findMany({where:{content:{contains:q,mode:"insensitive"},visibility:"PUBLIC",deletedAt:null},include:{author:{select:{id:true,name:true,username:true,avatarUrl:true}}},take:10,orderBy:{createdAt:"desc"}}),prisma.group.findMany({where:{OR:[{name:{contains:q,mode:"insensitive"}},{description:{contains:q,mode:"insensitive"}}]},take:10})]);await prisma.search.create({data:{userId:user.id,query:q}});return NextResponse.json({people,posts,groups})}catch(e){return apiError(e)}}
