// Topic-based practice uses separate examples so a learner can apply a rule to a new sentence.
// Each optional open question has a C/E equivalent testing the same point.
const lessons=[
 [/frase nominal/i, 'Em “Silêncio na biblioteca!”, há uma frase nominal.',true,
 'O enunciado comunica uma ideia completa **sem verbo**. Uma frase pode ter sentido por si só sem constituir uma oração.'],
 [/período simples|locução verbal/i,'Em “O prazo vai terminar amanhã”, há duas orações porque aparecem dois verbos.',false,
 '“Vai terminar” é uma **locução verbal**. O auxiliar e o verbo principal formam um único núcleo verbal. O período é simples.'],
 [/uma subordinada à outra|substantiva subjetiva/i,'Em “É necessário que todos participem”, a oração “que todos participem” exerce a função de sujeito.',true,
 'Pergunte “O que é necessário?”. A resposta é “que todos participem”. A substituição por “isso” confirma a função de sujeito em “Isso é necessário”.',
 'Qual é a função sintática de “que todos participem” em “É necessário que todos participem”?','**Sujeito.** Trata-se de uma oração subordinada substantiva subjetiva. Substituindo a oração por “isso”, temos “Isso é necessário”.'],
 [/coordenadas entre si|oração coordenada/i,'Em “Espero que você volte”, as duas orações são coordenadas.',false,
 '“Que você volte” completa o sentido de “espero”. Como exerce a função de **objeto direto**, a segunda oração é subordinada substantiva objetiva direta.'],
 [/período misto/i,'Em “Cheguei cedo e percebi que a sala estava vazia”, há coordenação e subordinação.',true,
 '“E” coordena “cheguei cedo” e “percebi”. A oração “que a sala estava vazia” completa o sentido de “percebi”. Essa combinação caracteriza o **período misto**.'],
 [/adjetiva.*explicativ/i,'Em “Os alunos que entregaram a redação receberam comentários”, a oração “que entregaram a redação” é explicativa.',false,
 'A oração delimita **quais alunos** receberam comentários. É uma subordinada adjetiva **restritiva**. A explicativa viria isolada por vírgulas.'],
 [/já que|adverbial causal/i,'Em “Ficamos em casa, já que chovia”, a expressão “já que” introduz a causa da permanência em casa.',true,
 'A chuva explica por que ficamos em casa. É possível substituir “já que” por **porque** sem alterar a relação de causa.'],
 [/para (?:[\p{L}]+r)\b.*(?:adjetiva|adverbial)|adverbial final\b/iu,'Em “A equipe se reuniu para definir as metas”, a oração “para definir as metas” indica finalidade.',true,
 'A oração responde a **“para quê?”** e apresenta o objetivo da reunião. É uma subordinada adverbial final reduzida de infinitivo.'],
 [/adverbial.*condicional|conjunção integrante/i,'Em “Não sei se a prova foi adiada”, a palavra “se” introduz uma condição.',false,
 'O trecho “se a prova foi adiada” equivale a “isso” em “Não sei isso”. Ele funciona como **objeto direto** de “sei”. O “se” é conjunção integrante.'],
 [/adverbial.*temporal/i,'Em “Ao ouvir o sinal, a turma saiu”, a oração “Ao ouvir o sinal” exprime tempo.',true,
 '“Ao ouvir o sinal” equivale a **“quando ouviu o sinal”**. A construção indica quando a turma saiu.'],
 [/dois períodos|[0-9]+ períodos/i,'Em “A aula acabou. Os alunos saíram e a professora fechou a porta”, há dois períodos e três orações.',true,
 'O primeiro período tem uma oração, com o verbo “acabou”. O segundo tem duas, com os verbos “saíram” e “fechou”. **O ponto encerra o período** e a conjunção “e” liga as duas últimas orações.',
 'Quantos períodos e quantas orações há em “A aula acabou. Os alunos saíram e a professora fechou a porta”?','**Dois períodos e três orações.** O primeiro período contém “acabou”. O segundo reúne as orações com “saíram” e “fechou”.'],
 [/períodos? compostos?|segundo deles composto/i,'Um período composto pode terminar com um único ponto final.',true,
 'O que torna o período composto é a presença de **duas ou mais orações**. Em “Li o texto e fiz anotações”, há duas orações em um só período.'],
 [/coordena.*sindética/i,'Em “Abri o caderno, li a questão, anotei a dúvida”, as orações são coordenadas sindéticas.',false,
 'As três orações aparecem **sem conjunção**. Por isso, são coordenadas assindéticas. A coordenação sindética exige uma conjunção, como “e” ou “mas”.'],
 [/sujeito posposto/i,'Em “Chegaram os documentos”, o termo “os documentos” é objeto direto porque vem depois do verbo.',false,
 '“Os documentos” é **sujeito posposto**. A concordância mostra essa relação. No singular, a frase fica “Chegou o documento”.'],
 [/sujeito posposto|partícula apassivadora|voz passiva sintética/i,'Na norma-padrão, a forma “Publicaram-se os editais” apresenta concordância verbal correta.',true,
 'O “se” é **partícula apassivadora**. Na voz passiva analítica, temos “Os editais foram publicados”. O verbo concorda com o sujeito paciente “os editais”.'],
 [/sujeito (?:elíptico|oculto|desinencial)/i,'Em “A diretora chegou cedo. Abriu a escola às sete”, o sujeito de “abriu” é indeterminado.',false,
 'O contexto permite recuperar **“a diretora”**. O sujeito é elíptico, pois está omitido na segunda frase, mas pode ser identificado.'],
 [/sujeito (?:elíptico|oculto|desinencial)|mesmo sujeito/i,'Em “Os fiscais conferiram os dados e assinaram o relatório”, os dois verbos concordam com “os fiscais”.',true,
 'O mesmo sujeito pratica as duas ações. Mesmo sem ser repetido antes de “assinaram”, **“os fiscais”** exige o verbo na terceira pessoa do plural.'],
 [/vacatio legis|vigência.*publicação oficial/i,'Se a lei não dispuser de outro modo, começará a vigorar em todo o Brasil 45 dias após a publicação oficial.',true,
 'O prazo geral é de **45 dias** após a publicação oficial. A própria lei pode estabelecer outro prazo. (Art. 1º da LINDB).',
 'Qual é o prazo geral de *vacatio legis* no Brasil, se a lei não fixar outro prazo?','**45 dias** após a publicação oficial. (Art. 1º da LINDB).'],
 [/revoga.*lei anterior|revogação tácita/i,'Toda lei nova sobre o mesmo assunto revoga automaticamente a anterior.',false,
 'A lei nova pode coexistir com a anterior. A revogação ocorre por **declaração expressa**, incompatibilidade ou disciplina integral da matéria. (Art. 2º, §§ 1º e 2º, da LINDB).'],
 [/repristinação|lei revogadora/i,'Ao perder a vigência a lei revogadora, a lei revogada volta automaticamente a vigorar.',false,
 'A restauração da lei anterior depende de **disposição em contrário** à regra geral de não repristinação. (Art. 2º, § 3º, da LINDB).']
]
const marker=/^Questão(?: \d+)? • Gabarito:/
const tidy=s=>s.replace(/\s+/g,' ').trim()
function standard(group,mixed){
 const right=group.filter(c=>c.a===true)
 const correct=right.length===1?right[0]:null
 const prompt=group[0].src?.split(/^[ \t]*\(?[a-e][.)]\s+/im)[0].replace(/^\s*\d+[.)]\s*/,'').trim()
 const question=prompt?.split('\n').at(-1)
 if(mixed&&correct&&group.length>1&&question?.endsWith('?')&&prompt.length<280&&!/qual .*alternativa|texto (acima|anterior)|assinale/i.test(prompt)){
   const response=correct.q.slice(tidy(prompt).length).trim()
   if(correct.q.startsWith(tidy(prompt))&&response)return [{...correct,open:true,q:tidy(prompt),w:response+(marker.test(correct.w)?'':' **Fundamentação:** '+correct.w)}]
 }
 return group.map(c=>{
   let q=c.q.replace(/^(?:assinale|marque|selecione) (?:a )?(?:opção|alternativa) (?:correta|incorreta|errada)\s*[.:]?\s*/i,'').trim()||c.q
   q=q.replace(/\s*\(C\/E\)\s*$/i,'')
   let w=c.w
   if(marker.test(w)){
     if(c.a===false&&correct)w='A formulação correta é “'+correct.q+'”'
     else w=''
   }
   return {...c,q,w,needsReason:marker.test(c.w)&&!w}
 })
}

export function study(cards,mode='mixed'){
 if(mode==='source')return cards
 const groups=new Map(),used=new Set(),out=[]
 for(const c of cards){
   const key=c.src||c
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(c)
 }
 for(const group of groups.values()){
   const text=group.map(c=>c.q).join(' ')
   const matches=lessons.filter(([pattern])=>pattern.test(text))
   if(!matches.length){out.push(...standard(group,mode==='mixed'));continue}
   for(const lesson of matches){
     if(used.has(lesson))continue
     used.add(lesson)
     const [,q,a,w,question,answer]=lesson
     const open=mode==='mixed'&&!!question
     const {src,label}=group[0]
     out.push({src,label:label?.split(' • ')[0],q:open?question:q,a:open?null:a,w:open?answer:w,open,lesson:true})
   }
 }
 return out
}
