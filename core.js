export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clean = s => s.replace(/\s+/g,' ').replace(/(\w)“/g,'$1 “').trim()
const tecURL = /^(?:https?:\/\/)?(?:www\.)?tecconcursos\.com\.br\/questoes\/\d+.*$/im
const number = /^(?:questão\s*(?:n[º°.]?\s*)?)?(\d{1,5})(?:[.)-]|\s|$)\s*/i

function splitQuestions(body) {
  if (tecURL.test(body)) {
    return body.split(tecURL).slice(1).map(block=>{
      const start=block.search(/^\s*\d{1,5}\)\s+/m)
      return (start>=0?block.slice(start):block).trim()
    })
  }
  const chunks=body.trim().split(/\n(?=\s*(?:questão\s*(?:n[º°.]?\s*)?\d+\b|\d{1,5}[.)-]\s+))/i)
  if(chunks.length>1&&!number.test(chunks[0].trim()))chunks.shift()
  return chunks.map(c=>c.trim())
}

function promptFor(stem,option) {
  const excerpt=stem.match(/(?:releia|leia) (?:o seguinte|o|este) (?:parágrafo|trecho).*?:\s*([\s\S]+?)\nSobre sua composição/i)
  if(excerpt) return clean(excerpt[1])+' O trecho '+option
  const last=stem.trim().split('\n').at(-1)
  if(/^Em .+[, :]$/i.test(last))return clean(last+' '+option)
  if(/^assinale .*classificação da oração/i.test(last)&&option.includes(' – ')){
    const [part,type]=option.split(' – ')
    return 'A oração '+part+' é subordinada '+type+'.'
  }
  const context=clean(stem.replace(/(?:assinale|marque|selecione)\s+(?:a |uma )?alternativa (?:correta|incorreta|errada)\s*[.:]?$/i,''))
  if(!context)return option
  return context+(/[:.,!?]$/.test(context)?' ':': ')+option
}

export function parse(raw){
 const cards=[],keys=new Map()
 const normalized=raw.replace(/\r/g,'').replace(/^\d{2}\/\d{2}\/\d{4},? +\d\d:\d\d.*$/gm,'')
   .replace(/^https?:\/\/[^\n]*\/cadernos\/\d+\/imprimir.*$/gmi,'').replace(/\n{2,}/g,'\n').trim()
 const [body,table='']=normalized.split(/\n\s*gabaritos?(?: oficial)?\s*:?\s*(?=\d+\s*[-–—.:)]?\s*(?:[a-e]|certo|errado|anulada)\b)/i)
 for(const m of table.matchAll(/(\d+)\s*[-–—.:)]?\s*(certo|errado|[a-e])\b/gi))keys.set(m[1],m[2].toUpperCase())
 const metadata=body.split(tecURL).slice(1).map(chunk=>{
   const header=chunk.trim().split('\n')
   return {board:header[0]?.split(/\s+[-–]\s+/)[0].slice(0,50),topic:header[1]?.split(/\s+[-–]\s+/).at(-1).slice(0,90)}
 })
 let index=0
 for(const src of splitQuestions(body)){
   const meta=metadata[index++]||{}
   const id=src.match(number)
   const text=src.slice(id?.[0].length||0).trim()
   const key=text.match(/(?:gabarito|resposta(?: correta)?|julgamento)\s*[:–-]?\s*\(?([a-e]|cert[ao]|corret[ao]|errad[ao]|incorret[ao])\b\)?[.]?/i)
   const ans=key?.[1]?.toUpperCase()||keys.get(id?.[1])||''
   const parts=(key?text.replace(key[0],'\nComentário: '):text).split(/(?:comentários?|justificativa|fundamentação|resolução|explicação)\s*[:–-]/i)
   const q=parts.shift().trim(),why=clean(parts.join(' '))
   if(!q)continue
   const label=id?'Questão '+id[1]:'Questão'
   const lined=q.split(/^[ \t]*\(?([A-E])\s*[).][ \t]+/im)
   const opts=lined.length>=5?lined:q.split(/(?:^|\s)\(?([A-E])\)\s+/i)
   if(opts.length>=5){
     const stem=opts[0].trim()
     const command=clean(stem).slice(-250)
     const negative=/\b(?:incorreta|errada|exceto)\b|não (?:é|está) corret[oa]/i.test(command)
     const pos=opts.findIndex((v,i)=>i%2&&v.toUpperCase()===ans)
     const known=pos>0&&!/mais adequada/i.test(command)
     const reason=known?label+' • Gabarito: '+ans+'. A alternativa '+(negative?'incorreta':'correta')+' é “'+clean(opts[pos+1])+'”.':''
     for(let j=1;j<opts.length;j+=2){
       const option=clean(opts[j+1])
       if(option)cards.push({...meta,key:ans,negative,option,letter:opts[j].toUpperCase(),q:promptFor(stem,option),a:known?((j===pos)!==negative):null,w:why||reason,src,label:label+' • '+opts[j].toUpperCase()})
     }
   }else{
     const statement=clean(q.replace(/\(?\s*\)?\s*certo\s*\(?\s*\)?\s*errado\s*$/i,'').split(/julgue (?:o item|a afirmação|a assertiva) (?:a seguir|seguinte)[.:]\s*/i).at(-1))
     const a=/^C/.test(ans)?true:/^[EI]/.test(ans)?false:null
     const w=why||(a===null?'':label+' • Gabarito: '+(a?'Certo':'Errado')+'.')
     if(statement)cards.push({...meta,key:ans,q:statement,a,w,src,label})
   }
 }
 return cards
}
export function txt(cards){
 let html=s=>esc(s).replace(/[\t\r\n]+/g,' ')
 return 'Frente\tVerso\r\n'+cards.map(({q,a,w},i)=>{
 let color=a?'#4CAF50':'#ff4444'
 return '<div style="font-weight: bold; color: #333333;">'+(i+1)+'. '+html(q)+'</div>\t<div style="border-left: 5px solid '+color+'; padding-left: 10px;"><strong>Julgamento:</strong> <span style="color: '+color+';">'+(a?'(C) Correta.':'(E) Errada.')+'</span><br><strong>Fundamentação:</strong> '+html(w)+'</div>'
 }).join('\r\n')
}

export function rich(s){
 return esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>')
}
export const front=(c,i)=>(i+1)+'. '+c.q.trim()+(c.open?' (Pergunta Aberta)':' (C/E)')
export function back(c,full=false){
 if(c.short&&!full&&!c.open)return (c.a?'**Certo.**':'**Errado.**')+(c.w.trim()?' '+c.w.trim():'')
 if(c.open)return '**Resposta:** '+c.w.trim()
 return '**Julgamento:** '+(c.a?'(C) Correta.':'(E) Errada.')+(c.w.trim()?' **Fundamentação:** '+c.w.trim():'')
}
const single=s=>s.replace(/[\t\r\n]+/g,' ').trim()
export function model(cards){
 return ['Frente;Verso',...cards.map((c,i)=>single(front(c,i))+';'+single(back(c,true)))].join('\r\n')
}
export function fromModel(text){
 const rows=text.trim().split(/\r?\n/).filter(r=>r.trim())
 if(!/^Frente\s*;\s*Verso$/i.test(rows.shift()?.trim()))throw Error('Use um TXT com o cabeçalho Frente;Verso.')
 return rows.map((r,i)=>{
   const pair=r.split(/;\s*(?=\*\*(?:Julgamento|Resposta):\*\*)/i)
   const q=pair[0].replace(/^\s*\d+\.\s*/,'').replace(/\s*\((C\/E|Pergunta Aberta)\)\s*$/i,'').trim()
   const open=/^\*\*Resposta:/i.test(pair[1])
   const ans=pair[1]?.match(/^\*\*Julgamento:\*\*\s*\(([CE])\)\s*(?:Correta|Errada)\.?\s*(?:\*\*Fundamentação:\*\*\s*)?/i)
   if(!q||pair.length!==2||(!open&&!ans))throw Error('Confira o julgamento ou a resposta na linha '+(i+2)+' do TXT.')
   return {q,open,a:open?null:ans[1].toUpperCase()==='C',w:pair[1].slice(open?'**Resposta:**'.length:ans[0].length).trim()}
 })
}
export function pendingReason(c){
 if(!c.q?.trim())return 'Preencha a frente.'
 if(c.commented&&!c.w?.trim()&&(c.open||typeof c.a==='boolean'))return 'Falta a explicação. Confira a questão de origem e complete o verso.'
 if(c.open)return c.w?.trim()?'':'Escreva a resposta.'
 return typeof c.a==='boolean'?'':'Escolha Certo ou Errado.'
}
export function readyCards(cards){
 return cards.filter(c=>!pendingReason(c))
}
// Inline styles travel with the TXT. Anki Basic provides the divider between fields.
const style='font-family:Verdana,Arial,sans-serif;text-align:left;line-height:1.5;overflow-wrap:anywhere'
export function faceHtml(c){
 const prefix=c.open?'':'[V ou F] '
 return '<div style="'+style+'">'+prefix+rich(c.q.trim()).replace(/\r?\n/g,'<br>')+'</div>'
}
export function answerHtml(c){
 const verdict=c.open?'':'<div style="font-weight:bold;color:'+(c.a?'#138247':'#e02222')+';margin-bottom:0.55em">'+(c.a?'Verdadeiro.':'Falso.')+'</div>'
 const body=rich(c.w.trim()).replace(/\r?\n/g,'<br>').replace(/(?:<br>|^| )Nota:\s*/g,'<br><br><strong style="color:#db2929">Nota:</strong> ')
 return '<div style="'+style+'">'+verdict+'<div style="color:#1273c8">'+body+'</div></div>'
}
// Use positional mapping. Localized #columns labels can map the back to tags.
export function anki(cards){
 return ['#separator:tab','#html:true',...readyCards(cards).map(c=>single(faceHtml(c))+'\t'+single(answerHtml(c)))].join('\r\n')
}
