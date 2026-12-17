import {NextResponse} from "next/server";import {supabaseAdmin} from "@/lib/supabase";import {plans,validateSlot} from "@/lib/data";
export async function POST(req:Request){
 const b=await req.json().catch(()=>null);
 if(!b||b.website)return NextResponse.json({error:"Requisição inválida."},{status:400});
 const{name,contact,plan,date,time,notes}=b;
 if(!name||!contact||!plan||!date||!time)return NextResponse.json({error:"Preencha nome, contato, plano, data e horário."},{status:400});
 const err=validateSlot(date,time); if(err)return NextResponse.json({error:err},{status:400});
 const price=plans.find(p=>p.id===plan)?.price??null;
 const sb=supabaseAdmin();
 if(!sb){console.log("[booking:sem-supabase]",{name,plan,date,time});return NextResponse.json({ok:true,stored:false});}
 const{data:clash}=await sb.from("bookings").select("id").eq("date",date).eq("time",time).neq("status","cancelado").limit(1);
 if(clash?.length)return NextResponse.json({error:"Esse horário já está reservado. Escolhe outro."},{status:409});
 const{error}=await sb.from("bookings").insert({name,contact,plan,estimated_value:price,date,time,notes:notes||null,status:"solicitado"});
 if(error)return NextResponse.json({error:"Não consegui salvar agora."},{status:500});
 // Resend opcional: sem chave, apenas registra e não quebra.
 if(process.env.RESEND_API_KEY&&process.env.KURT_NOTIFICATION_EMAIL){
  try{const{Resend}=await import("resend");const resend=new Resend(process.env.RESEND_API_KEY);
   await resend.emails.send({from:process.env.BOOKING_FROM_EMAIL||"Kurt Editor <onboarding@resend.dev>",
    to:process.env.KURT_NOTIFICATION_EMAIL,subject:`Novo agendamento: ${name}`,
    text:`${name} (${contact}) pediu ${plan} em ${date} às ${time}. ${notes||""}`});}
  catch(e){console.error("[resend]",e);}}
 else console.log("[booking:resend-nao-configurado]",{name,plan,date,time});
 return NextResponse.json({ok:true,stored:true});}
