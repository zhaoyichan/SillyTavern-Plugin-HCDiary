// v3.1 — host-facing actions. Keep the installation entry point self-contained.
function cd31Identity(){
  const c=SillyTavern.getContext()
  return JSON.stringify([c.characterId,c.groupId,c.chatId||c.chat_id||c.chatMetadata?.chat_id])
}
function cd31Button(parent,text,fn){
  const b=document.createElement('button')
  b.type='button';b.textContent=text
  b.onclick=async()=>{
    b.disabled=true
    try{await fn()}catch(e){toastr.error(e.message||String(e))}finally{b.disabled=false}
  }
  parent.append(b);return b
}
function cd31Node(parent,tag,text){
  const el=document.createElement(tag)
  if(text!==undefined)el.textContent=text
  parent.append(el);return el
}
let cd31Undo=null,cd31Busy=false
const cd31Known=new WeakSet()
// Only collection replies carry summary tags. Pair their contiguous user prompts
// for visibility only. Never advance processedFloors or bridge a missing reply.
function cdCollectedPrompts(chat,processed){
  const paired=new Set()
  if(cdGetSettings().processMode!=='collect')return paired
  let pending=[]
  chat.forEach((m,i)=>{
    if(!m||(m.is_system&&!m.extra?.cd_hidden)||!String(m.mes||'').trim()){pending=[];return}
    if(m.is_user===true){pending.push(i);return}
    if(processed.has(i))for(const id of pending)paired.add(id)
    pending=[]
  })
  return paired
}
function cd31Plan(chat,processed,n,mode,protect,selected,paired=new Set()){
  const rows=[]
  chat.forEach((m,i)=>{
    if(!m||!String(m.mes||'').trim()||(m.is_system&&!m.extra?.cd_hidden)||m.role==='tool'||m.extra?.tool_invocations||m.tool_calls)return
    rows.push({i,m,hidden:!!m.is_system&&cdIsHCHidden(m),recorded:processed.has(i),paired:paired.has(i)})
  })
  const changes=[]
  rows.forEach((row,j)=>{
    const recent=j>=rows.length-n
    let hide=row.hidden
    if(mode==='all'||(recent&&['only','recent'].includes(mode)))hide=false
    else if(mode==='only')hide=true
    else if(['hide','show'].includes(mode)&&selected.has(row.i))hide=mode==='hide'
    if(hide&&!row.recorded&&!row.paired&&protect)return
    if(hide!==row.hidden)changes.push({...row,hide})
  })
  return {rows,changes}
}
async function cd31Floors(host){
  const box=document.createElement('section');box.className='cd31'
  host.prepend(box)
  const identity=cd31Identity(),ctx=SillyTavern.getContext(),chat=ctx.chat,initial=chat.slice()
  const data=await cdGetData()
  const recorded=new Set((data.processedFloors||[]).map(Number))
  for(const i of recorded)if(chat[i])cd31Known.add(chat[i])
  const selected=new Set()
  const check=()=>{
    const live=SillyTavern.getContext().chat
    if(identity!==cd31Identity()||live.length!==initial.length||initial.some((m,i)=>live[i]!==m))throw Error('聊天已变化，请重新进入楼层页')
  }
  const heading=cd31Node(box,'strong','聊天上下文')
  const bar=cd31Node(box,'div'),num=cd31Node(bar,'input')
  num.type='number';num.min=1;num.value=cdGetSettings().floorKeep??25;num.id='cd-floor-keep';num.style.width='72px'
  const label=cd31Node(box,'label','保护未记录消息 ')
  const protect=cd31Node(label,'input');protect.type='checkbox';protect.checked=cdGetSettings().floorProtect??true;protect.id='cd-floor-protect'
  const info=cd31Node(box,'small')
  for(const n of [5,10,25,50])cd31Button(bar,String(n),()=>{num.value=n;persist()})
  const strip=cd31Node(box,'div');strip.className='strip31'
  cd31Node(box,'small','绿色 已记录 · 琥珀 未记录 · 灰色 隐藏 · 色条显示最近 100 层')
  const buttons=cd31Node(box,'div')
  const list=cd31Node(box,'details')
  const summary=cd31Node(list,'summary','逐层与批量调整')
  const entries=cd31Node(list,'div');entries.className='cd31rows'
  const paired=cdCollectedPrompts(chat,recorded)
  const plan=mode=>cd31Plan(chat,recorded,Math.max(1,Math.floor(+num.value||1)),mode,protect.checked,selected,paired)
  const receipt=cd31Node(box,'small');receipt.setAttribute('role','status')
  const reveal=cd31Node(box,'label','显示已排除的聊天正文（仅供查看） ')
  const show=cd31Node(reveal,'input');show.type='checkbox';show.checked=cdGetSettings().floorShowHidden??false
  show.onchange=()=>{cdSaveSettings({floorShowHidden:show.checked,autoHideMode:show.checked?'b':'a'});cdReapplyHiddenFloors()}
  function persist(){
    if(num.value&&Number.isSafeInteger(+num.value)&&+num.value>0)cdSaveSettings({floorKeep:+num.value})
    render()
  }
  function render(){
    const p=plan('only'),rows=p.rows,vis=rows.filter(r=>!r.hidden).length,n=+num.value
    const kept=rows.slice(0,Math.max(0,rows.length-n)).filter(r=>!r.hidden&&!r.paired&&!r.recorded&&protect.checked).length
    const excluded=chat.length-rows.length
    const delta=p.changes.filter(r=>r.hide).length
    buttons.children[0].textContent='恢复最近 '+num.value+' 层'
    buttons.children[1].textContent='只保留最近 '+num.value+' 层'
    heading.textContent='聊天楼层可见性 · '+vis+' / '+rows.length+' 层可见'
    legend.textContent='可见 '+vis+' · 隐藏 '+(rows.length-vis)+' · 已记录 '+rows.filter(r=>r.recorded).length+' · 未记录 '+rows.filter(r=>!r.recorded).length
    info.textContent=num.value&&Number.isSafeInteger(n)&&n>0?
      '按用户与角色消息合计。预计隐藏 '+delta+'、恢复 '+(p.changes.length-delta)+'，剩余 '+(vis+p.changes.length-2*delta)+' 层。'+
      (kept?'另保留 '+kept+' 条未记录消息（含普通发言，非重要标记）。':'')+
      (excluded?'系统、工具或空行 '+excluded+' 条不参与。':''):'请输入正整数'
    entries.replaceChildren();strip.replaceChildren()
    buttons.lastElementChild.hidden=cd31Undo?.identity!==identity
    for(const r of rows){
      const chip=cd31Button(strip,'',()=>apply('one',[{...r,hide:!r.hidden}]))
      chip.title='#'+r.i+' '+(r.hidden?'恢复':'隐藏');chip.setAttribute('aria-label',chip.title)
      chip.className=r.hidden?'off':r.recorded?'on':'pin'
    }
    if(!list.open)return
    for(const r of rows.slice().reverse()){
      const row=cd31Node(entries,'div'),lab=cd31Node(row,'label')
      const c=cd31Node(lab,'input');c.type='checkbox';c.checked=selected.has(r.i)
      c.onchange=()=>c.checked?selected.add(r.i):selected.delete(r.i)
      lab.append('#'+r.i+(r.hidden?' 已排除 · ':' 可见 · ')+(r.recorded?'':r.paired?'同轮 · ':'未记录 · ')+String(r.m.mes).slice(0,46))
      cd31Button(row,r.hidden?'恢复':'隐藏',()=>apply('one',[{...r,hide:!r.hidden}]))
    }
  }
  async function apply(mode,rows){
    check()
    if(cd31Busy)throw Error('请等待楼层操作完成')
    if(!['undo','all','one','hide','show'].includes(mode)&&(!Number.isInteger(+num.value)||+num.value<1))throw Error('请输入正整数')
    if(mode==='undo'){
      if(cd31Undo?.identity!==identity||cd31Undo.changes.some(r=>chat[r.i]!==r.m||cdIsHCHidden(r.m)!==r.hide))throw Error('没有可安全撤销的调整')
      rows=cd31Undo.changes.map(r=>({...r,hide:r.hidden,hidden:r.hide}))
    }
    rows=rows||plan(mode).changes
    if(mode==='one'&&rows[0].hide&&protect.checked&&!rows[0].recorded&&!rows[0].paired)throw Error('未记录消息受保护')
    if(!rows.length){render();receipt.textContent='状态未变，当前可见 '+plan('only').rows.filter(r=>!r.hidden).length+' 层';return}
    if(!['only','undo'].includes(mode)&&!protect.checked&&rows.some(r=>r.hide&&!r.recorded)&&!confirm('包含未记录消息，仍要隐藏？'))return
    cd31Busy=true;receipt.textContent='正在核对宿主状态…'
    const undo={identity,changes:[]}
    try{
      for(const hide of [false,true]){
        const batch=rows.filter(r=>r.hide===hide)
        if(!batch.length)continue
        check()
        for(const r of batch)if(!hide&&r.m.is_hidden)r.m.is_hidden=false
        const res=await cdNativeHide(ctx,cdCoalesceRanges(batch.map(r=>r.i).sort((a,b)=>a-b)),hide)
        check()
        undo.changes.push(...batch.filter(r=>cdIsHCHidden(r.m)===hide))
        if(res.mode==='err'||batch.some(r=>cdIsHCHidden(r.m)!==hide))throw Error('部分楼层未生效，请核对')
      }
      const save=ctx.saveChat||ctx.saveChatConditional
      if(!save||await save.call(ctx)===false)throw Error('未能确认聊天已保存')
      check()
      selected.clear()
      const left=plan('only').rows.filter(r=>!r.hidden).length
      receipt.textContent='已隐藏 '+rows.filter(r=>r.hide).length+'、恢复 '+rows.filter(r=>!r.hide).length+'，当前可见 '+left+' 层。已向宿主提交保存。'
      cdReapplyHiddenFloors()
    }catch(e){receipt.textContent='未确认保存，请检查后重试。';throw e
    }finally{
      if(undo.changes.length)cd31Undo=mode==='undo'?null:undo
      cd31Busy=false;render()
    }
  }
  box.classList.add('paperFloor','card')
  heading.className='card-title'
  const hd=cd31Node(box,'div');hd.className='card-hd'
  hd.append(heading)
  cd31Button(hd,'逐层明细',()=>cdPaperFloorDrawer(list)).className='btn sm'
  const legend=strip.nextElementSibling
  box.prepend(hd,strip,legend,bar,label,info,buttons)
  list.ontoggle=render
  num.oninput=persist;protect.onchange=()=>{cdSaveSettings({floorProtect:protect.checked});render()}
  for(const [key,name] of Object.entries({recent:'恢复最近 N 层',only:'只保留最近 N 层',all:'全部恢复',undo:'撤销',show:'恢复勾选',hide:'隐藏勾选'}))
    cd31Button(buttons,name,()=>apply(key))
  buttons.children[1].className='btn pri'
  const compact=host.classList.contains('paperQuick')
  if(compact){
    const controls=cd31Node(box,'div');controls.className='floor-ctrl'
    const wrap=cd31Node(controls,'div');wrap.className='num-wrap'
    wrap.append('最近',num,'层')
    box.insertBefore(controls,list)
    const extra=cd31Node(list,'div')
    extra.append(bar,reveal)
    controls.before(label,info)
    list.insertBefore(extra,entries)
    controls.append(buttons);buttons.style.display='contents';num.style.width='46px'
    buttons.children[0].className='btn sm sage'
    const advanced=cd31Node(extra,'div')
    advanced.append(buttons.children[2],buttons.children[4],buttons.children[5])
    summary.textContent='批量、保护与更多选项'
    const desc=cd31Node(hd,'p','灰色已排除正文，绿色已记录，棕色未记录。点色块单独调整。')
    desc.className='card-sub'
    const title=cd31Node(hd,'div');title.append(heading,desc);hd.prepend(title)
  }
  render()
}
async function cd31Editor(host,tab,title){
  const identity=cd31Identity(),box=document.createElement('details')
  box.className='cd31';box.open=tab==='arc';host.prepend(box)
  cd31Node(box,'summary',title+' · 编辑与批量管理')
  const items=await cdStudioAll(tab)
  if(!items.length){cd31Node(box,'small','暂无记录');return}
  const q=cd31Node(box,'input');q.placeholder='搜索标题、角色或正文';q.type='search'
  const bar=cd31Node(box,'div'),rows=cd31Node(box,'div')
  rows.className='cd31rows'
  const assertChat=()=>{if(identity!==cd31Identity()||!box.isConnected)throw Error('页面已变更，请重新进入')}
  const fields=items.map(x=>{
    const row=cd31Node(rows,'div'),label=cd31Node(row,'label'),cb=cd31Node(label,'input')
    cb.type='checkbox';label.append(' '+x.title+' · '+x.group)
    const t=cd31Node(row,'textarea');t.setAttribute('aria-label',x.title);t.value=x.text;t.readOnly=!x.editable
    let extra
    if(x.extraLabel){extra=cd31Node(row,'input');extra.placeholder=x.extraLabel;extra.value=x.extra||''}
    if(x.editable)cd31Button(row,'还原',()=>{t.value=x.text;t.oninput?.();if(date)date.value=x.date||'';if(extra)extra.value=x.extra||''})
    let date
    if(tab==='diary'){
      date=cd31Node(row,'input');date.value=x.date||'';date.placeholder='日期'
    }
    return {row,x,t,extra,cb,date}
  })
  q.oninput=()=>{for(const f of fields)f.row.hidden=![f.x.title,f.x.group,f.t.value].join(' ').toLowerCase().includes(q.value.toLowerCase())}
  if(tab==='arc'){
    const labels={mainline:'主线',sideline:'支线',states:'重要状态变化',unresolved:'未解决事项'}
    const raw=[...host.querySelectorAll('textarea[data-arch-key]')]
    const bound=new Set()
    for(const f of fields){
      const other=raw.find(el=>el.dataset.archKey===labels[f.x.ref.field])
      if(!other)continue
      bound.add(other)
      other.oninput=()=>{f.t.value=other.value}
      f.t.oninput=()=>{other.value=f.t.value}
    }
    // Custom lists need stable row identity. Move their actual controls to the
    // shared list and link the raw view to them instead of reparsing by position.
    for(const el of raw)if(!bound.has(el)){
      el.readOnly=true
      cd31Button(el.parentNode,'定位自定义条目',()=>{box.open=true;fields.find(f=>f.x.ref.field==='custom')?.t.focus()})
    }
    cd31Button(bar,'导出分段 TXT',()=>{
      const text=fields.filter(f=>labels[f.x.ref.field]||f.x.ref.field==='timeAnchor').map(f=>'【'+(labels[f.x.ref.field]||f.x.title)+'】\n'+f.t.value).join('\n\n')
      const link=document.createElement('a')
      link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
      link.download='剧情档案-正文段落.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
    })
    const file=cd31Node(bar,'input');file.type='file';file.accept='.txt,text/plain';file.hidden=true
    cd31Button(bar,'导入分段 TXT',()=>file.click())
    file.onchange=async()=>{
      try{
        if(!file.files.length)return
        const text=await file.files[0].text()
        const parts=text.replace(/^\uFEFF/,'').split(/^[ \t]*(?:【|—\s*|#+[ \t]+)(主线|支线|重要状态变化|未解决事项|时间锚点)(?:】|[ \t]*—)?[ \t]*\r?$/m)
        if(parts.length<3||parts[0].trim())throw Error('请用单独一行【主线】、【支线】等分隔内容')
        const changes=new Map()
        for(let i=1;i<parts.length;i+=2){
          const f=fields.find(f=>(labels[f.x.ref.field]||f.x.title)===parts[i])
          if(!f||changes.has(f))throw Error('未知或重复的段落')
          changes.set(f,parts[i+1].trim())
        }
        if(confirm('用 '+changes.size+' 段内容替换对应草稿？保存后生效。'))changes.forEach((v,f)=>{f.t.value=v;f.t.oninput?.()})
      }catch(e){toastr.error(e.message)}finally{file.value=''}
    }
  }
  cd31Button(bar,'定位',()=>fields.find(f=>!f.row.hidden)?.t.focus())
  cd31Button(bar,'全选结果',()=>fields.forEach(f=>f.cb.checked=!f.row.hidden))
  if(tab!=='snap')cd31Button(bar,'保存修改',async()=>{
    assertChat()
    const edits=fields.filter(f=>f.x.editable&&(f.t.value!==f.x.text||(f.date&&f.date.value!==f.x.date)||(f.extra&&f.extra.value!==f.x.extra))).map(f=>({ref:f.x.ref,text:f.t.value,date:f.date?.value,extra:f.extra?.value}))
    if(!edits.length)return toastr.info('没有改动')
    const count=await cdStudioSaveEdits(edits)
    if(count!==edits.length)throw Error('存在冲突，请核对尚未保存的修改')
    await cdRefreshInjection();await cdRefreshPanelContent()
  }).className='save31'
  cd31Button(bar,'删除勾选',async()=>{
    assertChat()
    if(fields.some(f=>f.t.value!==f.x.text||f.extra&&f.extra.value!==f.x.extra||f.date&&f.date.value!==f.x.date))throw Error('请先保存或还原编辑内容')
    const chosen=fields.filter(f=>f.cb.checked&&!f.row.hidden)
    if(!chosen.length)return
    const ids=chosen.map(f=>f.x.id),pv=await cdStudioPreview(ids,tab)
    cdStudioConfirmDialog('确认删除','将移除 '+ids.length+' 条记录。',pv.items,async()=>{
      assertChat();await cdStudioDelete(ids,tab,chosen.map(f=>f.x.ref))
      await cdRefreshInjection();await cdRefreshPanelContent()
    })
  })
}
function cd31Nav(){
  const nav=document.querySelector('#cd-modal-root .cd31nav')
  if(!nav||nav.childElementCount)return
  const fab=document.querySelector('#cd-fab .cd-fab-btn')
  if(fab&&!fab.dataset.menu31){
    fab.dataset.menu31='1'
    fab.addEventListener('contextmenu',event=>{
      event.preventDefault()
      document.querySelector('#cd31quick')?.remove()
      const m=cd31Node(document.body,'div');m.id='cd31quick'
      m.style.left=Math.max(0,Math.min(innerWidth-205,event.clientX))+'px'
      m.style.top=Math.max(0,Math.min(innerHeight-220,event.clientY))+'px'
      for(const [text,fn] of [['立即总结新楼层',()=>cdRunDiary({manual:true})],['打开记忆存档盘',async()=>{if(!cdPanelOpen)await cdOpenPanel();await cdSwitchView('save')}],['暂停 / 恢复自动总结',()=>cdToggleAutoSummary()],['关闭',()=>{}]]){
        cd31Button(m,text,()=>{m.remove();return fn()})
      }
    })
  }
  const options={home:'首页',browse:'角色日记',archive:'剧情档案',graph:'状态与关系',save:'游戏存档盘',floors:'楼层与压缩',phone:'手机与大师',settings:'设置',more:'更多功能'}
  for(const [mode,name] of Object.entries(options)){
    if(mode==='home'||mode==='floors')cd31Node(nav,'small',mode==='home'?'主要':'整理与互动')
    const b=cd31Button(nav,name,()=>{
      if(mode==='settings')return document.getElementById('cd-btn-settings').click()

      return cdSwitchView(mode)
    })
    b.dataset.mode=mode
  }
}
