// v3.1 secondary views. All text from host records goes through textContent/value.
function cdPaperEl(host,tag,cls,text){
 const el=cd31Node(host,tag,text)
 el.className=cls
 return el
}
function cdPaperAction(host,label,fn,cls='btn sm'){
 const b=cd31Button(host,label,fn)
 b.className=cls
 return b
}
function cdPaperTabs(host,labels,select,initial=0){
 const nav=cdPaperEl(host,'nav','seg-bar paperTabs paperSecondaryTabs')
 function change(i){
  for(const [j,b] of Array.from(nav.children).entries()){
   b.classList.toggle('active',i===j)
   b.setAttribute('aria-pressed',String(i===j))
  }
  return select(i)
 }
 labels.forEach((label,i)=>cdPaperAction(nav,label,()=>change(i),'seg-btn'))
 nav.select=change
 if(initial>=0)change(initial)
 return nav
}
function cdPaperDrawer(title){
 const root=document.getElementById('cd-modal-root')
 root.querySelector('.paperMask')?.dismiss()
 const mask=cdPaperEl(root,'div','paperMask')
 const drawer=cdPaperEl(mask,'aside','paperDrawer')
 drawer.setAttribute('role','dialog');drawer.setAttribute('aria-label',title)
 const head=cdPaperEl(drawer,'div','card-hd')
 cdPaperEl(head,'strong','card-title',title)
 const old=document.activeElement
 const close=cdPaperAction(head,'关闭',()=>mask.dismiss())
 const body=cdPaperEl(drawer,'div','paperDrawerBody')
 mask.dismiss=()=>{mask.restore?.();mask.remove();if(old?.isConnected)old.focus()}
 mask.onclick=e=>{if(e.target===mask)mask.dismiss()}
 mask.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();mask.dismiss()}}
 close.focus()
 return {mask,body}
}
function cdPaperBackups(){
 const {mask,body}=cdPaperDrawer('编辑前备份')
 const all=cdGetBackups()
 if(!all.length)cd31Node(body,'p','当前聊天暂无备份')
 all.forEach((x,i)=>cdPaperEl(body,'div','list-row','备份 '+(i+1)+' · '+(x.time?new Date(x.time).toLocaleString():'')+' '+(x.reason||'')))
 cdPaperAction(body,'管理与恢复',async()=>{
  mask.dismiss();await cdSwitchView('manage')
  document.querySelector('.cd-bk-restore')?.scrollIntoView({block:'center'})
 })
}
function cdPaperVector(a,total,d,entries){
 const host=document.querySelector('#cd-content .cd-egg')
 if(!host)return
 const blocks=[...host.querySelectorAll('.cd-egg-section')]
 const {pages,nav,deck}=cdPaperDeck(host,['记忆库','检索测试','Embedding','Rerank'])
 nav.classList.add('cd31sections')
 const [lib,test,embed,rank]=pages
 const q=id=>host.querySelector('#cd-'+id)
 const save=q('vec-save'),actions=save.parentNode
 const result=q('vec-test-result')
 const tools=cdPaperEl(test,'div','card')
 const query=cdPaperEl(tools,'input','paperInput');query.id='cd-paper-query';query.placeholder='输入查询内容，留空则随机抽样'
 const tests=cdPaperEl(tools,'div','toolbar')
 tests.append(q('vec-test'),q('vec-diary-test'));tools.append(result)
 const card=cdPaperEl(lib,'section','card paperIndex')
 const title=cdPaperEl(card,'div','card-title','向量索引状态 ')
 cdPaperEl(title,'span','pill sage',(a+d)+' 条向量 · '+(total+entries)+' 条原文')
 cdPaperEl(card,'p','card-sub','剧情档案 '+a+' / '+total+' · 角色日记 '+d+' / '+entries)
 const builds=cdPaperEl(card,'div','toolbar')
 builds.append(q('vec-rebuild'),q('vec-diary-rebuild'))
 const other=cdPaperEl(card,'details','paperAdvanced')
 cd31Node(other,'summary','高级参数、索引明细与清理')
 for(const [i,b] of blocks.entries()){
  b.classList.add('card')
  if(b.contains(q('rerank-enabled')))rank.append(b)
  else if(b.contains(q('vec-emb-details')))embed.append(b)
  else other.append(b)
 }
 actions.className='toolbar';other.append(actions)
 deck.append(save)
 const sync=()=>{save.hidden=pages[0].hidden===false&&!other.open};other.ontoggle=sync;nav.addEventListener('click',sync);sync()
 const tip=host.querySelector('.cd-tip')
 if(tip)other.append(tip)
 for(const el of [...host.children])if(el!==deck)other.append(el)
}
function cdPaperTable(host,editor){
 const rules=host.querySelector('.cd-set-section'),fields=host.querySelector('#cd-lt-prompt')?.parentElement
 const current=host.querySelector('#cd-lt-refresh')?.parentElement?.parentElement
 if(!rules||!fields||!current)return
 const original=rules.parentElement,save=host.querySelector('#cd-lt-save')
 const {pages,deck,nav}=cdPaperDeck(host,['当前表格','字段编辑','自动规则','历史快照'])
 const [show,edit,auto,snap]=pages
 show.append(current);snap.append(editor);editor.open=true
 current.classList.add('card')
 function form(parent,title){
  const node=cdPaperEl(parent,'article','card paperTableForm')
  cdPaperEl(node,'h3','card-title',title)
  return node
 }
 const fieldCard=form(edit,'字段管理'),ruleCard=form(auto,'自动规则')
 function move(parent,title,input){
  const label=cdPaperEl(parent,'label','',title)
  input.removeAttribute('style')
  label.append(input)
 }
 move(fieldCard,'状态表子项（用顿号分隔）',fields.querySelector('#cd-lt-chfields'))
 move(fieldCard,'履历字段（用顿号分隔）',fields.querySelector('#cd-lt-lowfields'))
 const advanced=cdPaperEl(edit,'details','card')
 cd31Node(advanced,'summary','填表提示词与字段说明');advanced.append(fields)
 for(const [id,label] of [['enabled','启用填表'],['inject','注入表格'],['batch','每批楼层数'],['batchsrc','批量来源'],['snaplimit','历史快照上限']]){
  move(ruleCard,label,rules.querySelector('#cd-lt-'+id))
 }
 for(const input of rules.querySelectorAll('[name=cd-lt-mode]'))move(ruleCard,input.value==='auto'?'正文末尾生成':'批量填表',input)
 rules.remove()
 save.className='btn pri';save.removeAttribute('style')
 const controls=cdPaperEl(deck,'div','toolbar');controls.append(save)
 const intro=cdPaperEl(auto,'details','card')
 cd31Node(intro,'summary','填表说明');intro.append(original)
 const sync=()=>controls.hidden=edit.hidden&&auto.hidden
 nav.addEventListener('click',sync);sync()
}
function cdPaperEgg(data){
 const host=document.getElementById('cd-content'),wrap=host.querySelector('.cd-egg')
 if(!wrap)return
 const blocks=[...wrap.querySelectorAll(':scope > .cd-egg-section')]
 const {pages}=cdPaperDeck(wrap,['成就','塔罗占卜','小剧场','年度报告','热力图','收藏','日记编辑'])
 blocks.forEach((b,i)=>{b.classList.add('card');(pages[i>=4?i+1:i]||pages[0]).append(b)})
 cdPaperAction(pages[2],'剧本库',()=>cdSwitchView('theatre'))
 const heat=cdPaperEl(pages[4],'div','card')
 heat.innerHTML=cdRenderHeatmap(data)||'暂无日记'
 for(const el of [...wrap.children])if(!el.matches('.paperDeck,.cd-write-divider'))pages[0].append(el)
 wrap.querySelectorAll(':scope > .cd-write-divider').forEach(el=>el.remove())
}
function cdPaperSystem(){
 const host=document.getElementById('cd-content')
 // Preserve the real log nodes and their IDs. Render the export operations
 // once and move the original buttons instead of duplicating them.
 const logs=cdPaperEl(document.createDocumentFragment(),'section','card paperLogs')
 const logHead=cdPaperEl(logs,'div','card-hd')
 cdPaperEl(logHead,'h3','card-title','运行日志与诊断')
 const headingCopy=host.querySelector('#cd-btn-diag-report')
 if(headingCopy){headingCopy.className='btn sm';headingCopy.removeAttribute('style');headingCopy.textContent='复制诊断报告';logHead.append(headingCopy)}
 logs.append(...host.childNodes)
 const tool=logs.querySelector('#cd-btn-test-probe')?.parentElement
 const advanced=logs.querySelector('details.cds-collapse')
 if(tool||advanced){
  const fold=cdPaperEl(logs,'details','paperDiagnostics')
  cdPaperEl(fold,'summary','','更多调试工具')
  if(tool)fold.append(tool)
  if(advanced){advanced.removeAttribute('open');while(advanced.children.length>1)fold.append(advanced.children[1]);advanced.remove()}
 }
 cdRenderExport()
 const old=host.querySelector('.cd-export-panel')
 const data=cdPaperEl(host,'section','card paperSystem')
 cdPaperEl(data,'h3','card-title','数据管理与导出迁移')
 const actions=cdPaperEl(data,'div','toolbar')
 for(const [id,label,klass] of [['cd-do-export-json','导出 JSON',''],['cd-do-export-md','导出 Markdown',''],['cd-do-export-bio','导出自传',''],['cd-do-export-full','全量迁移包','pri']]){
  const b=old?.querySelector('#'+id);if(b){b.className='btn sm '+klass;b.removeAttribute('style');b.textContent=label;actions.append(b)}
 }
 cdPaperAction(actions,'备份恢复',cdPaperBackups,'btn sm')
 cdPaperAction(actions,'清空数据',()=>cdSwitchView('clear'),'btn sm danger')
 const fold=cdPaperEl(data,'details','paperMaintenanceImport')
 cdPaperEl(fold,'summary','','导入与数据维护')
 if(old){
  for(const id of ['cd-import-file','cd-do-import','cd-import-full','cd-do-import-full']){
   const b=old.querySelector('#'+id);if(!b)continue;
   if(b.tagName==='BUTTON'){b.className='btn sm';b.removeAttribute('style')}
   fold.append(b)
  }
  const help=old.querySelector('.cd-tip');if(help)fold.append(help)
  old.remove()
 }
 cdPaperAction(fold,'数据管理',()=>cdSwitchView('manage'),'btn sm')
 host.append(logs)
 const links=cdPaperEl(host,'div','list-group')
 for(const [k,t] of [['changelog','历史更新记录'],['help','说明帮助与新手引导']])cdPaperAction(links,t+'　›',()=>cdSwitchView(k),'list-row')
}
function cdPaperForum(R,reset){
 for(const id of ['worldQ','rosterQ']){
  if(!R.querySelector('#'+id)){
   const b=cd31Node(R,'button');b.id=id;b.hidden=true
  }
 }
 // The reference's management tab is a settings list, not a duplicate
 // roster. Keep the original per-role/world manager as a secondary action.
 const management=cdPaperEl(R,'section','panel paperForumManagement');
 management.id='paperForumManagement';
 const group=cdPaperEl(management,'div','list-group');
 const auto=cdPaperEl(group,'div','list-row');
 const main=cdPaperEl(auto,'div','row-main');
 const label=R.querySelector('#cfAutoGenLbl');
 const switchEl=R.querySelector('#cfAutoGenWrap');
 const oldAutoRow=switchEl?.parentElement;
 if(label){label.className='row-title';label.textContent='跨世界自动发帖';main.append(label)}
 else cdPaperEl(main,'b','row-title','跨世界自动发帖');
 const detail=cdPaperEl(main,'div','row-sub','根据原来的消息间隔自动生成帖子');
 if(switchEl){auto.append(switchEl);oldAutoRow?.remove()}
 const notify=cdPaperEl(group,'div','list-row');
 const nt=cdPaperEl(notify,'div','row-main');cdPaperEl(nt,'div','row-title','消息提醒');
 cdPaperEl(nt,'div','row-sub','悬浮球未读提示与论坛提及');
 const unread=cdPaperEl(notify,'span','pill sage');
 const refresh=()=>{
  const n=Number(R.querySelector('#cfAutoEvery')?.value)||Number(cdForumCfg().autoEvery)||5;
  detail.textContent='每 '+n+' 条消息 · 按当前生成规则执行';
  unread.textContent=cdGetSettings().dotNotify?'已开启':'已关闭';
 };
 const advanced=cdPaperEl(management,'details','paperForumManageMore');
 cdPaperEl(advanced,'summary','','更多管理');
 for(const [id,text] of [['mgQ','角色与世界管理'],['setQ','接口与绘图设置']]){
  cdPaperAction(advanced,text,()=>R.querySelector('#'+id)?.click(),'btn sm');
 }
 const ids=['','worldQ','homeQ','rosterQ','loveQ','mangaQ','cfImgOpenLib','mgQ']
 const parent=R.parentElement
 const nav=cdPaperTabs(parent,['信息流','世界档案','我的主页','角色合集','匿名缘遇','漫境绘图','图库相册','管理设置'],i=>{
  reset()
  if(i===7){R.querySelector('#fl').style.display='none';management.classList.add('open');refresh();return}
  if(i){
   const b=R.querySelector('#'+ids[i])
   if(b)b.click()
   else toastr.warning('此功能尚未加载')
  }
 },-1)
 nav.classList.add('paperForumTabs')
 parent.prepend(nav)
 parent.classList.add('paperForumFrame')
 nav.select(0)
 R.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{
  if(!R.querySelector('.panel.open'))nav.select(0)
 }))
}
function cdPaperFloorDrawer(list){
 const parent=list.parentElement,anchor=document.createComment('floor details')
 list.before(anchor)
 const {mask,body}=cdPaperDrawer('逐层明细')
 body.append(list);list.open=true
 mask.restore=()=>{list.open=false;if(parent.isConnected)anchor.replaceWith(list)}
}
async function cdPaperSaveDrawer(){
 const {mask,body}=cdPaperDrawer('记忆存档盘')
 const identity=cd31Identity()
 const top=cdPaperEl(body,'div','toolbar')
 const name=cdPaperEl(top,'input','paperInput');name.placeholder='命名新存档'
 cdPaperAction(top,'新建存档',()=>{
  if(identity!==cd31Identity())throw Error('聊天已切换')
  if(!_cdSaveCurChar())throw Error('请先进入角色聊天')
  const note=name.value.trim()
  mask.dismiss()
  cdSaveDial('存一个新档','核对备注、感言和保留楼层',note,'',async(n,m)=>{
   if(n===null)return
   try{
    if(identity!==cd31Identity())throw Error('聊天已切换，已取消存档')
    await cdSaveWrite(0,n,m)
    if(cdViewMode==='home')await cdRenderHome()
   }catch(e){toastr.error(e.message)}
  })
 },'btn sm pri')
 const groups=await cdSaveGetAllGroups()
 if(!mask.isConnected||identity!==cd31Identity())return
 for(const g of groups)for(const [i,r] of g.slots.entries()){
  if(!r)continue
  const slot=cdPaperEl(body,'section','card paperSlot')
  cd31Node(slot,'small','SLOT '+String(i+1).padStart(2,'0')+' · '+g.charName)
  cdPaperEl(slot,'div','card-title',r.note||r.chapterTitle||'未命名存档')
  cdPaperEl(slot,'p','card-sub',r.time||'')
  cdPaperAction(slot,'预览与读档',()=>{mask.dismiss();return cdSaveLoadById(r.id,g.charName)})
 }
 cdPaperAction(body,'进入完整存档盘',()=>{mask.dismiss();return cdSwitchView('save')})
}
function cdPaperRituals(list){
 const host=document.getElementById('cd-content')
 const nav=host.querySelector('.cd31sections')
 const extra=cdPaperEl(host,'details','card')
 cd31Node(extra,'summary','定位符契与说明')
 if(nav)extra.append(nav)
 const hint=host.querySelector('.cd-ritual-hint')
 if(hint)extra.append(hint)
 const preview=cdPaperEl(host,'section','card paperOrder')
 const row=cdPaperEl(preview,'div','card-hd')
 cdPaperEl(row,'strong','card-title','实时注入顺序预览')
 const labels={before:'开头',chat:'对话中',after:'末尾'}
 const slots=Object.keys(labels).map(k=>[k,list.filter(m=>m.enabled&&m.position===k)]).filter(([,ms])=>ms.length)
 const text=slots.map(([k,ms])=>labels[k]+' · '+ms.map(m=>m.name).join('、')).join(' → ')||'暂无启用的符契'
 cdPaperAction(row,'复制预览',()=>cdCopyPlain(text,'已复制'))
 cdPaperEl(preview,'span','pill sage',text)
 const caption=cdPaperEl(host,'div','group-label','仪式注入台 · '+list.length+' 个符契')
 host.prepend(preview,caption)
 for(const card of host.querySelectorAll('.cd-rit-mod')){
  const name=card.querySelector('.cd-rit-name')
  const current=card.querySelector('.cd-rit-curr')
  if(current)name.append(current)
  card.querySelector('[data-role=toggle]').textContent='展开详情'
 }
 cdRenderPromptPage(true)
}
function cdPaperForm(title,description,fields=[],ok='保存'){
 return new Promise(resolve=>{
  const root=document.getElementById('cd-modal-root')
  const dlg=cdPaperEl(root,'dialog','paperDialog')
  cdPaperEl(dlg,'h3','card-title',title)
  if(description)cd31Node(dlg,'p',description)
  const inputs=fields.map(([label,value,large])=>{
   const line=cdPaperEl(dlg,'label','paperField',label)
   const input=cdPaperEl(line,large?'textarea':'input','paperInput')
   input.value=value||''
   if(large)input.rows=7
   return input
  })
  const bar=cdPaperEl(dlg,'div','toolbar')
  cdPaperAction(bar,'取消',()=>dlg.close())
  cdPaperAction(bar,ok,()=>dlg.close('ok'),'btn sm pri')
  dlg.onclose=()=>{dlg.remove();resolve(dlg.returnValue==='ok'?inputs.map(x=>x.value):null)}
  dlg.showModal()
 })
}
function cdPaperDeck(host,labels){
 const deck=cdPaperEl(host,'section','paperDeck')
 host.prepend(deck)
 const pages=labels.map(()=>cdPaperEl(deck,'section','paperPage'))
 const nav=cdPaperTabs(deck,labels,i=>pages.forEach((p,n)=>p.hidden=n!==i))
 deck.prepend(nav)
 return {deck,pages,nav}
}
function cdPaperFeedTools(R,filter){
 const fl=R.querySelector('#fl')
 const main=cdPaperEl(fl,'div','toolbar paperFeedActions')
 const world=cdPaperEl(main,'select','paperInput')
 world.setAttribute('aria-label','筛选世界')
 const refresh=()=>{
  const selected=world.value
  world.replaceChildren(new Option('全部世界',''))
  for(const value of new Set(cdForumGetPosts().map(p=>p.world).filter(Boolean)))world.add(new Option(value,value))
  world.value=selected
 }
 refresh()
 world.onfocus=refresh
 world.onchange=()=>filter(world.value)
 const publish=R.querySelector('#openEditorBtn')
 const npc=R.querySelector('#genFoldHead')
 if(publish)cdPaperAction(main,'发帖',()=>publish.click(),'btn sm pri')
 if(npc)cdPaperAction(main,'NPC 发帖',()=>npc.click())
 const advanced=cdPaperEl(fl,'details','paperFeedTools')
 cd31Node(advanced,'summary','更多').title='搜索、收藏与设置'
 for(const el of [...fl.children]){
  if(el.matches('.fl-bar,.boardline,.crea,.toolbar:not(.paperFeedActions),.cd31forumsearch,.compose-bar'))advanced.append(el)
 }
 fl.prepend(main);main.append(advanced)
}
function cdPaperPost(d,p,i,multi,selected){
 d.classList.add('card')
 const header=cdPaperEl(d,'div','paperPostHeader')
 if(multi){
  const mark=cdPaperEl(header,'input','p-multi');mark.type='checkbox';mark.dataset.i=i;mark.checked=selected
 }
 const av=cdPaperEl(header,'button','fpost-av',String(p.auth||'帖').slice(0,1))
 av.dataset.npc=p.auth||''
 const name=cdPaperEl(header,'span','p-auth',p.auth||'匿名');name.dataset.role=p.auth||''
 cdPaperEl(name,'span','brief','名片').dataset.npc=p.auth||''
 cdPaperEl(header,'span','pill',p.world||'跨界')
 if(p.time)cdPaperEl(header,'small','',p.time)
 cdPaperEl(d,'h3','card-title',p.title||'无标题')
 cdPaperEl(d,'p','paperExcerpt',cdForumExcerpt(p.text||'',220))
 const bar=cdPaperEl(d,'div','toolbar')
 cdPaperEl(bar,'span','pill','热度 '+(p.hot||0))
 if(!multi)cdPaperEl(bar,'button','p-fav btn xs'+(p.fav?' amber':''),p.fav?'已收藏':'收藏').dataset.fav=i
 cdPaperEl(bar,'button','btn xs','回复 ('+(p.replies?.length||0)+')')
}
async function cdPaperConfirm(message){
 const root=document.getElementById('cd-modal-root')
 if(!root?.getClientRects().length)return window.confirm(message)
 const identity=cd31Identity(),page=cdViewMode
 const result=await cdPaperForm('确认操作',message,[],'确认')
 return !!result&&page===cdViewMode&&identity===cd31Identity()
}
async function cdPaperAsk(label,value=''){
 const result=await cdPaperForm('编辑',null,[[label,value,String(value).length>60||label.includes('JSON')]])
 return result?.[0]??null
}
