"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
export function ThemeToggle(){const [dark,setDark]=useState(false);useEffect(()=>{const initial=localStorage.theme==="dark"||(!localStorage.theme&&matchMedia("(prefers-color-scheme: dark)").matches);setDark(initial);document.documentElement.classList.toggle("dark",initial)},[]);function toggle(){const next=!dark;setDark(next);document.documentElement.classList.toggle("dark",next);localStorage.theme=next?"dark":"light"}return <button onClick={toggle} className="btn-secondary !p-2.5" aria-label={dark?"Use light mode":"Use dark mode"}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>}
