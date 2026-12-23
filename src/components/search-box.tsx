"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function SearchBox(){const [q,setQ]=useState("");const router=useRouter();return <form onSubmit={e=>{e.preventDefault();if(q.trim())router.push(`/search?q=${encodeURIComponent(q.trim())}`)}} role="search" className="relative"><Search className="absolute left-3 top-2.5 opacity-40" size={17}/><input value={q} onChange={e=>setQ(e.target.value)} className="input !rounded-full !py-2 !pl-9" placeholder="Search Kinora" aria-label="Search Kinora" maxLength={100}/></form>}
