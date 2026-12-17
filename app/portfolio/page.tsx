import VideoFacade from "@/components/VideoFacade";import {portfolio} from "@/lib/data";
export const metadata={title:"Portfólio — Kurt Editor"};
export default function Page(){return(<section className="max-w-7xl mx-auto px-4"><h1 className="title text-6xl mb-3">Portfólio</h1>
<p className="text-white/70 mb-10">Trabalhos recentes do canal. Clica e assiste aqui mesmo.</p>
<div className="grid md:grid-cols-3 gap-5">{portfolio.map(v=><VideoFacade key={v.youtube_id} id={v.youtube_id} title={v.title}/>)}</div></section>);}
