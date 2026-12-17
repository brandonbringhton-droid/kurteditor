import Link from "next/link";import {plans,avulsos} from "@/lib/data";
export default function Plans(){return(<>
 <div className="grid md:grid-cols-3 gap-6 items-stretch">{plans.map(p=>(
  <article key={p.id} className={`card flex flex-col ${p.featured?"!bg-gradient-to-b from-[#3b1157] to-[#1a0b26] border-2 !border-neon shadow-[0_0_45px_rgba(139,47,201,.45)] md:-translate-y-3":""}`}>
   {p.featured&&<span className="self-start bg-blood text-white text-xs font-extrabold uppercase px-2 py-1 mb-3">Mais escolhido</span>}
   <h3 className="title text-3xl">{p.name}</h3>
   <p className="my-4"><span className="title text-6xl">R${p.price}</span><span className="text-smoke">{p.period}</span></p>
   <ul className="space-y-2 mb-8 flex-1">{p.features.map(f=><li key={f}>▸ {f}</li>)}</ul>
   <Link className="btn justify-center" href={`/agendamento?plano=${p.id}`}>Quero o {p.name}</Link></article>))}</div>
 <h3 className="title text-3xl mt-14 mb-5">Preços avulsos</h3>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{avulsos.map(a=>(
  <div key={a.name} className="card flex items-center justify-between gap-3"><span>{a.name}</span><strong className="text-neon whitespace-nowrap">{a.price}</strong></div>))}</div>
</>);}
