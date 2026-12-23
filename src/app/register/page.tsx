import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { RegisterForm } from "./register-form";
export default function RegisterPage(){return <AuthCard title="Create your account" subtitle="A few details, then you’re ready to join the conversation."><RegisterForm/><p className="mt-6 text-center text-sm opacity-60">Already have an account? <Link href="/login" className="font-bold text-moss hover:underline dark:text-emerald-400">Sign in</Link></p></AuthCard>}
