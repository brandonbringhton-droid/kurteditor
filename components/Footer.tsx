import Link from "next/link";
export default function Footer(){return(<footer className="border-t border-white/10 mt-24"><div className="max-w-7xl mx-auto px-4 py-10 flex flex-wrap gap-6 justify-between text-sm text-smoke">
<div><p className="title text-xl text-paper">KURT EDITOR</p><p>Seg–sex 09:00–18:00 • Sáb 09:00–13:00 • Domingo fechado</p></div>
<div className="flex gap-5"><Link href="/planos">Planos</Link><Link href="/portfolio">Portfólio</Link><Link href="/agendamento">Agendamento</Link></div>
</div></footer>);}
