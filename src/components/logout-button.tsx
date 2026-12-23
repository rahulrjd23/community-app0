"use client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export function LogoutButton(){const router=useRouter();async function logout(){await createClient().auth.signOut();router.replace("/login");router.refresh()}return <button onClick={logout} className="btn-secondary hidden !bg-transparent !p-2.5 sm:inline-flex" aria-label="Log out"><LogOut size={18}/></button>}
