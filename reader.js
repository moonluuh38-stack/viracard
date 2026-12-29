// Printed booklets can place labels in a separate PDF layer. Rejoin by baseline.
export function lines(items) {
  const rows = []
  for (const t of items.filter(t => t.str?.trim()).sort((a,b) => b.transform[5]-a.transform[5])) {
    const y = t.transform[5]
    if (!rows.length || rows.at(-1).y-y > 2.5) rows.push({y,parts:[]})
    rows.at(-1).parts.push(t)
  }
  return rows.map(({parts}) => parts.sort((a,b)=>a.transform[4]-b.transform[4])
    .map(t=>t.str.trim()).join(' ').replace(/\s+/g,' ')).join('\n')
}
export async function extract(bytes, progress) {
  const pdf = await import('./pdf.min.js')
  pdf.GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.js',import.meta.url).href
  const task = pdf.getDocument({data:bytes,isEvalSupported:false})
  try {
    const doc = await task.promise
    const pages = []
    for(let p=1;p<=doc.numPages;p++) {
      progress?.(p,doc.numPages)
      const page=await doc.getPage(p)
      pages.push(lines((await page.getTextContent()).items))
      page.cleanup()
    }
    return pages.join('\n')
  } finally {await task.destroy()}
}
