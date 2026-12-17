import {testimonials} from "@/lib/data";
export const metadata={title:"Depoimentos — Kurt Editor"};
export default function Page(){return(<section className="max-w-7xl mx-auto px-4"><h1 className="title text-6xl mb-10">Depoimentos</h1>
<div className="grid md:grid-cols-3 gap-5 [perspective:1000px]">{testimonials.map((t,i)=>(
<article key={t.name} className="card" style={{transform:`rotateY(${(i-1)*5}deg)`}}><p className="text-2xl text-neon">★★★★★</p>
<p className="my-4 text-white/85">“{t.text}”</p><p className="font-bold">{t.name}</p><p className="text-smoke text-sm">{t.role}{t.is_example?" • exemplo editável":""}</p></article>))}</div></section>);}
