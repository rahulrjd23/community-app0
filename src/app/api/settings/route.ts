import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { apiError,sameOrigin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
const url=z.union([z.string().url().max(1000),z.null()]).optional();
export async function PATCH(request:NextRequest){try{if(!sameOrigin(request))return NextResponse.json({error:"Invalid origin"},{status:403});const me=await requireUser();const data=z.object({name:z.string().trim().min(1).max(80).optional(),bio:z.string().max(500).nullable().optional(),location:z.string().max(100).nullable().optional(),website:url,avatarUrl:url,coverUrl:url,profileVisibility:z.enum(["PUBLIC","FRIENDS","PRIVATE"]).optional(),postVisibility:z.enum(["PUBLIC","FRIENDS","PRIVATE"]).optional()}).parse(await request.json());await prisma.user.update({where:{id:me.id},data:{name:data.name,bio:data.bio,location:data.location,website:data.website,avatarUrl:data.avatarUrl,coverUrl:data.coverUrl,profile:{update:{profileVisibility:data.profileVisibility,postVisibility:data.postVisibility}}}});return NextResponse.json({saved:true})}catch(e){return apiError(e)}}
