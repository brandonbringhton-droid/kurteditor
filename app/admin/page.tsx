"use client";
import {useEffect,useState} from "react";
type Booking={id:string;name:string;contact:string;plan:string;estimated_value:number|null;date:string;time:string;status:string;paid:boolean};
const pages=["Início","Serviços","Portfólio","Depoimentos","Planos e preços","Como funciona","Agendamento","Lily (chatbot)"];
export default function Admin(){
 const[logged,setLogged]=useState(false);const[err,setErr]=useState("");const[bookings,setBookings]=useState<Booking[]>([]);
 const[openPage,setOpenPage]=useState<string|null>(null);const[drawer,setDrawer]=useState(false);const[uploadMsg,setUploadMsg]=useState("");
 async function load(){const r=await fetch("/api/admin");if(r.ok){const j=await r.json();setBookings(j.bookings);setLogged(true);}}
 useEffect(()=>{load();},[]);
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const fd=new FormData(e.currentTarget);
  const r=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:fd.get("password")})});
  if(r.ok)load();else setErr((await r.json()).error||"Erro.");}
 async function patch(b:Booking,status:string,paid:boolean){await fetch("/api/admin",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:b.id,status,paid})});load();}
 if(!logged)return(<section className="max-w-md mx-auto px-4"><h1 className="title text-5xl mb-8">Admin</h1>
  <form onSubmit={login} className="card grid gap-4"><div><label>Senha do admin</label><input type="password" name="password" required/></div>
  <button className="btn justify-center">Entrar</button>{err&&<p className="font-bold text-blood">{err}</p>}</form></section>);
 const revenue=bookings.filter(b=>b.paid).reduce((s,b)=>s+(b.estimated_value||0),0);
 const confirmed=bookings.filter(b=>b.status==="confirmado"||b.status==="entregue").length;
 return(<section className="max-w-7xl mx-auto px-4">
  <div className="flex items-center gap-4 mb-8"><button className="lg:hidden text-3xl" onClick={()=>setDrawer(!drawer)} aria-label="Menu do admin">☰</button>
  <h1 className="title text-5xl">Dashboard</h1></div>
  <div className="grid lg:grid-cols-[240px_1fr] gap-6">
   <aside className={`${drawer?"block":"hidden"} lg:block card h-fit`}><p className="font-extrabold mb-3">Páginas do site</p>
    {pages.map(p=><div key={p} className="border-b border-white/10">
     <button className="w-full flex justify-between py-3 font-bold" onClick={()=>setOpenPage(openPage===p?null:p)}>{p}<span className="text-neon">{openPage===p?"−":"+"}</span></button>
     {openPage===p&&<p className="text-sm text-white/60 pb-3">Textos, títulos, imagens e visibilidade desta página são editáveis via tabelas do Supabase (settings/menu_items) e CRUD abaixo.</p>}
    </div>)}</aside>
   <div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
     {[["Agendamentos",bookings.length],["Confirmados",confirmed],["Receita paga",`R$${revenue}`],["Ticket médio",bookings.length?`R$${Math.round(revenue/Math.max(1,bookings.filter(b=>b.paid).length))}`:"R$0"]].map(([l,v])=>(
      <div key={l} className="card"><p className="text-smoke text-xs uppercase">{l}</p><p className="title text-4xl mt-1">{v}</p></div>))}
    </div>
    <h2 className="title text-3xl mb-4">Caixa de entrada</h2>
    {bookings.length===0?<p className="card text-white/60">Nenhum agendamento ainda.</p>:
    <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-smoke"><th className="p-2">Cliente</th><th>Plano</th><th>Data</th><th>Valor</th><th>Status</th><th>Pago</th></tr></thead>
    <tbody>{bookings.map(b=><tr key={b.id} className="border-t border-white/10"><td className="p-2"><strong>{b.name}</strong><br/><span className="text-smoke">{b.contact}</span></td>
     <td>{b.plan}</td><td>{b.date} {String(b.time).slice(0,5)}</td><td>{b.estimated_value?`R$${b.estimated_value}`:"—"}</td>
     <td><select value={b.status} onChange={e=>patch(b,e.target.value,b.paid)} className="!w-auto !p-1">
      {["solicitado","confirmado","entregue","cancelado"].map(s=><option key={s}>{s}</option>)}</select></td>
     <td><input type="checkbox" className="!w-5" checked={b.paid} onChange={e=>patch(b,b.status,e.target.checked)}/></td></tr>)}</tbody></table></div>}
    <h2 className="title text-3xl mt-10 mb-4">Mídias (Vercel Blob)</h2>
    <form className="card grid gap-3 max-w-xl" onSubmit={async e=>{e.preventDefault();const fd=new FormData(e.currentTarget);
     const r=await fetch("/api/upload",{method:"POST",body:fd});const j=await r.json();
     setUploadMsg(r.ok?`Enviado: ${j.url}`:(j.error||"Falha no upload."));}}>
     <div><label>Destino</label><select name="slot"><option value="banner">Banner</option><option value="logo">Logo</option><option value="thumbnail">Thumbnail personalizada</option><option value="imagem">Imagem geral</option></select></div>
     <div><label>Arquivo de imagem</label><input type="file" name="file" accept="image/*" required/></div>
     <button className="btn justify-center">Enviar para o Blob</button>
     {uploadMsg&&<p className="text-sm break-all">{uploadMsg}</p>}
     <p className="text-xs text-smoke">Sem o store conectado na Vercel, o upload avisa e não quebra nada.</p></form>
   </div></div></section>);}
