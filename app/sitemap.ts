import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{
 const base=process.env.NEXT_PUBLIC_SITE_URL||"https://kurteditor.vercel.app";
 return ["","/servicos","/portfolio","/depoimentos","/planos","/como-funciona","/agendamento"]
  .map(p=>({url:`${base}${p}`,changeFrequency:"weekly" as const,priority:p===""?1:.8}));}
