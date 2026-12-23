import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title:{default:"Kinora",template:"%s · Kinora"}, description:"A calmer place for your people.", manifest:"/manifest.webmanifest" };
export const viewport: Viewport = { themeColor:"#1f6b4f", width:"device-width", initialScale:1 };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" suppressHydrationWarning><body>{children}<script dangerouslySetInnerHTML={{__html:`if('serviceWorker' in navigator && location.protocol==='https:') addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'))`}} /></body></html>; }
