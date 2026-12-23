import { NextRequest,NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { apiError,sameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
export async function POST(request:NextRequest){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});const user=await requireUser();await prisma.notification.updateMany({where:{recipientId:user.id,readAt:null},data:{readAt:new Date()}});return NextResponse.json({read:true})}catch(e){return apiError(e)}}
