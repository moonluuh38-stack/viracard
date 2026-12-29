import {essentials} from './summary.js?v=7'

// Match textual evidence, never a booklet ID, answer letter or question number.
function syntax(text,chosen) {
 const t=text.replace(/[‐‑–]/g,'-').replace(/\s+/g,' ')
 if(/pena que/i.test(t)&&/vai acabar/i.test(t)&&/uma subordinada à outra/i.test(chosen)){
   return {
    title:'Verbo subentendido e locução verbal',
    reason:'Recupere o verbo omitido em “**É** pena que o mundo vai acabar em breve”. Há duas orações. “Que o mundo vai acabar em breve” exerce a função de sujeito da oração principal. A substituição por “isso” deixa a função mais clara em “Isso é uma pena”.',
    trap:'Contar só os verbos visíveis. “Vai acabar” forma um único núcleo verbal e o “é” está oculto. Duas orações também não significam, por si só, coordenação.',

   }
 }
 if(/ao se aceitar/i.test(chosen)&&/temporal/i.test(chosen)&&/já que/i.test(t)&&/se determinado produto/i.test(t)){
   return {
    title:'O valor da conjunção no contexto',
    reason:'“Ao se aceitar a ideia” equivale a “**quando** se aceita a ideia”. A oração é adverbial temporal reduzida de infinitivo. “Já que” introduz causa e “para definir” indica finalidade. “Que exaltam determinadas marcas” restringe quais slogans são mencionados.',
    trap:'O “se” de “pouco importa se determinado produto é necessário” pode parecer condicional. Troque a oração por “isso”. Em “isso pouco importa”, “isso” é sujeito. O “se” introduz uma oração substantiva.',

   }
 }
 if(/dois períodos.*segundo deles composto/i.test(chosen)&&/releia o seguinte parágrafo/i.test(t)){
   const quotation=t.match(/releia o seguinte parágrafo[^:]*:\s*["“]([^"”]+)["”]/i)?.[1]
   const parts=quotation?.trim().split(/(?<=\.)\s+/)
   if(parts?.length===2){
     const ends=parts.map(s=>'“'+s.trim().split(/\s+/).slice(-2).join(' ')+'”')
     const verbs=/apareceu.*acusou.*disse.*prometeu/is.test(parts[1])?'Na segunda parte, “apareceu”, “acusou”, “disse” e “prometeu” já mostram que há várias orações.':'O segundo período contém mais de uma oração.'
     return {title:'Período simples ou composto',
      reason:'Há **dois períodos**. As duas marcas de encerramento são '+ends[0]+' e '+ends[1]+' '+verbs,
      trap:'A alternativa que também conta dois períodos pode parecer correta. Confira a segunda parte da afirmação. Uma vírgula pode separar orações sem encerrar o período.',
     }
   }
 }
 if(/impõe-se a intimação/i.test(t)&&/sujeito posposto/i.test(t)&&chosen==='Certo'){
   return {title:'Sujeito posposto na voz passiva',
    reason:'Na voz passiva analítica, “impõe-se a intimação do interessado” equivale a “**a intimação do interessado é imposta**”. O termo recebe a ação e é o sujeito paciente. Ele aparece depois do verbo.',
    trap:'A posição depois do verbo sugere objeto direto. Faça o teste do plural. “Impõem-se as intimações” mostra a concordância com o sujeito. Aqui o “se” é partícula apassivadora.',
     }
 }
 if(/a lei define/i.test(t)&&/exige.*prevê/is.test(t)&&/sujeito elíptico/i.test(t)&&chosen==='Certo'){
   return {title:'Sujeito elíptico e concordância',
    reason:'O período anterior começa com “**A lei** define linguagem simples”. Retome esse sujeito nas duas ações seguintes. “[A lei] também exige […] e [a lei] prevê […]”. Os dois verbos ficam na terceira pessoa do singular.',
    trap:'O substantivo plural mais próximo pode distrair. Procure quem pratica as duas ações. O sujeito está omitido, mas o contexto permite identificá-lo.',
     }
 }
}

const contrasts=[
 [/\b(?:exceto|incorreta|errada)\b|não (?:é|está) corret/i,'Comando invertido','Confira se a prova pede a exceção. A opção a marcar pode conter justamente a afirmação falsa.'],
 [/\b(?:sempre|nunca|jamais|somente|necessariamente|exclusivamente|obrigatoriamente|qualquer|apenas|todos|todas)\b/i,'Alcance da regra','A palavra “$” muda o alcance da afirmação. Verifique se a regra admite exceções antes de julgar.'],
 [/\b\d+\s*(?:dias?|meses|anos?|horas?|%)/i,'Prazo ou quantidade','Confira “$” junto com a unidade e a referência usada para a contagem.'],
 [/\b(?:pode|deve|poderá|deverá|facultativo|obrigatório)\b/i,'Faculdade ou obrigação','Observe “$”. Uma permissão e uma obrigação têm consequências diferentes.'],
 [/\bnão\b/i,'Negação','Identifique qual parte da frase a palavra “não” modifica. Inverta mentalmente a afirmação e compare as duas leituras.']
]
function difference(a,b){
 const x=a.replace(/[.,;:]$/,'').split(/\s+/)
 const y=b.replace(/[.,;:]$/,'').split(/\s+/)
 let start=0,end=0
 while(start<x.length&&start<y.length&&x[start].toLowerCase()===y[start].toLowerCase())start++
 while(end+start<x.length&&end+start<y.length&&x.at(-end-1).toLowerCase()===y.at(-end-1).toLowerCase())end++
 if(start+end<2)return null
 const parts=[x,y].map(v=>v.slice(start,v.length-end).join(' '))
 return parts.every(t=>t&&t.length<70)?parts:null
}
function compare(group,right){
 const tokens=s=>new Set(s.toLowerCase().match(/[\p{L}\d]+/gu)||[])
 const words=tokens(right?.option||'')
 const score=c=>{
   const other=tokens(c.option||'')
   return [...other].filter(x=>words.has(x)).length/Math.max(1,new Set([...other,...words]).size)
 }
 const wrong=group.filter(c=>c.a===false).sort((a,b)=>score(b)-score(a))[0]
 const pair=wrong?.option&&right?.option&&difference(wrong.option,right.option)
 if(pair&&!group[0].negative){
   const [bad,good]=pair
   const title=/[0-9]/.test(bad+good)?'Prazo ou quantidade':'Troca de termos'
   return {title,trap:'A alternativa '+wrong.letter+' troca **“'+good+'”** por “'+bad+'”. O restante da formulação pode parecer idêntico. Confira justamente esse trecho.',wrong}
 }
 const text=(group[0].negative?'incorreta ':'')+(wrong?.option||right?.option||group[0].q)
 for(const [rx,title,tip] of contrasts){
   const match=text.match(rx)
   if(match)return {title,trap:tip.replace('$',match[0]),wrong}
 }
 if(wrong?.option&&right?.option){
   return {title:'Alternativas próximas',trap:'Compare “'+wrong.option+'” com “'+right.option+'”. Observe qual condição muda entre as duas formulações.',wrong}
 }
 return {title:'Leitura do enunciado',trap:'O material não permite identificar uma pegadinha específica com segurança.',wrong}
}

export function resolve(items){
 const groups=new Map()
 for(const card of items){
   if(!groups.has(card.src))groups.set(card.src,[])
   groups.get(card.src).push(card)
 }
 return [...groups.values()].map(group=>{
   const first=group[0]
   const selected=first.letter?group.find(c=>c.letter===first.key):first
   const answer=first.letter?selected?.letter:first.a==null?null:first.a?'Certo':'Errado'
   const choice=selected?.option||''
   const label=first.label.split(' • ')[0]
   const comment=first.w.startsWith('Questão')&&first.w.includes('• Gabarito:')?'':first.w
   const solution=answer?syntax(first.src,choice||answer):null
   const generic=compare(group,group.find(c=>c.a===true))
   const reason=solution?.reason||comment||(choice?(first.negative?'O enunciado pede a exceção. ':'')+'O gabarito indica “'+choice+'”. O PDF não traz justificativa.':answer?'O PDF traz apenas o julgamento, sem justificativa.':'Não encontrei um gabarito confirmado. Confira a questão original antes de estudar.')
   const info={label,answer,explained:!!(solution||comment),board:first.board||'',topic:first.topic||solution?.title||generic.title,src:first.src,reason,title:solution?.title||generic.title,trap:solution?.trap||generic.trap}
   return {group,info,wrong:generic.wrong}
 })
}

// Only count questions from this upload, separately for each examining board.
export function frequencies(solutions,field='topic'){
 const counts=new Map()
 for(const item of solutions){
   const name=item[field]
   const key=JSON.stringify([item.board,name])
   if(!counts.has(key))counts.set(key,{board:item.board,name,count:0})
   counts.get(key).count++
 }
 return [...counts.values()].sort((a,b)=>b.count-a.count)
}

export function generate(plans,mode='mixed'){
 const topics=frequencies(plans.map(p=>p.info))
 const repeats=frequencies(plans.map(p=>p.info),'title')
 const count=(stats,i,key)=>stats.find(x=>x.board===i.board&&x.name===i[key])?.count||0
 const ordered=mode==='source'?plans:[...plans].sort(({info:a},{info:b})=>
   count(topics,b,'topic')-count(topics,a,'topic') || count(repeats,b,'title')-count(repeats,a,'title'))
 const cards=[],seen=new Set()
 for(const plan of ordered){
   for(const card of essentials(plan,mode)){
     const key=JSON.stringify([card.q,card.a,card.w])
     if(mode!=='source'&&card.a!==null&&seen.has(key))continue
     if(card.open&&seen.has(key))continue
     seen.add(key)
     cards.push({...card,short:mode!=='source',origin:plan.info.label,originBoard:plan.info.board})
   }
 }
 return cards
}
