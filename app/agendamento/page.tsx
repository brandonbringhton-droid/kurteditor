"use client";
import {Suspense,useState} from "react";import {useSearchParams} from "next/navigation";import {plans,validateSlot} from "@/lib/data";
function Form(){const params=useSearchParams();const[plan,setPlan]=useState(params.get("plano")||"intermediario");
 const[status,setStatus]=useState("");const[sending,setSending]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const fd=new FormData(e.currentTarget);
  const date=String(fd.get("date")),time=String(fd.get("time"));const err=validateSlot(date,time);
  if(err){setStatus(err);return;} setSending(true);setStatus("");
  try{const r=await fetch("/api/bookings",{method:"POST",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({name:fd.get("name"),contact:fd.get("contact"),plan,date,time,notes:fd.get("notes"),website:fd.get("website")})});
   const j=await r.json();setStatus(r.ok?"🎉 Solicitação enviada! O Kurt confirma seu horário.":(j.error||"Algo deu errado, tenta de novo."));
  }catch{setStatus("Sem conexão agora — tenta de novo em instantes.");} setSending(false);}
 return(<form onSubmit={submit} className="card grid gap-4 max-w-2xl">
  <div><label>Seu nome</label><input name="name" required autoComplete="name"/></div>
  <div><label>WhatsApp ou e-mail</label><input name="contact" required autoComplete="email"/></div>
  <div><label>Plano ou serviço</label><select name="plan" value={plan} onChange={e=>setPlan(e.target.value)}>
   {plans.map(p=><option key={p.id} value={p.id}>{p.name} — R${p.price}/mês</option>)}
   <option value="avulso">Avulso (short/vídeo/thumbnail)</option></select></div>
  <div className="grid grid-cols-2 gap-4"><div><label>Data</label><input type="date" name="date" required/></div>
  <div><label>Horário</label><input type="time" name="time" required step={1800}/></div></div>
  <div><label>Observações</label><textarea name="notes" rows={3} placeholder="Conta do seu canal, tipo de vídeo..."/></div>
  <input name="website" className="hidden" tabIndex={-1} autoComplete="off"/>
  <button className="btn justify-center" disabled={sending}>{sending?"Enviando...":"Solicitar agendamento"}</button>
  {status&&<p role="status" className="font-bold">{status}</p>}
  <p className="text-sm text-smoke">Seg–sex 09:00–18:00 • Sáb 09:00–13:00 • Domingo fechado.</p></form>);}
export default function Page(){return(<section className="max-w-7xl mx-auto px-4"><h1 className="title text-6xl mb-10">Agendamento</h1>
<Suspense><Form/></Suspense></section>);}
