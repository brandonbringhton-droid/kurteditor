import Link from "next/link";import Hero3D from "@/components/Hero3D";import Plans from "@/components/Plans";import VideoFacade from "@/components/VideoFacade";
import {services,portfolio,faqs} from "@/lib/data";
export default function Home(){return(<>
 <section className="max-w-7xl mx-auto px-4 text-center pt-6">
  <p className="tracking-[.35em] text-neon font-bold text-xs">● REC&nbsp;&nbsp;KURT STUDIO&nbsp;&nbsp;00:00:00:00</p>
  <Hero3D/>
  <h1 className="title text-[clamp(3rem,11vw,8rem)] -mt-10 relative">SEU VÍDEO.<br/><span className="grad">OUTRO NÍVEL.</span></h1>
  <p className="text-lg text-white/80 max-w-2xl mx-auto mt-5">Edição profissional para YouTube, Shorts, Reels, TikTok e lives — ritmo, retenção e acabamento de estúdio.</p>
  <div className="flex flex-wrap justify-center gap-4 mt-8"><Link className="btn" href="/agendamento">Agendar edição</Link><Link className="btn btn-ghost" href="/portfolio">Ver portfólio</Link></div>
 </section>
 <div className="bg-black border-y border-white/10 mt-16 py-3 overflow-hidden"><div className="marquee title text-2xl">
  {[0,1].map(i=><span key={i} className="flex gap-8">{["YOUTUBE","SHORTS","REELS","TIKTOK","THUMBNAILS","LIVES","EFEITOS"].map(s=><span key={s}>{s} <span className="text-blood">✂</span></span>)}</span>)}
 </div></div>
 <section className="max-w-7xl mx-auto px-4 mt-20"><h2 className="title text-5xl mb-8">Serviços</h2>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{services.map(s=><article key={s.name} className="card"><h3 className="font-extrabold text-xl mb-2">{s.name}</h3><p className="text-white/70">{s.desc}</p></article>)}</div></section>
 <section className="max-w-7xl mx-auto px-4 mt-20"><h2 className="title text-5xl mb-8">Trabalhos recentes</h2>
  <div className="grid md:grid-cols-3 gap-5">{portfolio.map(v=><VideoFacade key={v.youtube_id} id={v.youtube_id} title={v.title}/>)}</div></section>
 <section className="max-w-7xl mx-auto px-4 mt-20"><h2 className="title text-5xl mb-8">Planos e preços</h2><Plans/></section>
 <section className="max-w-4xl mx-auto px-4 mt-20"><h2 className="title text-5xl mb-8">Perguntas frequentes</h2>
  {faqs.map(f=><details key={f.q} className="card mb-3"><summary className="font-bold cursor-pointer">{f.q}</summary><p className="mt-2 text-white/70">{f.a}</p></details>)}</section>
</>);}
