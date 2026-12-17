import {NextResponse} from "next/server";import {cookies} from "next/headers";import {createHash} from "crypto";import {put} from "@vercel/blob";import {supabaseAdmin} from "@/lib/supabase";
const sha=(s:string)=>createHash("sha256").update(s).digest("hex");
export async function POST(req:Request){
 const hash=process.env.ADMIN_PASSWORD_HASH;const c=await cookies();
 if(!hash||c.get("kurt_admin")?.value!==sha(hash+"kurt"))return NextResponse.json({error:"Não autorizado."},{status:401});
 if(!process.env.BLOB_READ_WRITE_TOKEN)return NextResponse.json({error:"Vercel Blob não configurado: conecte o store kurteditor ao projeto na Vercel (BLOB_READ_WRITE_TOKEN)."}, {status:503});
 const fd=await req.formData();const file=fd.get("file") as File|null;const slot=String(fd.get("slot")||"midia");
 if(!file)return NextResponse.json({error:"Envie um arquivo."},{status:400});
 if(!file.type.startsWith("image/"))return NextResponse.json({error:"Só imagens."},{status:400});
 if(file.size>8*1024*1024)return NextResponse.json({error:"Máximo 8 MB."},{status:400});
 const blob=await put(`kurteditor/${slot}/${Date.now()}-${file.name}`,file,{access:"public",token:process.env.BLOB_READ_WRITE_TOKEN});
 const sb=supabaseAdmin();
 if(sb)await sb.from("settings").upsert({key:`midia:${slot}`,value:{url:blob.url,pathname:blob.pathname}});
 return NextResponse.json({ok:true,url:blob.url,pathname:blob.pathname});}
