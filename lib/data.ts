export const plans=[
 {id:"basico",name:"Básico",price:150,period:"/mês",features:["4 vídeos/mês até 10 min","Cortes e transições simples","Edição básica de áudio"],featured:false},
 {id:"intermediario",name:"Intermediário",price:300,period:"/mês",features:["8 vídeos/mês até 15 min","Efeitos, transições e zooms","Legendas simples","2 thumbnails"],featured:true},
 {id:"profissional",name:"Profissional",price:500,period:"/mês",features:["12 vídeos/mês até 20 min","Efeitos especiais","Legendas e animações","4 thumbnails"],featured:false}];
export const avulsos=[
 {name:"Vídeo curto (Shorts/Reels)",price:"R$20–50"},{name:"YouTube 5–10 min",price:"R$50–100"},
 {name:"YouTube 10–20 min",price:"R$100–180"},{name:"Efeitos / edição avançada",price:"R$150–300"},
 {name:"Thumbnail",price:"R$20–50"}];
export const services=[
 {name:"Edição para YouTube",desc:"Ritmo, retenção e cortes que seguram o clique até o fim."},
 {name:"Shorts e Reels",desc:"Verticais rápidos, legendados e feitos pra loop."},
 {name:"TikTok",desc:"Edição nativa da plataforma, trend sem perder identidade."},
 {name:"Thumbnails personalizadas",desc:"Capas que param o dedo e vendem o vídeo."},
 {name:"Vídeos para lives",desc:"Cortes dos melhores momentos da sua live."},
 {name:"Edição profissional com efeitos",desc:"Motion, VFX e acabamento de estúdio."}];
export const portfolio=[
 {youtube_id:"JI0NRWcocLc",title:"Trabalho recente 1",category:"YouTube"},
 {youtube_id:"m8db4wpkre0",title:"Trabalho recente 2",category:"YouTube"},
 {youtube_id:"fdhgCXtHDs8",title:"Trabalho recente 3",category:"YouTube"}];
export const testimonials=[
 {name:"Cliente exemplo",role:"Canal de games",text:"Exemplo editável no admin: a edição subiu o nível do canal.",is_example:true},
 {name:"Cliente exemplo 2",role:"Streamer",text:"Exemplo editável no admin: cortes de live rápidos e no ponto.",is_example:true},
 {name:"Cliente exemplo 3",role:"Criador de shorts",text:"Exemplo editável no admin: retenção dos verticais melhorou muito.",is_example:true}];
export const faqs=[
 {q:"Como funciona o agendamento?",a:"Você escolhe plano ou serviço, dia e horário dentro do funcionamento. O Kurt confirma a solicitação."},
 {q:"Quais os horários?",a:"Segunda a sexta 09:00–18:00, sábado 09:00–13:00, domingo fechado."},
 {q:"Posso contratar avulso?",a:"Sim: shorts, vídeos de YouTube, efeitos e thumbnails têm preços avulsos na página de planos."},
 {q:"Pagamento, prazo e revisões?",a:"Esses detalhes o Kurt confirma direto com você no atendimento, sem letra miúda inventada."}];
export const hours={weekday:[9,18],saturday:[9,13],sunday:null} as const;
export function validateSlot(dateStr:string,timeStr:string):string|null{
 const d=new Date(`${dateStr}T${timeStr}:00`); if(isNaN(d.getTime()))return "Data ou horário inválidos.";
 const day=d.getDay(); if(day===0)return "Domingo fechado.";
 const [open,close]=day===6?hours.saturday:hours.weekday; const h=d.getHours()+d.getMinutes()/60;
 if(h<open||h>=close)return day===6?"Sábado: 09:00–13:00.":"Segunda a sexta: 09:00–18:00.";
 return null;}
