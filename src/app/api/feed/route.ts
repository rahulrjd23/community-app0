import { NextRequest,NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { apiError } from "@/lib/api";
import { getFeed,serializePost } from "@/lib/feed";
export async function GET(request:NextRequest){try{const user=await requireUser();const offset=Math.max(0,Math.min(1000,Number(request.nextUrl.searchParams.get("offset"))||0));const posts=await getFeed(user.id,undefined,50);const ranked=posts.slice(offset,offset+10);return NextResponse.json({posts:ranked.map(p=>serializePost(p,user.id)),nextCursor:offset+10<posts.length?String(offset+10):null})}catch(e){return apiError(e)}}
