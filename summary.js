import {parse} from './core.js?v=7'
import {explained} from './explained.js?v=7'

function cleanFront(q){
 return q.trim()
  .replace(/^(?:com (?:base|fundamento) n[oa] texto|considerando o texto)[^.!?]*?julgue (?:o item|a afirmação) (?:abaixo|a seguir|seguinte)[.:]\s*/i,'')
  .replace(/^(?:assinale|marque|selecione) (?:a )?(?:opção|alternativa) (?:correta|incorreta|errada)\s*[.:]\s*/i,'')
  .replace(/^(?:é correto afirmar que|julgue o item a seguir)[.:]?\s+/i,'')
  .replace(/\s*\(C\/E\)$/i,'').trim()||q
}

export function essentials(plan,mode){
 if(mode==='source')return plan.group
 const result=explained(plan,mode)
 if(result)return [result]
 return plan.group.map(c=>({...c,q:cleanFront(c.q),commented:true}))
}

export function summarizeSaved(cards,solutions=[],mode='mixed'){
 const out=[],done=new Set()
 for(const c of cards){
   const solution=c.src&&solutions.find(s=>s.src===c.src&&(!c.originBoard||s.board===c.originBoard))
   if(solution?.answer){
     if(done.has(solution))continue
     const group=parse(solution.src+'\nGabarito: '+solution.answer)
     if(solution.explained&&group.every(x=>!x.w||x.w.includes('• Gabarito:')))for(const item of group)item.w=solution.reason
     if(group.length){
       done.add(solution)
       const wrong=group.find(x=>x.a===false)
       for(const item of essentials({group,info:solution,wrong},mode)){
         out.push({...item,src:solution.src,short:true,originBoard:solution.board})
       }
       continue
     }
   }
   out.push({...c,short:true})
 }
 return out
}
