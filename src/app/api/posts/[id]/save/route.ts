import { NextRequest,NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { apiError,sameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
export async function POST(request:NextRequest,{params}:{params:Promise<{id:string}>}){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});const user=await requireUser(),{id:postId}=await params;const old=await prisma.savedPost.findUnique({where:{userId_postId:{userId:user.id,postId}}});if(old){await prisma.savedPost.delete({where:{id:old.id}});return NextResponse.json({saved:false})}await prisma.savedPost.create({data:{userId:user.id,postId}});return NextResponse.json({saved:true})}catch(e){return apiError(e)}}
