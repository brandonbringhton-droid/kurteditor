import Link from "next/link";import {services} from "@/lib/data";
export const metadata={title:"Serviços — Kurt Editor"};
export default function Page(){return(<section className="max-w-7xl mx-auto px-4"><h1 className="title text-6xl mb-10">Serviços</h1>
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{services.map(s=><article key={s.name} className="card"><h2 className="font-extrabold text-2xl mb-2">{s.name}</h2><p className="text-white/70 mb-6">{s.desc}</p><Link className="btn" href="/agendamento">Agendar</Link></article>)}</div></section>);}
