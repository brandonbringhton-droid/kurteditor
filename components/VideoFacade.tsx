"use client";
import {useState} from "react";
export default function VideoFacade({id,title}:{id:string;title:string}){
 const[play,setPlay]=useState(false);const[err,setErr]=useState(false);
 return(<div className="card !p-0 overflow-hidden"><div className="relative aspect-video bg-black">
 {play&&!err?<iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&autoplay=1`} title={title} referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen onError={()=>setErr(true)}/>
 :<><img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={title} className="absolute inset-0 w-full h-full object-cover" loading="lazy"/>
 <button onClick={()=>setPlay(true)} className="absolute inset-0 grid place-items-center" aria-label={`Assistir ${title}`}><span className="btn">▶ Assistir aqui</span></button></>}
 </div><div className="p-4 flex items-center justify-between gap-3"><p className="font-bold">{title}</p>
 <a className="text-neon font-bold text-sm" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">YouTube ↗</a></div></div>);}
