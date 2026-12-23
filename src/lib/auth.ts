import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { usernameFrom } from "@/lib/utils";
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (!authUser) return null;
  let user = await prisma.user.findUnique({ where: { supabaseId: authUser.id }, include: { profile: true } });
  if (user) return user;
  const base = usernameFrom(authUser.user_metadata.username || authUser.email?.split("@")[0] || "member");
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await prisma.user.create({ data: {
        supabaseId: authUser.id, email: authUser.email!, username: attempt ? `${base}${attempt + 1}` : base,
        name: authUser.user_metadata.full_name || base,
        avatarUrl: authUser.user_metadata.avatar_url || null,
        profile: { create: { dateOfBirth: authUser.user_metadata.date_of_birth ? new Date(authUser.user_metadata.date_of_birth) : null } }
      }, include: { profile: true } });
    } catch (e) { if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e; }
  }
  throw new Error("Could not allocate a unique username");
}
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw new Response(JSON.stringify({ error: "Authentication required" }), { status: 401, headers: {"Content-Type":"application/json"} });
  if (user.status !== "ACTIVE") throw new Response(JSON.stringify({ error: "Account is not active" }), { status: 403, headers: {"Content-Type":"application/json"} });
  return user;
}
