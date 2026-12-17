import Link from "next/link";
export const metadata={title:"Como funciona — Kurt Editor"};
const steps=[["1. Agende","Escolha plano ou serviço, dia e horário dentro do funcionamento."],
["2. Envie o material","Você manda os arquivos e referências do jeito que o Kurt combinar com você."],
["3. Edição no estúdio","Corte, ritmo, efeitos, legenda e thumbnail conforme seu plano."],
["4. Receba e publique","Vídeo pronto pra postar, com acabamento de outro nível."]];
export default function Page(){return(<section className="max-w-5xl mx-auto px-4"><h1 className="title text-6xl mb-10">Como funciona</h1>
<div className="grid sm:grid-cols-2 gap-5">{steps.map(([t,d])=><article key={t} className="card w-full"><h2 className="title text-3xl mb-2">{t}</h2><p className="text-white/70">{d}</p></article>)}</div>
<div className="card mt-6 w-full"><h2 className="title text-3xl mb-2">Garantia do estúdio</h2>
<p className="text-white/70">Atendimento direto com o Kurt, horários claros (seg–sex 09–18, sáb 09–13) e compromisso com o nível do seu canal.</p>
<Link className="btn mt-6" href="/agendamento">Começar agora</Link></div></section>);}
