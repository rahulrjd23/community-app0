import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimit(request: NextRequest, key: string, limit = 60) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const id = `${ip}:${key}`, now = Date.now(), current = buckets.get(id);
  if (!current || current.reset < now) { buckets.set(id,{count:1,reset:now+60_000}); return true; }
  current.count++; return current.count <= limit;
}
export function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  return !origin || origin === request.nextUrl.origin;
}
export function apiError(error: unknown) {
  if (error instanceof Response) return error;
  if (error instanceof ZodError) return NextResponse.json({ error: "Invalid input", details: error.flatten() }, { status: 400 });
  console.error(error);
  return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
}
export function parseCursor(value: string | null) { return value && /^[a-zA-Z0-9_-]+$/.test(value) ? value : undefined; }
