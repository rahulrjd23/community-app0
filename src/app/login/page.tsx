import Link from "next/link";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth-card";
import { LoginForm } from "./login-form";
export default function LoginPage(){return <AuthCard title="Welcome back" subtitle="Sign in to catch up with your community."><Suspense fallback={<div className="skeleton h-72 rounded-2xl"/>}><LoginForm/></Suspense><p className="mt-6 text-center text-sm opacity-60">New to Kinora? <Link href="/register" className="font-bold text-moss hover:underline dark:text-emerald-400">Create an account</Link></p></AuthCard>}
