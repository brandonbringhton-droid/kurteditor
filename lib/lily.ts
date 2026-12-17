import {plans,avulsos} from "./data";
const norm=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
 .replace(/\bvc\b/g,"voce").replace(/\bqto\b/g,"quanto").replace(/\bpra\b/g,"para").replace(/\btá\b/g,"esta");
export type LilyReply={text:string;mood:"idle"|"price"|"honest"|"happy"|"think";actions?:{label:string;href:string}[]};
let lastPlan:string|null=null;
export function lilyReply(raw:string):LilyReply{
 const s=norm(raw);
 const planBtn=(id:string,name:string)=>[{label:`Agendar o ${name}`,href:`/agendamento?plano=${id}`},{label:"Ver planos",href:"/planos"}];
 // recomendação por ritmo
 const vids=s.match(/(\d+)\s*(videos?|shorts?|reels?)/); const mins=s.match(/(\d+)\s*min/);
 if(vids){const n=+vids[1];const m=mins?+mins[1]:10;
  if(/short|reel|tiktok/.test(s)&&n<=3)return{text:`Para ${n} curto(s), o avulso sai melhor: ${avulsos[0].price} cada. Quer que eu já deixe o agendamento pronto?`,mood:"price",actions:[{label:"Agendar avulso",href:"/agendamento?plano=avulso"}]};
  const p=n<=4&&m<=10?plans[0]:n<=8&&m<=15?plans[1]:plans[2];lastPlan=p.id;
  return{text:`Com ${n} vídeos de ~${m} min por mês, o plano certo é o ${p.name}: R$${p.price}/mês (${p.features.join(", ").toLowerCase()}). Bora garantir seu horário?`,mood:"price",actions:planBtn(p.id,p.name)};}
 const budget=s.match(/(?:orcamento|tenho|ate|maximo)\D{0,12}(\d{2,4})/);
 if(budget){const b=+budget[1];const p=[...plans].reverse().find(p=>p.price<=b);
  if(p){lastPlan=p.id;return{text:`Com R$${b} você entra no ${p.name} (R$${p.price}/mês): ${p.features.join(", ").toLowerCase()}. Quer agendar?`,mood:"price",actions:planBtn(p.id,p.name)};}
  return{text:`Com R$${b}, o caminho é o avulso: curto ${avulsos[0].price}, YouTube 5–10 min ${avulsos[1].price}. Começa com um vídeo e sente o nível.`,mood:"price",actions:[{label:"Agendar avulso",href:"/agendamento?plano=avulso"}]};}
 if(/300|intermediario/.test(s)){lastPlan="intermediario";return{text:`O Intermediário é R$300/mês: 8 vídeos até 15 min, efeitos, zooms, legendas simples e 2 thumbnails. É o queridinho de quem posta toda semana.`,mood:"price",actions:planBtn("intermediario","Intermediário")};}
 if(/150|basico/.test(s)){lastPlan="basico";return{text:`O Básico é R$150/mês: 4 vídeos até 10 min, cortes/transições simples e áudio básico. Perfeito pra começar com constância.`,mood:"price",actions:planBtn("basico","Básico")};}
 if(/500|profissional/.test(s)){lastPlan="profissional";return{text:`O Profissional é R$500/mês: 12 vídeos até 20 min, efeitos especiais, legendas animadas e 4 thumbnails. Nível estúdio.`,mood:"price",actions:planBtn("profissional","Profissional")};}
 if(/thumbnail|capa/.test(s)&&/inclui|esse|vem/.test(s)){
  const p=plans.find(p=>p.id===lastPlan);
  if(p)return{text:p.id==="basico"?`No Básico thumbnail não está inclusa — avulsa sai ${avulsos[4].price}. No Intermediário já vêm 2. Quer subir de plano?`:`Sim! O ${p.name} inclui ${p.id==="intermediario"?"2":"4"} thumbnails por mês.`,mood:"happy",actions:planBtn(p.id,p.name)};}
 if(/pix|pagamento|pagar|parcel|cartao|boleto|prazo|demora|revis|alterac|entrega/.test(s))
  return{text:"Sendo sincera com você: pagamento, prazo e revisões o Kurt confirma direto no atendimento — não vou inventar condição aqui. Agenda um horário que ele te passa tudo certinho.",mood:"honest",actions:[{label:"Agendar agora",href:"/agendamento"}]};
 if(/domingo/.test(s))return{text:"Domingo o estúdio fecha. Mas seg–sex 09:00–18:00 e sábado 09:00–13:00 tem horário — quer que eu reserve um?",mood:"idle",actions:[{label:"Ver horários",href:"/agendamento"}]};
 if(/horario|hora|quando|abre|fecha|funciona/.test(s))return{text:"Funcionamento: segunda a sexta 09:00–18:00, sábado 09:00–13:00, domingo fechado. Qual dia fica melhor pra você?",mood:"idle",actions:[{label:"Agendar",href:"/agendamento"}]};
 if(/caro|desconto|promocao/.test(s))return{text:"Entendo. Pensa assim: no Intermediário são 8 vídeos + 2 thumbnails por R$300 — menos de R$40 por vídeo editado com efeitos e legenda. Um vídeo que retém paga o mês. Quer testar com um avulso primeiro?",mood:"think",actions:[{label:"Testar avulso",href:"/agendamento?plano=avulso"},{label:"Ver planos",href:"/planos"}]};
 if(/pensar|depois|talvez/.test(s))return{text:"Sem pressão. Só lembra que os horários da semana enchem — se quiser, deixo um pré-agendamento e você confirma com o Kurt. Quer ver o portfólio enquanto decide?",mood:"think",actions:[{label:"Ver portfólio",href:"/portfolio"},{label:"Agendar",href:"/agendamento"}]};
 if(/ja tenho editor|meu editor/.test(s))return{text:"Justo! Se um dia precisar de reforço em shorts, thumbnail ou um vídeo especial, o avulso resolve sem compromisso mensal. Quer conhecer os preços?",mood:"idle",actions:[{label:"Preços avulsos",href:"/planos"}]};
 if(/viral|algoritmo|crescer|retencao|views/.test(s))return{text:"Ninguém honesto promete viralizar. O que o Kurt entrega é edição feita pra retenção: corte no ritmo, legenda que prende e thumbnail que para o dedo. O resto é constância — e nisso os planos ajudam. Bora?",mood:"honest",actions:[{label:"Ver planos",href:"/planos"},{label:"Agendar",href:"/agendamento"}]};
 if(/preco|quanto|valor|custa|plano|mensal/.test(s))return{text:"Planos: Básico R$150/mês (4 vídeos), Intermediário R$300/mês (8 vídeos + 2 thumbnails) e Profissional R$500/mês (12 vídeos + 4 thumbnails). Avulso a partir de R$20. Quantos vídeos você posta por mês? Eu indico o ideal.",mood:"price",actions:[{label:"Ver planos",href:"/planos"},{label:"Agendar",href:"/agendamento"}]};
 if(/short|reel|tiktok|vertical/.test(s))return{text:`Shorts/Reels/TikTok o Kurt edita sim — avulso ${avulsos[0].price} ou dentro dos planos mensais. Quantos por mês você quer?`,mood:"happy",actions:[{label:"Agendar",href:"/agendamento"}]};
 if(/thumbnail|capa/.test(s))return{text:`Thumbnail personalizada: ${avulsos[4].price} avulsa, e já vem inclusa no Intermediário (2) e Profissional (4).`,mood:"price",actions:[{label:"Agendar",href:"/agendamento"}]};
 if(/portfolio|exemplo|trabalho|video dele/.test(s))return{text:"Dá uma olhada nos trabalhos recentes no portfólio — thumbnail real, clica e assiste. Depois me conta o que achou.",mood:"happy",actions:[{label:"Ver portfólio",href:"/portfolio"}]};
 if(/agendar|marcar|reservar|quero|contratar|comecar/.test(s))return{text:"Perfeito! Te levo pro agendamento — escolhe o plano, dia e horário dentro do funcionamento e pronto.",mood:"happy",actions:[{label:"Agendar agora",href:"/agendamento"}]};
 if(/oi|ola|bom dia|boa tarde|boa noite|e ai/.test(s))return{text:"Oi! Eu sou a Lily, assistente do Kurt Editor. Quer saber preços, ver o portfólio ou já agendar sua edição?",mood:"happy",actions:[{label:"Ver planos",href:"/planos"},{label:"Agendar",href:"/agendamento"}]};
 if(/obrigad|valeu/.test(s))return{text:"Imagina! Quando quiser tirar seu vídeo do papel, é só agendar. Tô por aqui.",mood:"happy",actions:[{label:"Agendar",href:"/agendamento"}]};
 if(/quem e voce|lily|robo|ia/.test(s))return{text:"Sou a Lily, a assistente virtual do estúdio. Sei tudo de planos, preços e horários — e te levo direto pro agendamento.",mood:"happy",actions:[{label:"Ver planos",href:"/planos"}]};
 return{text:"Posso te ajudar com preços e planos, serviços (YouTube, shorts, TikTok, thumbnails, lives), horários e agendamento. O que você quer saber?",mood:"think",actions:[{label:"Preços",href:"/planos"},{label:"Serviços",href:"/servicos"},{label:"Agendar",href:"/agendamento"}]};}
