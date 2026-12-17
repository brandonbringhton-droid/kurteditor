"use client";
import {useEffect,useRef,useState} from "react";import Link from "next/link";import {lilyReply,LilyReply} from "@/lib/lily";
type Msg={from:"lily"|"user";text:string;actions?:{label:string;href:string}[]};
const status:Record<string,string>={idle:"online no estúdio",price:"olha esses preços!",honest:"sendo sincera com você",happy:"bora editar!",think:"pensando aqui..."};
function Avatar({mood,size=44}:{mood:string;size?:number}){
 return(<svg width={size} height={size} viewBox="0 0 100 100" className="lily-float" aria-label="Lily">
 <path d="M22 30 Q10 8 30 12 Q24 22 30 30Z" fill="#C92835"/><path d="M78 30 Q90 8 70 12 Q76 22 70 30Z" fill="#C92835"/>
 <path d="M38 14 L46 4 L50 14 L54 4 L62 14 L58 22 L42 22Z" fill="#f5c542"/>
 <circle cx="50" cy="54" r="34" fill="#1d1026" stroke="#8B2FC9" strokeWidth="3"/>
 <path d="M16 54 Q20 18 50 18 Q80 18 84 54 Q72 34 50 34 Q28 34 16 54Z" fill="#2a1240"/>
 <g className="lily-eyes"><ellipse cx="38" cy="56" rx="5" ry={mood==="happy"?3:6} fill="#e9d5ff"/><ellipse cx="62" cy="56" rx="5" ry={mood==="happy"?3:6} fill="#e9d5ff"/>
 <circle cx="38" cy="56" r="2.4" fill="#C92835"/><circle cx="62" cy="56" r="2.4" fill="#C92835"/></g>
 <path d={mood==="honest"?"M42 74 Q50 70 58 74":"M40 72 Q50 80 60 72"} stroke="#e9d5ff" strokeWidth="3" fill="none" strokeLinecap="round"/>
 <path d="M56 75 l3 6 l3-6Z" fill="#fff"/></svg>);}
export default function Lily(){
 const[open,setOpen]=useState(false);const[mood,setMood]=useState("idle");const[typing,setTyping]=useState(false);
 const[input,setInput]=useState("");const[msgs,setMsgs]=useState<Msg[]>([{from:"lily",text:"Oi! Eu sou a Lily, assistente do Kurt Editor. Quer preços, portfólio ou já agendar?",actions:[{label:"Ver planos",href:"/planos"},{label:"Agendar",href:"/agendamento"}]}]);
 const endRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[msgs,typing,open]);
 const send=(text:string)=>{if(!text.trim())return;setMsgs(m=>[...m,{from:"user",text}]);setInput("");setTyping(true);setMood("think");
  setTimeout(()=>{const r:LilyReply=lilyReply(text);setTyping(false);setMood(r.mood);setMsgs(m=>[...m,{from:"lily",text:r.text,actions:r.actions}]);},650);};
 return(<div className="fixed bottom-4 right-4 z-[80]">
 {open&&<div className="mb-3 w-[min(92vw,380px)] bg-[#16101d] border border-neon/50 shadow-[8px_8px_0_rgba(139,47,201,.4)] flex flex-col max-h-[75vh]">
  <div className="flex items-center gap-3 p-3 border-b border-white/10"><Avatar mood={mood}/><div><p className="font-extrabold">Lily</p><p className="text-xs text-purple-300">{typing?"digitando...":status[mood]}</p></div>
  <button className="ml-auto text-2xl" onClick={()=>setOpen(false)} aria-label="Fechar">×</button></div>
  <div className="overflow-y-auto p-3 space-y-3">{msgs.map((m,i)=>(<div key={i} className={m.from==="user"?"text-right":""}>
   <p className={`inline-block px-3 py-2 text-sm max-w-[85%] ${m.from==="user"?"bg-blood text-white":"bg-white/10"}`}>{m.text}</p>
   {m.actions&&<div className="flex flex-wrap gap-2 mt-2">{m.actions.map(a=><Link key={a.label} href={a.href} className="btn !min-h-[36px] !py-1 !px-3 text-xs">{a.label}</Link>)}</div>}
  </div>))}{typing&&<p className="text-purple-300 text-sm">Lily está digitando•••</p>}<div ref={endRef}/></div>
  <div className="flex flex-wrap gap-2 px-3 pb-2">{["Quanto custam os planos?","Posto 8 vídeos de 12 min","Atende domingo?"].map(q=><button key={q} onClick={()=>send(q)} className="text-xs border border-white/25 px-2 py-1 hover:border-neon">{q}</button>)}</div>
  <form className="flex gap-2 p-3 border-t border-white/10" onSubmit={e=>{e.preventDefault();send(input);}}>
   <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Pergunta pra Lily..." aria-label="Mensagem para a Lily"/>
   <button className="btn !px-4" type="submit">➤</button></form></div>}
 <button onClick={()=>setOpen(!open)} className="flex items-center gap-2 bg-[#16101d] border border-neon/60 pl-1 pr-4 py-1 shadow-[6px_6px_0_rgba(139,47,201,.45)]" aria-label="Falar com a Lily">
  <Avatar mood={mood}/><span className="font-extrabold text-sm">Falar com a Lily</span></button></div>);}
