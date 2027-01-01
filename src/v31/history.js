// Only the outgoing Chat Completion array is modified. No saved floor map.
// Reconstruct one-to-one matches from the current archive and recorded chat.
function cdPlanArchiveHistory(plan,data,s,mainline){
  if(!plan || !mainline || s.archiveMode==='vector' || s.summaryLayout!=='history')return mainline
  const source=plan.source, outgoing=plan.chat
  const ids=new Set((data.processedFloors||[]).map(Number))
  const tags=Array.isArray(s.collectTags)?s.collectTags:[s.collectTag||'state']
  if(!tags.length||!ids.size||!source.length)return mainline
  const role=m=>m.is_user?'user':'assistant'
  const key=(r,t)=>r+'\n'+String(t||'').trim()
  const lookup=new Map(), seen=new Map()
  const unique=(map,k,v)=>map.set(k,map.has(k)?null:v)
  for(const m of outgoing){
    if(!m||cdIsInjectedMsg(m)||typeof m.content!=='string')continue
    if(m.role==='user'||m.role==='assistant')unique(lookup,key(m.role,m.content),m)
  }
  const pieces=String(mainline).split(/\n\n+/)
  const slots=new Map()
  pieces.forEach((x,i)=>unique(slots,x.trim(),i))
  let next=null
  const anchors=[]
  for(let i=0;i<source.length;i++){
    const m=source[i]
    if(!m||!m.mes||(m.is_system&&!m.extra?.cd_hidden))continue
    if(!cdIsHCHidden(m))unique(seen,key(role(m),m.mes),i)
  }
  // Only place a hidden run immediately before its next visible, unique
  // surviving chat neighbour. Never infer a position from a truncated offset.
  for(let i=source.length-1;i>=0;i--){
    const m=source[i]
    if(!m||!m.mes||(m.is_system&&!m.extra?.cd_hidden))continue
    const k=key(role(m),m.mes)
    if(!cdIsHCHidden(m))next=seen.get(k)===i?lookup.get(k):null
    anchors[i]=next
  }
  const candidates=new Map()
  for(const id of ids){
    const m=source[id]
    if(!m||!m.mes||(m.is_system&&!m.extra?.cd_hidden))continue
    const text=cdExtractCollectFromMes(m.mes,tags,s.collectBoxes).trim()
    if(!text||!slots.has(text)||slots.get(text)==null)continue
    unique(candidates,text,id)
  }
  const remove=new Set(),rows=[]
  for(const [text,i] of candidates){
    if(i==null)continue
    const m=source[i],anchor=anchors[i]
    const content='【历史摘要】'+(m.name?String(m.name)+'：':'')+text
    if(lookup.has(key(role(m),content))||lookup.has(key(role(m),text))){
      remove.add(slots.get(text));continue
    }
    if(!anchor)continue
    if(!cdIsHCHidden(m)){
      // Restored raw floor already carries these tags at its original role.
      if(anchor===lookup.get(key(role(m),m.mes)))remove.add(slots.get(text))
      continue
    }
    rows.push({i,anchor,message:{role:role(m),content}})
    remove.add(slots.get(text))
  }
  rows.sort((a,b)=>a.i-b.i)
  let previous=-1
  for(const row of rows){
    const pos=outgoing.indexOf(row.anchor)
    if(pos<previous||pos<0)return mainline
    previous=pos
  }
  plan.rows=rows
  return remove.size?pieces.filter((_,i)=>!remove.has(i)).join('\n\n'):mainline
}
