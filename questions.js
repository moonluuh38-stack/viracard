// Fronts only. This path does not inspect the answer key, verdicts or comments.
const tidy=s=>s.replace(/\s+/g,' ').trim()
const key=s=>tidy(s).toLocaleLowerCase('pt-BR').replace(/[.?!;]+$/,'')
const end=s=>/[.?!]$/.test(s)?s:s.replace(/[,;:]$/,'')+'.'
const upper=s=>s.charAt(0).toLocaleUpperCase('pt-BR')+s.slice(1)

function constitutional(text){
 const t=tidy(text).replace(/[‐‑]/g,'-')
 if(!/CF\s*\/?\s*1988|Constituição Federal de 1988|Carta Política brasileira/i.test(t))return []
 const out=[]
 if(/preâmbulo/i.test(t)){
   if(/princípio fundamental/i.test(t))out.push('O preâmbulo da CF/1988 integra o rol dos princípios fundamentais da República?')
   if(/força normativa/i.test(t))out.push('O preâmbulo da CF/1988 possui força normativa cogente.')
   if(/intérpret|interpreta/i.test(t))out.push('Segundo o STF, que papel o preâmbulo pode desempenhar na interpretação das normas constitucionais?')
 }
 if(/promulgada|outorgada|quanto à origem/i.test(t)){
   out.push('Como se classifica a CF/1988 quanto à origem?','O que distingue uma Constituição promulgada de uma Constituição outorgada?')
 }
 if(/histórica|dogmática|modo de elaboração/i.test(t)){
   out.push('Como se classifica a CF/1988 quanto ao modo de elaboração?','Qual é a diferença entre uma Constituição histórica e uma Constituição dogmática?')
   if(/emenda/i.test(t)&&/histórica/i.test(t))out.push('Uma Constituição passa a ser histórica quando acumula muitas emendas ao longo dos anos.')
 }
 if(/quanto ao (?:seu )?conteúdo|constituição formal/i.test(t)){
   out.push('Como se classifica a CF/1988 quanto ao conteúdo?', 'Qual é a diferença entre uma norma formalmente constitucional e uma norma materialmente constitucional?')
   if(/matérias tipicamente constitucionais/i.test(t))out.push('O texto original da CF/1988 tratou exclusivamente de matérias tipicamente constitucionais.','Uma regra sobre assunto administrativo pode ter hierarquia constitucional por constar do texto da Constituição?')
 }
 if(/flexível|semirrígida|estabilidade|rigidez/i.test(t)){
   out.push('Como se classifica a CF/1988 quanto à estabilidade?','Como o procedimento de alteração de uma Constituição rígida se compara ao de uma lei ordinária?')
   if(/flexível/i.test(t)){
     const n=t.match(/(\d+) emendas constitucionais/i)?.[1]
     const year=t.match(/(?:final|dezembro) de (\d{4})/i)?.[1]
     out.push(n&&year?'O fato de a CF/1988 ter recebido '+n+' emendas até dezembro de '+year+' basta para classificá-la como flexível?':'A frequência das emendas determina se uma Constituição é flexível?')
   }
   if(/semirrígida/i.test(t))out.push('O que caracteriza uma Constituição semirrígida?', 'Na CF/1988, parte das normas constitucionais pode ser alterada pelo mesmo procedimento usado para modificar leis ordinárias.')
 }
 return out
}

function direct(line){
 const s=tidy(line).replace(/\s*\(C\/E\)$/i,'').replace(/^[,;: -]+/,'')
 if(!s)return ''
 const definition=s.match(/^(.{3,85}?)\s+(?:é definido como|é definida como|define-se como|consiste (?:em|na|no))\s+(.+)$/i)
 if(definition&&!/\b(?:não|somente|apenas|sempre|exclusivamente)\b/i.test(s))return 'Em que consiste '+definition[1].replace(/^(O|A) /,m=>m.toLowerCase())+'?'
 return end(upper(s))
}

function fromGroup(group){
 const first=group[0]
 const src=first.src.split(/(?:^|\n)\s*(?:gabarito|resposta correta|comentários?|justificativa|fundamentação)\s*[:–-]/i)[0]
 const stem=src.split(/^[ \t]*\(?[a-e][.)][ \t]+/im)[0].replace(/^(?:questão\s*)?\d+[.)-]?\s*/i,'')
 const sub=stem.split(/(?:^|\n)\s*(?:[IVX]+\s*[.\-–)]|\(\s*\))\s*/i)
 if(sub.length>2&&group.every(c=>!c.option||/^(?:[IVX]|[VF]\b|apenas|nenhum|todos|somente)/i.test(c.option))){
   return sub.slice(1).map(s=>direct(s.split(/\n(?:está correto|as afirmativas|assinale|são corret|é correto|estão corret)/i)[0])).filter(Boolean)
 }
 if(!first.letter){
   const topics=constitutional(first.q)
   if(topics.length)return topics
   return first.q.split(/;\s+(?=[A-ZÀ-Ú])/).map(direct).filter(Boolean)
 }
 const lead=tidy(stem)
 const ask=lead.match(/(?:^|[.!]\s+)((?:qual|quais|quem|como|em que|quando|quanto|o que|por que|a quem)\b[^?]{3,240}\?)/i)?.[1]
 const options=group.map(c=>c.option)
 if(options.every(o=>/^[\d.,% ]+$/.test(o))&&lead)return [ask||end(lead.replace(/\s+(?:é|eram|são)\s*:?$/i,'')+'?')]
 const result=[]
 if(ask&&!/alternativa|opção|a seguir|abaixo/i.test(ask))result.push(ask)
 const topic=lead.match(/(?:sobre|acerca d[aoe]s?|em relação a[oa]?)\s+(.{3,100}?)(?:,?\s+(?:assinale|julgue|marque)|[.:]$)/i)?.[1]
 for(const c of group){
   const opt=tidy(c.option).replace(/[.;]$/,'')
   if(ask&&opt.length<65&&opt.split(' ').length<7&&!/^\d/.test(opt)){
     result.push('O que caracteriza '+opt+' no contexto da questão “'+ask+'”?')
   }else if(/(?:assinale|marque|selecione|alternativa correta|alternativa incorreta)/i.test(c.q)){
     result.push((topic?'Sobre '+topic+', ':'')+direct(opt))
   }else result.push(direct(c.q))
 }
 return result
}
export function buildList(items){
 const groups=new Map(),unique=new Map()
 for(const c of items){
   const id=c.src||c
   if(!groups.has(id))groups.set(id,[])
   groups.get(id).push(c)
 }
 for(const group of groups.values()){
   const lines=group[0].src?fromGroup(group):[group[0].q]
   for(const q of new Set(lines.map(tidy).filter(Boolean))){
     const id=key(q)
     if(!unique.has(id))unique.set(id,{q,occurrences:0})
     unique.get(id).occurrences++
   }
 }
 return [...unique.values()]
}
export function numbered(cards){
 const items=cards.map(c=>tidy(c.q)).filter(Boolean)
 return items.map((q,i)=>(i+1)+'. '+q).join('\r\n')+(items.length?'\r\n':'')
}
export function readList(text){
 return text.trim().split(/\r?\n/).map(s=>tidy(s.replace(/^\s*\d+\s*[.)-]\s+/,''))).filter(Boolean).map(q=>({q}))
}
