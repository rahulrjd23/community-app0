import Image from "next/image";
import { initials } from "@/lib/utils";
export function Avatar({name,src,size=40}:{name:string;src?:string|null;size?:number}) { return src ? <Image src={src} alt={`${name}’s profile`} width={size} height={size} className="shrink-0 rounded-full object-cover" style={{width:size,height:size}}/> : <span className="grid shrink-0 place-items-center rounded-full bg-mint font-bold text-moss" style={{width:size,height:size,fontSize:size*.32}} aria-label={name}>{initials(name)}</span>; }
