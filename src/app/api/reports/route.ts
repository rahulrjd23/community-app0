import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { apiError,rateLimit,sameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
export async function POST(request:NextRequest){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});if(!rateLimit(request,"report",10))return NextResponse.json({error:"Report limit reached"},{status:429});const user=await requireUser();const data=z.object({targetType:z.enum(["POST","USER","COMMENT","GROUP","LISTING"]),targetId:z.string().cuid(),reason:z.string().trim().min(3).max(500),details:z.string().max(2000).optional()}).parse(await request.json());const report=await prisma.report.create({data:{...data,reporterId:user.id}});return NextResponse.json({report},{status:201})}catch(e){return apiError(e)}}
