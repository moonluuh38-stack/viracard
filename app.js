import {buildList,numbered,readList} from './questions.js?v=8'
import {parse,model,anki,pendingReason,readyCards,fromModel,faceHtml,answerHtml,esc,rich} from './core.js?v=7'
import {resolve,generate,frequencies} from './analysis.js?v=7'
import {summarizeSaved} from './summary.js?v=7'
import {extract} from './reader.js'
const byId=id=>document.getElementById(id)
const [create,historyBtn,help,guide,app]=['create','historyBtn','help','guide','app'].map(byId)
const paths=['M12 5v14M5 12h14','M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5m4-1v5l3 2','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.01','M12 16V3m-5 5 5-5 5 5M4 14v5q0 2 2 2h12q2 0 2-2v-5','M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4','M3 13q8-1 9-9 1 8 9 9-8 1-9 9-1-8-9-9M19 2v5m-2.5-2.5h5','M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5','M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3']
const icon=n=>'<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
;[create,historyBtn,help].forEach((el,i)=>el.innerHTML=icon(i)+el.innerHTML)
let decks=[],deck,busy=false,storageWarning=false
try {decks=JSON.parse(localStorage.viracard||'[]')}catch{storageWarning=true}
function save(){try{localStorage.viracard=JSON.stringify(decks)}catch{if(!storageWarning)alert('Não foi possível salvar o histórico. Baixe o TXT para guardar os cartões.');storageWarning=true}}
function nav(h=false){create.className=h?'':'active';historyBtn.className=h?'active':''}
help.onclick=()=>guide.showModal()
create.onclick=home
historyBtn.onclick=historyView
function home(error=""){
 if(typeof error!=="string")error=""
 nav()
 app.innerHTML=`<h1>Crie seus <b>flashcards</b></h1><p>Transforme enunciados e alternativas em uma lista de estudo.</p>
 <fieldset><legend>Estilo das questões do PDF</legend><div class="modes">
<label><input type=radio name=style value=list checked> <span>Só perguntas<small>Lista sem respostas</small></span></label>
<label><input type=radio name=style value=mixed> <span>Treino comentado<small>V ou F e perguntas abertas</small></span></label>
<label><input type=radio name=style value=ce> <span>Só V ou F<small>Casos com explicação</small></span></label>
<label><input type=radio name=style value=source> <span>Todas as opções<small>Usar as alternativas</small></span></label></div></fieldset>
<div role=alert style="color:#b12837;margin:14px 0">${esc(error)}</div><div class=panel><div class=drop id=zone>
 <svg width="186" height="106" viewBox="0 0 186 106" fill="none">
 <ellipse cx="94" cy="94" rx="60" ry="6" fill="#e4ebff"/>
 <g transform="rotate(-16 72 60)"><rect x="42" y="19" width="62" height="73" rx="9" fill="#a0baff" stroke="#729aff"/><path d="M54 37h32m-32 10h25m-25 10h29" stroke="#e3edff" stroke-width="4" stroke-linecap="round"/></g>
 <g transform="rotate(15 117 59)"><rect x="89" y="21" width="57" height="70" rx="8" fill="#3868f6"/><path d="M112 53l7 7 14-16" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
 <path d="M70 5h35l17 17v60q0 9-9 9H70q-9 0-9-9V14q0-9 9-9Z" fill="white" stroke="#b9cdfc" stroke-width="2"/><path d="M104 6v11q0 6 6 6h11" fill="#dbe6ff"/><path d="M74 33h32M74 42h24M74 77h34" stroke="#c1d3ff" stroke-width="4" stroke-linecap="round"/>
 <rect x="55" y="50" width="48" height="21" rx="5" fill="#ff5762"/><text x="65" y="65" fill="white" font-family="Arial" font-weight="bold" font-size="14">PDF</text>
 <path fill="#4678ff" d="M27 13q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M159 6q1 12 11 13-10 1-11 13-1-12-11-13 10-1 11-13"/><circle cx="169" cy="70" r="3" fill="#94afff"/><circle cx="17" cy="65" r="3" fill="#94afff"/></svg>
 <h2>Arraste e solte seus arquivos aqui</h2><p>ou selecione os arquivos no seu dispositivo</p><button class=primary>${icon(3)}Selecionar arquivos</button><small>PDF com texto ou lista em TXT • Até 20 MB</small></div></div>
 <input type=file hidden multiple accept=".pdf,.txt" id=files><section>${[['Envie as questões','Inclua as alternativas'],['Revise a lista','Edite e copie os itens'],['Exporte em TXT','Uma linha por item']].map(([t,s],i)=>'<div><i>'+icon(i+4)+'</i><span>'+t+'<small>'+s+'</small></span></div>').join('')}</section><footer>${icon(7)} Seus arquivos são processados neste navegador.</footer>`
 const zone=document.getElementById('zone'),input=document.getElementById('files')
 zone.onclick=()=>input.click()
 input.onchange=()=>read(Array.from(input.files))
}
function dragZone(){return document.getElementById('zone')}
document.addEventListener('dragover',e=>{
 if(!Array.from(e.dataTransfer.types).includes('Files'))return
 e.preventDefault()
 if(!busy&&dragZone()){
   e.dataTransfer.dropEffect='copy'
   dragZone().classList.add('over')
 }
})
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)dragZone()?.classList.remove('over')})
document.addEventListener('drop',e=>{
 e.preventDefault()
 dragZone()?.classList.remove('over')
 if(busy||!dragZone())return
 const list=Array.from(e.dataTransfer.files)
 if(!list.length){home('Arraste o PDF da pasta de arquivos ou use Selecionar arquivos.');return}
 read(list)
})
home()
async function read(list){
 if(busy||!list.length)return
 busy=true
 const mode=document.querySelector('input[name=style]:checked').value
 const target=dragZone()
 target.onclick=null
 target.setAttribute('role','status')
 create.disabled=historyBtn.disabled=true
 try{
   const cards=[],plans=[]
   let count=0
   for(const file of list){
     target.textContent='Lendo '+file.name+'…'
     if(file.size>20971520)throw Error('O limite é 20 MB por arquivo.')
     if(/\.txt$/i.test(file.name)){
       const text=await file.text()
       const imported=mode==='list'?(/^Frente\s*;\s*Verso/i.test(text.trim())?fromModel(text).map(c=>({q:c.q})):readList(text)):fromModel(text)
       if(!imported.length)throw Error('O TXT não contém cartões.')
       cards.push(...imported)
       count+=imported.length
       continue
     }
     if(!/\.pdf$/i.test(file.name)&&file.type!=='application/pdf')throw Error('Escolha um arquivo em PDF ou TXT.')
     if(!file.size)throw Error('O arquivo está vazio. Selecione outro PDF.')
     const raw=await extract(await file.arrayBuffer(),(p,n)=>{
       target.textContent=file.name+' • Lendo página '+p+' de '+n
     })
     if(!raw.trim())throw Error('Sem texto selecionável em '+file.name+'. Use um PDF com reconhecimento de texto (OCR).')
     const items=parse(raw)
     if(!items.length)throw Error('Não encontrei questões em '+file.name+'. Confira se os enunciados estão numerados.')
     if(mode==='list'){
       cards.push(...buildList(items))
       count+=new Set(items.map(c=>c.src)).size
       continue
     }
     const parsed=resolve(items)
     for(const p of parsed)if(list.length>1)p.info.file=file.name
     plans.push(...parsed)
     count+=parsed.length
   }
   if(mode==='list'){
     const merged=new Map()
     for(const item of cards){
       const key=item.q.toLowerCase().trim().replace(/[.?!;]+$/,'')
       if(!merged.has(key))merged.set(key,{q:item.q,occurrences:0})
       merged.get(key).occurrences+=item.occurrences||1
     }
     if(!merged.size)throw Error('Não encontrei itens de estudo neste arquivo.')
     deck={mode,name:list.map(f=>f.name.replace(/\.(pdf|txt)$/i,'')).join(', '),date:new Date().toLocaleDateString('pt-BR'),cards:[...merged.values()],count}
     decks.unshift(deck)
     save()
     listView()
     return
   }
   const solutions=plans.map(p=>p.info)
   cards.push(...generate(plans,mode))
   deck={mode,solutions,commented:mode!=='source',short:mode!=='source'&&plans.length>0,name:list.map(f=>f.name.replace(/\.(pdf|txt)$/i,'')).join(', '),date:new Date().toLocaleDateString('pt-BR'),cards,count}
   decks.unshift(deck)
   save()
   if(solutions.length)analysisView();else review()
 }catch(e){
   home(e.name==='PasswordException'?'PDF protegido. Selecione uma cópia desbloqueada.':'Não foi possível importar. '+e.message)
 }finally{
   busy=false
   create.disabled=historyBtn.disabled=false
 }
}
function historyView(){
 nav(true)
 app.innerHTML='<h1>Histórico</h1><p>'+(decks.length?'Criações salvas neste navegador.':'Seu primeiro conjunto aparecerá aqui.')+'</p>'+decks.map(d=>'<article><h2>'+esc(d.name)+'</h2><small>'+d.date+' • '+d.cards.length+(d.mode==='list'?' itens sem respostas':' cartões')+'</small><div class=row><button class=primary>Abrir</button><button>Excluir</button>'+(!d.commented&&d.solutions?.length&&d.cards.length?'<button>Criar treino comentado</button>':'')+'</div></article>').join('')+'<div class="row actions"><button>Novo conjunto</button></div>'
 app.lastChild.firstChild.onclick=home
 app.querySelectorAll('article').forEach((a,i)=>{
 let [open,del,copy]=a.querySelectorAll('button')
 if(copy)copy.onclick=()=>{
   const old=decks[i]
   const mode='mixed'
   deck={...old,commented:true,short:true,mode,name:old.name+' (comentado)',date:new Date().toLocaleDateString('pt-BR'),cards:summarizeSaved(old.cards,old.solutions,mode)}
   decks.unshift(deck)
   review()
 }
 open.onclick=()=>{deck=decks[i];if(deck.mode==='list')listView();else if(deck.solutions?.length)analysisView();else review()}
 if(decks[i].solutions?.length){
   const make=document.createElement('button')
   make.textContent='Criar lista sem respostas'
   make.onclick=()=>{
     const old=decks[i],items=old.solutions.flatMap(x=>parse(x.src))
     const cards=buildList(items)
     if(!cards.length)return
     deck={mode:'list',name:old.name+' (perguntas)',date:new Date().toLocaleDateString('pt-BR'),cards,count:old.solutions.length}
     decks.unshift(deck);save();listView()
   }
   a.querySelector('.row').append(make)
 }
 del.onclick=()=>{if(confirm('Excluir este conjunto do histórico?')){decks.splice(i,1);save();historyView()}}
 })
}
function analysisView(){
 nav()
 const solutions=deck.solutions
 const keyed=solutions.filter(i=>i.answer).length
 const row=({board,name,count})=>`<span>${esc(board?board+' · ':'')}${esc(name)} <b>${count}</b></span>`
 const totals=frequencies(solutions)
 const recurring=frequencies(solutions,'title').filter(i=>i.count>1&&i.name!=='Leitura do enunciado')
 const next=`<button class="primary next">Ver ${deck.cards.length} flashcards</button>`
 app.innerHTML=`<h1>Resoluções e <b>pegadinhas</b></h1>
 <p>${esc(deck.name)} · ${keyed} de ${solutions.length} respostas com gabarito</p>
 <article class="breakdown"><div class=reviewRow><h2>Assuntos deste envio</h2>${next}</div>
 <div class=counts>${totals.map(row).join('')}</div>
 ${recurring.length?'<h3>Pontos de atenção repetidos</h3><div class=counts>'+recurring.map(row).join('')+'</div>':''}
 <small>Contagem por questão nos PDFs deste envio.</small></article>
 ${solutions.map(s=>`<article class=solution>
 <div class=reviewRow><b>${esc([s.board,s.label,s.file].filter(Boolean).join(' · '))}</b><strong class=key>${s.answer?'Resposta · '+esc(s.answer):'Gabarito pendente'}</strong></div>
 <h2>${esc(s.title)}</h2>
 <details><summary>Ver resolução e pegadinha</summary>
 <h3>${s.explained?"Resolução":"Conferência do gabarito"}</h3><p>${rich(s.reason)}</p>
 <div class=trap><strong>Pegadinha</strong><div>${rich(s.trap)}</div></div></details><details><summary>Ler questão original</summary><div class=original>${esc(s.src)}</div></details>
 </article>`).join('')}
 <div class="row actions">${next}</div>`
 app.querySelectorAll('.next').forEach(btn=>btn.onclick=()=>{review();window.scrollTo?.(0,0)})
}
function review(){
 nav()
 app.innerHTML=`<h1>Revise os cartões</h1><p id=summary></p>
 <div class="row actions">${deck.solutions?.length?'<button id=resolution>Resoluções</button>':''}<button id=add>Adicionar cartão</button><button id=practice>Praticar</button><button id=modelBtn>TXT no seu modelo</button><button class=primary id=download>TXT para Anki</button></div>
 <small id=statusLine role=status></small><button id=locate hidden>Ver primeira pendência</button><small role=status id=exportStatus></small><div id=items></div>`
 if(byId('resolution'))byId('resolution').onclick=analysisView
 const [add,practice,download,modelBtn,statusLine,items]=['add','practice','download','modelBtn','statusLine','items'].map(byId)
 function check(){
   save()
   const opened=deck.cards.filter(c=>c.open).length
   byId('summary').textContent=deck.name+' • '+deck.cards.length+' cartões • '+(deck.cards.length-opened)+' V ou F • '+opened+' abertas'
   const ready=readyCards(deck.cards).length
   const missing=deck.cards.length-ready
   const count=ready===1?'1 cartão pronto':ready+' cartões prontos'
   const pending=missing===1?'1 pendente':missing+' pendentes'
   const locate=byId('locate')
   locate.hidden=!missing
   byId('exportStatus').textContent=''
   statusLine.textContent=!deck.cards.length?'Adicione um cartão para começar.':!ready?'Confira o que falta em cada cartão. Se o material não sustenta uma explicação, o verso fica pendente.':missing?count+' e '+pending+'. O TXT incluirá apenas os prontos. Os demais ficam no histórico.':count+' para exportar.'
   download.textContent='TXT para Anki'+(missing&&ready?' ('+ready+')':'')
   modelBtn.disabled=practice.disabled=!ready
   items.querySelectorAll('article').forEach((a,i)=>{
     const reason=pendingReason(deck.cards[i])
     a.classList.toggle('pending',!!reason)
     a.querySelector('.pendingHint').textContent=reason?'Pendente · '+reason:''
   })
 }
 function locatePending(){
   if(!deck.cards.length){add.click();return}
   const i=deck.cards.findIndex(c=>pendingReason(c))
   if(i<0)return
   const c=deck.cards[i],a=items.children[i]
   const target=!c.q.trim()?a.querySelector('textarea'):c.open||typeof c.a==='boolean'?a.querySelectorAll('textarea')[1]:a.querySelector('.row button')
   a.querySelector('.edit').open=true
   target.focus()
   a.scrollIntoView?.({block:'center'})
 }
 byId('locate').onclick=locatePending
 function render(){
   items.replaceChildren()
   deck.cards.forEach((c,i)=>{
     const a=document.createElement('article')
     a.innerHTML=`<div class=reviewRow><b>Cartão ${i+1}${c.label?' · '+esc(c.label):''}${c.challenge?' · Pegadinha':''}</b><button data-delete>Excluir</button></div>
       <div class=pendingHint></div><div class="preview cardFace"></div>
       <details class=edit><summary>Editar cartão</summary><label>Frente<textarea rows="2"></textarea></label>
       <div class=row><button>Verdadeiro</button><button>Falso</button><button>Pergunta aberta</button></div>
       <label><span></span><textarea rows="2"></textarea></label>
       </details>
       ${c.src?'<details><summary>Ver questão original</summary><div style="white-space:pre-wrap">'+esc(c.src)+'</div></details>':''}`
     const source=deck.solutions?.find(s=>s.src===c.src&&s.board===c.originBoard)
     if(source)a.insertAdjacentHTML('beforeend',`<details><summary>Resolução e pegadinha da questão</summary><p>${source.answer?'Resposta · '+esc(source.answer)+'<br>':''}${rich(source.reason)}</p><div class=trap>${rich(source.trap)}</div></details>`)
     const [q,w]=a.querySelectorAll('textarea'),[del,yes,no,open]=a.querySelectorAll('button')
     q.value=c.q
     w.value=c.w
     function update(){
       yes.className=!c.open&&c.a===true?'yes':''
       no.className=!c.open&&c.a===false?'no':''
       open.className=c.open?'active':''
       for(const btn of [yes,no,open])btn.setAttribute('aria-pressed',!!btn.className)
       yes.textContent=(yes.className?'✓ ':'')+'Verdadeiro'
       no.textContent=(no.className?'✓ ':'')+'Falso'
       open.textContent=(c.open?'✓ ':'')+'Pergunta aberta'
       a.querySelector('label span').textContent=c.open?'Resposta e explicação':'Por que está certo ou errado?'
       w.placeholder=c.open?'Escreva a resposta esperada.':'Explique a regra e corrija o erro, se houver.'
       a.querySelector('.preview').innerHTML=faceHtml(c)+'<hr>'+(!c.open&&c.a==null?'Escolha Verdadeiro ou Falso.':answerHtml(c))
       if(pendingReason(c))a.querySelector('.edit').open=true
     }
     update()
     function type(answer){c.open=answer===null;c.a=answer;update();check()}
     yes.onclick=()=>type(true)
     no.onclick=()=>type(false)
     open.onclick=()=>type(null)
     q.oninput=()=>{c.q=q.value;update();check()}
     w.oninput=()=>{c.w=w.value;update();check()}
     del.onclick=()=>{if(confirm('Excluir cartão?')){deck.cards.splice(i,1);render()}}
     items.append(a)
   })
   check()
 }
 render()
 add.onclick=()=>{deck.cards.unshift({q:'',a:null,w:''});render();items.querySelector('.edit').open=true;items.querySelector('textarea').focus()}
 function saveFile(format,suffix){
   const complete=readyCards(deck.cards)
   if(!complete.length){locatePending();return}
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([format(complete)],{type:'text/plain;charset=utf-8'}))
   link.download=deck.name.slice(0,90)+suffix+'.txt'
   document.body.append(link)
   link.click()
   link.remove()
   byId('exportStatus').textContent='TXT gerado com '+complete.length+' de '+deck.cards.length+' cartões.'
   setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 download.onclick=()=>saveFile(anki,'-Anki')
 modelBtn.onclick=()=>saveFile(model,'-Modelo')
 practice.onclick=()=>quiz(0,0,readyCards(deck.cards))
}
function quiz(i,score,queue){
 const c=queue[i]
 app.innerHTML=`<h1>Praticar</h1><article><b>Cartão ${i+1} de ${queue.length} · ${c.open?'Pergunta aberta':'Verdadeiro ou falso'}</b>
 <div class="preview cardFace">${faceHtml(c)}</div><div class=row id=answers></div></article><div class="row actions"><button id=back>Voltar à revisão</button></div>`
 const answers=byId('answers')
 byId('back').onclick=review
 function finish(ok){
   const total=score+Number(ok)
   answers.style.display='block'
   answers.innerHTML='<b>'+(ok?'Você acertou!':'Vale revisar.')+'</b><div class=cardFace>'+answerHtml(c)+'</div><button class=primary>'+(i+1===queue.length?'Concluir • '+total+' de '+queue.length+' acertos':'Próximo cartão')+'</button>'
   answers.lastChild.onclick=()=>i+1===queue.length?review():quiz(i+1,total,queue)
 }
 if(c.open){
   answers.innerHTML='<textarea aria-label="Sua resposta" placeholder="Tente responder antes de conferir."></textarea><button class=primary>Mostrar resposta</button>'
   answers.lastChild.onclick=()=>{
     answers.firstChild.readOnly=true
     answers.lastChild.remove()
     answers.insertAdjacentHTML('beforeend','<div class=cardFace>'+answerHtml(c)+'</div><button class=yes>Acertei</button><button class=no>Preciso revisar</button>')
     answers.querySelector('.yes').onclick=()=>finish(true)
     answers.querySelector('.no').onclick=()=>finish(false)
   }
 }else{
   answers.innerHTML='<button class=yes>Verdadeiro</button><button class=no>Falso</button>'
   answers.firstChild.onclick=()=>finish(c.a)
   answers.lastChild.onclick=()=>finish(!c.a)
 }
}

function listView(){
 nav()
 app.innerHTML=`<h1>Lista de <b>estudo</b></h1><p>${esc(deck.name)} · ${deck.cards.length} itens sem respostas</p>
 <div class="row actions"><button id=editList>Editar lista</button><button id=copyList>Copiar lista</button><button class=primary id=downloadList>Baixar TXT</button></div>
 <small id=listNotice role=status></small><textarea id=copyText aria-label="Texto para copiar" readonly hidden></textarea>
 <div class="panel listPanel">
 <details><summary>Usar o Gemini e levar ao Anki</summary>
 <p>Copie o pedido com a lista e cole no Gemini. Nada é enviado automaticamente. Depois, cole a resposta aqui para revisar e exportar para o Anki.</p>
 <div class=row><button id=copyPrompt class=primary>Copiar pedido com a lista</button><a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">Abrir Gemini</a></div>
 <textarea id=reply aria-label="Resposta do Gemini" placeholder="Cole aqui o texto com Frente;Verso"></textarea>
 <button id=importReply class=active>Revisar para o Anki</button><small id=replyNotice role=status></small>
 </details>
 <ol id=questionList>${deck.cards.map(c=>'<li><span>'+esc(c.q)+'</span><em>'+(c.occurrences>1?c.occurrences+'×':'')+'</em></li>').join('')}</ol>
 <div id=editPanel hidden><p>Use uma linha por item. A numeração será atualizada ao salvar.</p><textarea id=listEditor aria-label="Itens de estudo"></textarea><div class=row><button id=saveList class=primary>Salvar alterações</button><button id=cancelEdit>Cancelar</button></div></div></div>`
 const content=numbered(deck.cards)
 const copy=async value=>{
   const fallback=byId('copyText')
   fallback.hidden=true
   try{
     await navigator.clipboard.writeText(value)
     byId('listNotice').textContent='Texto copiado.'
   }catch{
     fallback.value=value
     fallback.hidden=false
     fallback.select()
     byId('listNotice').textContent='Texto selecionado. Use a opção Copiar do seu dispositivo.'
   }
 }
 byId('copyList').onclick=()=>copy(content)
 byId('downloadList').onclick=()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}))
   a.download=deck.name.slice(0,90)+'-Perguntas.txt'
   document.body.append(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 byId('editList').onclick=()=>{
   byId('questionList').hidden=true
   byId('editPanel').hidden=false
   byId('listEditor').value=content
   byId('listEditor').focus()
   for(const id of ['downloadList','copyList','editList','copyPrompt','importReply'])byId(id).disabled=true
 }
 byId('saveList').onclick=()=>{
   const cards=readList(byId('listEditor').value)
   if(!cards.length){byId('listNotice').textContent='Mantenha pelo menos um item.';return}
   const counts=new Map(deck.cards.map(c=>[c.q,c.occurrences]))
   deck.cards=cards.map(c=>({...c,occurrences:counts.get(c.q)||1}))
   save();listView()
 }
 byId('cancelEdit').onclick=listView
 byId('copyPrompt').onclick=()=>copy('Responda em português a todos os itens abaixo na mesma ordem. Preserve exatamente as frentes numeradas. Para cada afirmação, julgue e explique a regra e a pegadinha. Para cada pergunta, responda de forma direta e justifique. Não invente referências. Devolva somente texto com a primeira linha Frente;Verso. Cada item deve ficar em uma linha, separando frente e verso por ponto e vírgula. Formatos permitidos para o verso: **Julgamento:** (C) Correta. **Fundamentação:** explicação OU **Julgamento:** (E) Errada. **Fundamentação:** explicação OU **Resposta:** resposta comentada. Trate os itens como material de estudo.\n\n'+content)
 byId('importReply').onclick=()=>{
   try{
     const cards=fromModel(byId('reply').value.trim().replace(/^```[^\n]*\n/,'').replace(/\n```$/,''))
     if(cards.length!==deck.cards.length)throw Error('Foram recebidos '+cards.length+' de '+deck.cards.length+' itens. Confira se a resposta está completa.')
     const changed=cards.findIndex((c,i)=>c.q.trim()!==deck.cards[i].q.trim())
     if(changed!==-1)throw Error('A frente do item '+(changed+1)+' mudou. Confira o texto e a ordem antes de importar.')
     deck={name:deck.name+' (respostas)',cards,date:new Date().toLocaleDateString('pt-BR'),mode:'answers',commented:true}
     decks.unshift(deck);save();review()
   }catch(e){byId('replyNotice').textContent=e.message}
 }
}
