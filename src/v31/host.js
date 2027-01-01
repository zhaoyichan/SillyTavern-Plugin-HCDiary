// Host owns storage. A void debounce call only confirms queuing.
let cdWriteSerial=0
function cdWriteSettings(){
  const id=++cdWriteSerial
  const fail=()=>{
    if(id!==cdWriteSerial)return false
    let b=document.getElementById('cd-save-retry')
    if(!b){
      b=document.createElement('button');b.type='button';b.id='cd-save-retry'
      b.textContent='设置未确认保存 · 点击重试'
      b.onclick=()=>cdWriteSettings()
      document.body.append(b)
    }
    toastr.error('宿主未接受设置保存。改动暂留内存，请重试。')
    return false
  }
  const done=result=>{
    if(result===false||result?.ok===false)return fail()
    if(id===cdWriteSerial)document.getElementById('cd-save-retry')?.remove()
    return true
  }
  try{
    const ctx=SillyTavern.getContext()
    const fn=ctx.saveSettingsDebounced||window.saveSettingsDebounced
    if(typeof fn!=='function')return Promise.resolve(fail())
    return Promise.resolve(fn.call(ctx)).then(done,fail)
  }catch(e){return Promise.resolve(fail())}
}
// Compare to rendered values, not defaults. Never commit unrelated fields from
// a stale panel. Retain its own rendered snapshot across asynchronous updates.
function cdBindSettings(host,read,manual){
  const panel=$(host)
  let snapshot=read()
  function update(event){
    const control=event?.target
    if(control?.type==='number'&&(!control.value||!control.validity.valid))return
    if(control?.type==='file'||control?.type==='search')return
    const next=read(), patch={}
    for(const k of Object.keys(next)){
      if(JSON.stringify(snapshot[k])!==JSON.stringify(next[k]))patch[k]=next[k]
    }
    snapshot=next
    if(Object.keys(patch).length){
      if('fabShow' in patch)$('#'+FAB_ID).toggle(patch.fabShow)
      if('autoHideMode' in patch)patch.floorShowHidden=patch.autoHideMode==='b'
      const saved=cdSaveSettings(patch)
      if('floorShowHidden' in patch)cdReapplyHiddenFloors()
      cdMarkSettingsClean()
      return saved
    }
    if(!event)return cdWriteSettings()
  }
  panel.off('.hcPersist')
    .on('input.hcPersist change.hcPersist','input,textarea,select',update)
    .on('click.hcPersist','.cd-filter-del,.cd-aifilter-del,#cd-aifilter-reset,.cd-s-src-btn,.cd-vec-emb-btn',e=>{
      setTimeout(()=>{if(host.isConnected&&host._hcRead===read)update(e)})
    })
  host._hcRead=read
  $(manual).off('click').on('click',async()=>{if(await update())toastr.info('已提交宿主保存')})
}
function cdSizeMobile(){
  const root=document.getElementById(MODAL_ID)
  if(!root)return
  const v=window.visualViewport
  const set=(k,value)=>root.style.setProperty('--hc-'+k,Math.round(value)+'px')
  set('vh',v?.height||innerHeight);set('vw',v?.width||innerWidth)
  set('x',v?.offsetLeft||0);set('y',v?.offsetTop||0)
}
function cdObserveHost(){
  cdSizeMobile()
  if(window.__hc253observer)return
  window.addEventListener('resize',cdSizeMobile)
  window.visualViewport?.addEventListener('resize',cdSizeMobile)
  window.visualViewport?.addEventListener('scroll',cdSizeMobile)
  let scheduled=false
  const obs=new MutationObserver(changes=>{
    if(scheduled||!changes.some(c=>c.type==='attributes'||[...c.addedNodes].some(n=>n.nodeType===1&&(n.matches('.mes,#chat')||n.querySelector('.mes')))))return
    scheduled=true
    requestAnimationFrame(()=>{scheduled=false;cdReapplyHiddenFloors()})
  })
  obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['mesid','data-mesid','is_system']})
  window.__hc253observer=obs
}
function cdRefreshFloorDom(){
  const ctx=SillyTavern.getContext(),s=cdGetSettings()
  const visible=s.floorShowHidden??false
  for(const el of document.querySelectorAll('#chat .mes[mesid],#chat .mes[data-mesid]')){
    const key=el.getAttribute('mesid')??el.getAttribute('data-mesid')
    if(!/^\d+$/.test(key))continue
    const m=ctx.chat[+key]
    const hidden=!!(m?.is_system&&m.extra?.cd_hidden)
    let b=el.querySelector(':scope > .hc-history-body')
    if(!hidden){
      if(b){b.remove();el.classList.remove('hc-fold-floor','cd-floor-archived');el.removeAttribute('data-cd-hidden')}
      continue
    }
    if(!b){
      b=document.createElement('button');b.type='button';b.className='hc-history-body'
      b.onclick=e=>{e.stopPropagation();el.classList.toggle('hc-fold-floor');b.dataset.open=String(!el.classList.contains('hc-fold-floor'));label()}
      el.prepend(b)
    }
    function label(){
      const text='已排除正文 · '+(el.classList.contains('hc-fold-floor')?'展开查看':'折叠')
      if(b.textContent!==text)b.textContent=text
    }
    const scope=JSON.stringify([cd31Identity(),key,visible])
    if(b._scope!==scope){b._scope=scope;el.classList.toggle('hc-fold-floor',!visible)}
    label()
  }
}
