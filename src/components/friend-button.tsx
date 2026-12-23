"use client";
import { UserPlus } from "lucide-react";
import { useState } from "react";
export function FriendButton({userId}:{userId:string}){const [status,setStatus]=useState("NONE");return <button className="btn-primary" onClick={async()=>{const r=await fetch("/api/friends",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId})});const d=await r.json();if(r.ok)setStatus(d.status);else alert(d.error||"Couldn’t update friend request")}}><UserPlus size={17}/>{status==="NONE"?"Add friend":status==="REQUESTED"?"Cancel request":"Friends"}</button>}
