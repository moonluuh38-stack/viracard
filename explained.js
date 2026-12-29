// Each case tests the same distinction with a different sentence or set of facts.
// Match the tested construction and its context, not the source file or question ID.
const cases=[
 {
  match:/uma (?:oração )?subordinada à outra|substantiva subjetiva|verbo subentendido/i,
  vf:['Em “Pena que o prazo vai acabar”, há uma única oração, pois “vai acabar” é uma locução verbal.',false,
  'O erro está em **uma única**. A locução conta como um só núcleo verbal, mas há outro verbo implícito. Recupere-o em “**É** pena que o prazo vai acabar”. A oração iniciada por “que” é o sujeito de “é pena”.'],
  ask:['Em “É provável que a prova seja adiada”, que função exerce “que a prova seja adiada”?',
  '**Sujeito.** Pergunte “O que é provável?”. A resposta é a oração inteira.\nNota: a troca por “isso” confirma a análise em “Isso é provável”. Trata-se de uma oração subordinada substantiva subjetiva.']
 },
 {
  match:/adverbial.*temporal|temporal.*adverbial|oração temporal/i,
  vf:['A ata diz “Ao receber o recurso, a comissão suspendeu a sessão”. A troca de “Ao receber” por “Para receber” mantém o sentido.',false,
  '“**Ao receber**” situa a suspensão no tempo. Equivale a “quando recebeu”. Já “**para receber**” indicaria a finalidade da suspensão. A troca muda a relação entre as ações.'],
  ask:['“Ao conferir a lista, Ana percebeu uma ausência.” Que relação “ao conferir a lista” estabelece com a descoberta?',
  '**Tempo.** Ana percebeu a ausência quando conferiu a lista. A construção “ao + infinitivo” indica o momento da descoberta.\nNota: “para conferir” indicaria finalidade.']
 },
 {
  match:/segundo deles (?:simples|composto)|dois períodos|período simples ou composto/i,
  vf:['“O edital saiu. Ana leu o texto e apresentou recurso.” Há dois períodos, e apenas o segundo é composto.',true,
  'O primeiro período tem um único núcleo verbal, **saiu**. No segundo, **leu** e **apresentou** formam duas orações ligadas por “e”. Compartilhar o sujeito “Ana” não transforma as duas ações em uma única oração.'],
  ask:['“O edital saiu. Ana leu o texto e pediu a revisão.” Quantos períodos e quantas orações há?',
  '**Dois períodos e três orações.** O primeiro termina em “saiu”. No segundo, “leu” e “pediu” são núcleos de orações distintas, embora o sujeito seja o mesmo.']
 },
 {
  match:/sujeito posposto|partícula apassivadora|sujeito paciente|passiva sintética/i,
  vf:['Uma servidora escreveu “Arquivou-se o pedido”. Ao substituir “o pedido” por “os pedidos”, ela pode manter o verbo no singular, pois o termo vem depois dele.',false,
  'O correto é **“Arquivaram-se os pedidos”**. A frase equivale a “Os pedidos foram arquivados”. Mesmo depois do verbo, “os pedidos” é sujeito paciente e exige o plural.\nNota: em “Precisa-se de fiscais”, o verbo exige a preposição “de”. Por isso, “de fiscais” não é sujeito.'],
  ask:['Ao passar “Publicou-se a portaria” para o plural, como fica o verbo?',
  '**Publicaram-se as portarias.** Na voz passiva, “as portarias” é o sujeito, mesmo depois do verbo. A reescrita “As portarias foram publicadas” mostra por que a concordância é obrigatória.']
 },
 {
  match:/sujeito (?:elíptico|oculto|desinencial)|mesmo sujeito elíptico/i,
  vf:['“A comissão ouviu os candidatos. Depois, publicou o resultado.” O singular de “publicou” está correto, embora “candidatos” esteja no plural.',true,
  'Quem publicou foi **a comissão**. Esse sujeito está oculto na segunda frase. “Os candidatos” completa o sentido de “ouviu” e não controla a concordância de “publicou”.'],
  ask:['“A diretoria consultou os técnicos. Em seguida, revisou o projeto e aprovou a proposta.” Quem praticou as duas últimas ações?',
  '**A diretoria.** O sujeito de “revisou” e “aprovou” está oculto e pode ser recuperado na frase anterior.\nNota: “os técnicos” é objeto direto de “consultou”. A proximidade do plural pode induzir ao erro.']
 },
 {
  match:/locução verbal|período simples/i,
  vf:['Em “Os fiscais vão conferir os documentos”, a presença de duas formas verbais torna o período composto.',false,
  '“**Vão conferir**” expressa uma única ação. “Vão” auxilia o verbo principal “conferir”. Juntos, formam uma locução verbal e um só núcleo de oração.']
 },
 {
  match:/oração (?:subordinada )?adjetiva|adjetiva.*(?:explicativ|restritiv)/i,
  vf:['Em “Os servidores que estavam de plantão foram convocados”, inserir vírgulas antes de “que” e depois de “plantão” preserva o sentido.',false,
  'Sem vírgulas, “que estavam de plantão” **restringe** a convocação a esse grupo. Com vírgulas, o trecho passa a explicar uma característica de todos os servidores mencionados.']
 },
 {
  match:/adverbial.*condicional|conjunção integrante/i,
  vf:['Em “A comissão perguntou se o candidato recorreria”, o “se” introduz uma condição para a pergunta.',false,
  'O trecho “se o candidato recorreria” é **o que a comissão perguntou**. O “se” introduz uma pergunta indireta. Compare com a condição em “Se houver recurso, a comissão se reunirá”.']
 },
 {
  match:/adverbial.*causal|adverbial.*consecutiv|já que/i,
  vf:['“O prazo foi reaberto, já que o sistema falhou.” A falha do sistema é a causa da reabertura.',true,
  '“**Já que**” equivale a “porque”. A falha explica a decisão de reabrir o prazo. A consequência é a reabertura.']
 },
 {
  match:/órgão especial/i, context:/tribuna(?:l|is)|julgadores|art\.?\s*93/i,
  vf:['Um tribunal tem 30 julgadores. Seu presidente afirma que a Constituição o obriga a criar um órgão especial. O número de julgadores torna a criação obrigatória.',false,
  'A palavra decisiva é **poderá**. Ter mais de 25 julgadores permite a criação do órgão especial, mas não obriga o tribunal a criá-lo.\nNota: se criado, terá de 11 a 25 membros. CF, art. 93, XI.']
 },
 {
  match:/vacatio legis|vigência.*publicação oficial|lei.*começa a vigorar/i,context:/LINDB|publicação oficial|vigorar em todo o país/i,
  vf:['Uma lei brasileira foi publicada sem cláusula de vigência. Por ser federal, já pode ser aplicada como lei em vigor no dia seguinte à publicação.',false,
  'Sem prazo específico, vale a regra geral de **45 dias após a publicação oficial** para a vigência no país. A publicação dá publicidade à lei, mas não elimina esse intervalo. LINDB, art. 1º.'],
  ask:['Uma lei não fixou data de vigência. Qual é o prazo geral para que entre em vigor no Brasil e qual evento inicia a contagem?',
  '**45 dias após a publicação oficial.** É a regra supletiva do art. 1º da LINDB. A data da sanção não inicia esse prazo.']
 },
 {
  match:/revoga.*lei anterior|revogação tácita|a par das já existentes/i,
  vf:['Uma lei nova acrescentou regras compatíveis com uma lei anterior e não disciplinou toda a matéria. Só por ser posterior, revogou a norma antiga.',false,
  'O erro é supor que **a mera sucessão no tempo** basta. Sem revogação expressa, incompatibilidade ou disciplina integral da matéria, as normas podem coexistir. LINDB, art. 2º, §§ 1º e 2º.']
 },
 {
  match:/repristinação|lei revogadora/i,
  vf:['A lei B revogou a lei A. Depois, a lei C revogou B sem mencionar A. Em regra, A voltou automaticamente a vigorar.',false,
  'A perda de vigência da lei B **não restaura automaticamente** a lei A. Para que a lei anterior volte a vigorar, é necessária disposição nesse sentido. LINDB, art. 2º, § 3º.']
 },
 {
  match:/reuniões preparatórias/i,context:/senad(?:o|or)/i,
  vf:['No início de nova legislatura do Senado, um integrante da Mesa anterior encerrou o mandato e foi reeleito. A reeleição lhe assegura a participação na direção dos trabalhos preparatórios pela Mesa anterior.',false,
  'A exceção alcança quem **encerrou o mandato com a legislatura**, mesmo que tenha sido reeleito. O novo mandato não elimina a exclusão prevista para a direção desses trabalhos.'],
  ask:['Uma nova legislatura do Senado vai começar. Quem dirige os trabalhos das reuniões preparatórias?',
  '**A Mesa anterior.** A regra atribui a direção à Mesa que já exercia a função.\nNota: ficam de fora os senadores cujos mandatos terminaram com a legislatura, mesmo que tenham sido reeleitos. A reeleição não afasta essa exceção.']
 },
 {
  match:/proporcionalidade partidária|vaga.*comissão/i,context:/senador|senado/i,
  vf:['Lúcia representava o partido Azul em uma comissão do Senado. Ao se filiar ao partido Verde, levou automaticamente a vaga para a nova legenda.',false,
  'A vaga permanece com o **partido Azul**. A substituição de Lúcia deve preservar a proporcionalidade partidária fixada para a comissão. A mudança de filiação, por si só, não dá uma vaga a mais ao partido Verde.']
 }
]

const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const clean=s=>s.replace(/\s+/g,' ').trim()
const stop=s=>/[.?!]$/.test(s)?s:s+'.'
function caseFor(group,info,mode){
 const tested=group.map(c=>c.q).join(' ')
 const source=norm(info.src)
 // Prefer the concept actually supported by the key to a topic found in a distractor.
 const focus=group.find(c=>c.letter&&c.letter===info.answer)?.q||tested
 const applicable=cases.filter(c=>c.match.test(tested)&&(!c.context||c.context.test(info.src)))
 const topic=applicable.find(c=>c.match.test(focus))||applicable[0]
 if(!topic)return
 const useQuestion=mode==='mixed'&&topic.ask&&/sujeito (?:elíptico|oculto|desinencial)|substantiva subjetiva|uma subordinada à outra|vacatio legis|reuniões preparatórias/i.test(tested)
 const [q,a,w]=useQuestion?[topic.ask[0],null,topic.ask[1]]:topic.vf
 if(source.includes(norm(q)))return
 return {q,a,w,open:a===null}
}

// Identify the smallest meaningful contrast between two options.
function contrast(good,bad){
 const positive=good.split(/\s+/),negative=bad.split(/\s+/)
 let first=0,last=0
 while(first<Math.min(positive.length,negative.length)&&positive[first]===negative[first])first++
 while(first+last<Math.min(positive.length,negative.length)&&positive.at(-1-last)===negative.at(-1-last))last++
 if(first+last<2)return
 const [yes,no]=[positive,negative].map(words=>words.slice(first,words.length-last).join(' ').replace(/[.,;:]$/,''))
 if(!yes||!no||yes.length>65||no.length>65)return
 return {yes,no}
}

function fromEvidence({group,info,wrong},mode){
 const fact=group.find(c=>c.a===true)
 const chosen=group.find(c=>c.letter===info.answer)
 const first=group[0]
 const note=first.w&&!/^Questão(?: \d+)? • Gabarito:/.test(first.w)?first.w.trim():''
 const stem=clean(info.src.split(/^[ \t]*\(?[a-e][.)]\s+/im)[0].replace(/^\s*\d+[.)]\s*/,''))
 const prompt=stem.match(/(?:^|[.!]\s+)((?:qual|quais|quem|quando|quanto|a quem|em que|como|onde|por que)\b[^?]{4,165}\?)/i)?.[1]
 const extra=note?'\nNota: '+note:''
 if(fact&&wrong?.option&&fact.option&&!first.negative){
   const good=clean(fact.option).replace(/[.;]$/,'')
   const bad=clean(wrong.option).replace(/[.;]$/,'')
   const base=prompt?prompt+' ':stem.length<135&&!/assinale|marque|selecione/i.test(stem)?stem+' ':''
   const duration=/^(.*?)(\d+)\s+(dias?|horas?|anos?|meses)(\s+úteis|\s+corridos)?[.]?$/i
   const a=good.match(duration), b=bad.match(duration)
   if(a&&b&&a[1]===b[1]&&a[3]===b[3]&&a[4]===b[4]&&+a[2]!==+b[2]&&
       /prazo|limite/i.test(base+good)&&!/(mínimo|prorrog|exce|salvo|até que|caso)/i.test(base+good)){
     const unit=a[3]+(a[4]||'')
     const delta=+b[2]-Number(a[2])
     const diff=Math.abs(delta)===1?('1 '+unit.replace('dias','dia').replace('horas','hora').replace('anos','ano').replace('meses','mês').replace('úteis','útil').replace('corridos','corrido')):Math.abs(delta)+' '+unit
     const detail='O prazo é de **'+a[2]+' '+unit+'**. Usar '+b[2]+' '+unit+' faria a contagem terminar **'+diff+(delta>0?' depois':' antes')+'** do prazo correto.'
     const name=a[1].trim().replace(/\s+(?:é de|é|de|será de)$/i,'')
     if(prompt&&mode==='mixed')return {q:'Na revisão, Ana anotou “'+bad+'” para a pergunta “'+prompt+'”. Qual ajuste deve fazer?',a:null,open:true,w:detail+extra}
     return {q:base+'Ao montar seu calendário, Ana reservou '+b[2]+' '+unit+(name?' para '+name[0].toLowerCase()+name.slice(1):'')+'. Ela usou o prazo correto.',a:false,w:detail+extra}
   }
   const pair=contrast(good,bad)
   if(pair){
     const {yes,no}=pair
     const modal=/^(?:pode|deve|poderá|deverá|facultativ[ao]|obrigatóri[ao])$/i
     if(modal.test(yes)&&modal.test(no)){
       const permissive=/^(pode|poderá|facultativ[ao])$/i.test(yes)
       if(!/\bnão\b/i.test(good)){
         return {q:base+'Uma equipe recebeu a orientação “'+good+'”. Ao redigir o manual, trocou “'+yes+'” por “'+no+'”. A troca mantém o sentido da orientação.',a:false,
          w:'**“'+yes+'”** expressa '+(permissive?'uma faculdade. A troca tornaria obrigatória uma conduta que admite escolha.':'um dever. A troca daria margem de escolha a quem tem de cumprir a regra.')+extra}
       }
     }
     if(new RegExp('^(apenas|somente|sempre|nunca|todos|todas|qualquer|exclusivamente)$','i').test(no)||note){
       return {q:base+'Uma aluna substituiu “'+yes+'” por “'+no+'” ao resumir a regra “'+good+'”. A nova frase conserva o alcance da regra.',a:false,
         w:'A expressão **“'+no+'”** muda o alcance de **“'+yes+'”**.'+(note?extra:' A nova redação impõe uma restrição ou generalização que o texto original não prevê.')}
     }
     return {q:base+'Um colega anotou “'+good+'”. Ele pode trocar “'+yes+'” por “'+no+'” sem alterar a regra.',a:false,
      w:'A troca mudaria o ponto decisivo do enunciado. A regra diz **“'+yes+'”**. A versão com “'+no+'” levaria a outra conclusão.'+extra}
   }
 }
 if(prompt&&chosen&&!first.negative&&note&&mode==='mixed'){
   return {q:'Um candidato escolheu “'+(wrong?.option||'outra resposta').replace(/[.;]$/,'')+'” ao resolver “'+prompt+'”. Como você corrigiria essa escolha?',a:null,open:true,w:'**'+stop(chosen.option)+'** '+note}
 }
 const target=wrong||fact||first
 const statement=clean(target.q).replace(/^(?:em relação a[^,]{1,60}, )?é correto afirmar que (.)/i,(_,first)=>first.toUpperCase()).replace(/^(?:julgue o item a seguir|é correto afirmar que)[:.]?\s*/i,'')
 const conditional=statement.match(/^(.{5,125}?)\s*,?\s+(salvo se|exceto se|a menos que|desde que|somente se|apenas se)\s+(.{4,105}?)[.]?$/i)
 if(conditional&&target.a===true){
   const [,main,link,condition]=conditional
   const summary=main.replace(/,$/,'')
   const exception=/salvo|exceto|a menos/i.test(link)
   return {q:'Um manual resumiu a regra assim: “'+summary+'”. Retirar o trecho “'+link+' '+condition+'” mantém o alcance da regra.',a:false,
    w:'O trecho retirado estabelece uma **'+(exception?'exceção':'condição')+'**. '+(exception?'Sem ele, o manual inclui uma hipótese que deveria ficar de fora.':'O resumo faz a regra parecer incondicional, embora sua aplicação dependa da ressalva.')+extra}
 }
 const modal=statement.match(/^(.{2,85}?)\s+(pode|poderá)\s+([^.!?]{4,135})\.?$/i)
 if(modal&&target.a===true&&note&&/faculdade|facultativ|discricionár|não (?:é |há )?obrig|a critério/i.test(note)){
   return {q:modal[1]+' tem a obrigação de '+modal[3]+'.',a:false,w:'A norma emprega **“'+modal[2]+'”**. Transformar essa faculdade em obrigação elimina a margem de escolha.\nNota: '+note}
 }
 const timed=statement.match(/^(.{4,110}?)\s+(\d+)\s+(dias?|meses|anos?|horas?)\b(.*)$/i)
 if(timed&&target.a===true&&/prazo|até|máximo|limite/i.test(timed[1])&&!/mínimo|prorrog|exce|salvo/i.test(statement)){
   const [,rule,n,unit,rest]=timed
   if(unit!=='meses'&&Number(n)>1&&Number(n)<9999&&/^(?:\.|\s*(?:úteis|corridos)\.?|)$/i.test(rest)){
     const altered=Number(n)+1
     return {q:'Um colega anotou que '+rule[0].toLowerCase()+rule.slice(1)+' '+altered+' '+unit+rest.replace(/\.$/,'')+'. O prazo anotado está correto.',a:false,w:'O erro é de **um '+unit.replace(/s$/,'')+'**. A regra fixa **'+n+' '+unit+rest.replace(/\.$/,'')+'**. O valor anotado ultrapassa esse prazo.'+(note?'\nNota: '+note:'')}
   }
 }
 const claim=statement.replace(/\.$/,'')
 if(note&&target.a!=null&&norm(note)!==norm(statement)){
   const correction=target.a===false&&fact?.option&&!first.negative?'A correção é **“'+fact.option+'”**. ':''
   const terms=claim.match(/\b(?:sempre|nunca|somente|apenas|automaticamente|obrigatoriamente|exclusivamente)\b/i)
   if(terms&&target.a===false&&/exceç|ressalv|salvo|em regra|depende|poderá/i.test(note))return {q:'Em uma revisão, a expressão “'+terms[0]+'” foi usada nesta regra: “'+claim+'”. A generalização é válida.',a:false,w:'O problema está em **“'+terms[0]+'”**. '+note}
   return {q:prompt&&target.option?prompt+' Uma candidata respondeu “'+target.option+'”. Ela acertou.':'Um candidato resumiu a regra assim: “'+claim+'”. A conclusão é válida.',a:target.a,w:correction+note}
 }
 // A bare answer key cannot establish a justification. Never invent one.
 return {q:prompt&&target.option?prompt+' Um candidato respondeu “'+target.option.replace(/[.;]$/,'')+'”. Ele acertou.':statement,a:target.a,w:'',needsReason:true}
}

export function explained(plan,mode){
 const {info,group}=plan
 const card=info.answer?caseFor(group,info,mode)||fromEvidence(plan,mode):null
 if(!card)return null
 return {...card,src:info.src,label:info.label,commented:true,short:true}
}
