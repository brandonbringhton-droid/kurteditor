"use client";
import Link from "next/link";import {usePathname,useRouter} from "next/navigation";import {useState} from "react";
const links=[["/","Início"],["/servicos","Serviços"],["/portfolio","Portfólio"],["/depoimentos","Depoimentos"],["/planos","Planos e preços"],["/como-funciona","Como funciona"]];
export default function Header(){
 const path=usePathname();const router=useRouter();const[open,setOpen]=useState(false);const[curtain,setCurtain]=useState(false);
 const go=(href:string)=>{setOpen(false);if(href===path)return;setCurtain(true);setTimeout(()=>router.push(href),320);setTimeout(()=>setCurtain(false),700);};
 return(<><div className={`curtain ${curtain?"on":""}`}/>
 <header className="fixed top-0 inset-x-0 z-50 bg-ink/90 backdrop-blur border-b border-white/10">
  <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
   <button onClick={()=>go("/")} className="text-left"><span className="title text-2xl">KURT <span className="text-neon">EDITOR</span></span><span className="block text-[10px] tracking-[.3em] text-smoke">VIDEO EDITING • CREATIVE STUDIO</span></button>
   <nav className="hidden lg:flex gap-6">{links.map(([h,l])=><button key={h} onClick={()=>go(h)} className={`uppercase text-sm font-semibold ${path===h?"text-neon underline underline-offset-8":""}`}>{l}</button>)}</nav>
   <div className="flex items-center gap-3">
    <button className="btn" onClick={()=>go("/agendamento")}>Agendar</button>
    <button aria-label="Abrir menu" className="lg:hidden text-3xl px-2" onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>
   </div>
  </div>
  {open&&<nav className="lg:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-1">{links.map(([h,l],i)=><button key={h} onClick={()=>go(h)} className="text-left py-3 title text-2xl"><span className="text-neon text-sm mr-3">0{i+1}</span>{l}</button>)}</nav>}
 </header></>);}
