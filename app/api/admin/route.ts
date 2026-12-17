import {NextResponse} from "next/server";import {cookies} from "next/headers";import {createHash} from "crypto";import {supabaseAdmin} from "@/lib/supabase";
const sha=(s:string)=>createHash("sha256").update(s).digest("hex");
async function authed(){const c=await cookies();const hash=process.env.ADMIN_PASSWORD_HASH;
 return !!hash&&c.get("kurt_admin")?.value===sha(hash+"kurt");}
export async function POST(req:Request){const{password}=await req.json().catch(()=>({}));
 const hash=process.env.ADMIN_PASSWORD_HASH;
 if(!hash)return NextResponse.json({error:"Admin não configurado: defina ADMIN_PASSWORD_HASH na Vercel."},{status:503});
 if(!password||sha(password)!==hash)return NextResponse.json({error:"Senha incorreta."},{status:401});
 const res=NextResponse.json({ok:true});
 res.cookies.set("kurt_admin",sha(hash+"kurt"),{httpOnly:true,sameSite:"lax",path:"/",maxAge:60*60*12});
 return res;}
export async function GET(){if(!(await authed()))return NextResponse.json({error:"Não autorizado."},{status:401});
 const sb=supabaseAdmin();if(!sb)return NextResponse.json({bookings:[],note:"Supabase não configurado."});
 const{data}=await sb.from("bookings").select("*").order("created_at",{ascending:false}).limit(200);
 return NextResponse.json({bookings:data||[]});}
export async function PATCH(req:Request){if(!(await authed()))return NextResponse.json({error:"Não autorizado."},{status:401});
 const{id,status,paid}=await req.json();const sb=supabaseAdmin();if(!sb)return NextResponse.json({error:"Sem Supabase."},{status:503});
 const{error}=await sb.from("bookings").update({status,paid}).eq("id",id);
 return error?NextResponse.json({error:error.message},{status:500}):NextResponse.json({ok:true});}
