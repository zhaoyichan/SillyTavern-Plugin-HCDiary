const cdPaperIcons = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.4L22 12l-7.6 2.6L12 22l-2.4-7.4L2 12l7.6-2.6z"/></svg>',
  power: '<svg viewBox="0 0 24 24"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  sliders: '<svg viewBox="0 0 24 24"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  map: '<svg viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  table: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="10" y1="3" x2="10" y2="21"/></svg>',
  db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>',
  send: '<svg viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>'
};
const cdPaperPages={
 home:['首页','home'],browse:['角色日记','book'],archive:['剧情档案','doc'],graph:['状态与关系','map'],save:['游戏存档盘','save'],
 floors:['楼层与压缩','layers'],phone:['手机与大师','phone'],settings:['设置','gear'],more:['更多功能','grid'],
 forum:['跨世界论坛','globe','帖子 · NPC · 缘遇 · 漫境'],table:['情报表','table','表格编辑 · 字段 · 快照'],
 vector:['向量记忆库','db','检索测试 · 相似度'],inject:['仪式与提示词','sliders','符契 · 提示词编辑'],
 egg:['小剧场彩蛋','star','成就 · 塔罗 · 年度报告'],system:['数据与日志','info','备份 · 迁移 · 诊断 · 帮助'],
 sitemap:['页面地图','grid','查看全部页面'],manage:['数据管理','db'],timeline:['时间线','clock'],prompt:['提示词编辑','edit'],
 theatre:['小剧场','star'],log:['运行日志','clock'],export:['导出数据','download'],clear:['清理数据','trash'],help:['帮助','info'],changelog:['更新记录','doc'],tools:['全部工具','grid']
}
function cdPaperGo(k){
 if(k==='settings')return document.getElementById('cd-btn-settings').click()
 if(k==='forum')return cdForumOpen()
 if(k==='tools')return cdMoreOpen()
 return cdSwitchView(k)
}
function cdPaperActive(mode){
 const root=document.getElementById('cd-modal-root')
 if(!root)return
 const forum=root.querySelector('#cd-forum-overlay')
 if(forum?.style.display==='flex'){forum.style.display='none';forum.replaceChildren()}
 root.dataset.paper=mode
 root.querySelectorAll('.cd31nav button').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode.replace('__','')))
}
function cdPaperShell(){
 const root=document.getElementById('cd-modal-root'),q=s=>root.querySelector(s)
 if(q('.paperBar'))return
 const header=q('.cd-header'),back=q('#cd-hback'),nav=q('.cd31nav')
 const bar=cd31Node(header,'div');bar.className='paperBar topbar'
 header.before(bar)
 cdMakeDraggable(root,bar)
 bar.append(back);back.textContent='‹ 返回';back.className='back-btn';back.title='返回上一页'
 const brand=cd31Node(bar,'div');brand.className='brand'
 cd31Node(brand,'span','记').className='brand-mark'
 cd31Node(brand,'span',SillyTavern.getContext().chatId||'角色日记').className='paperName'
 cd31Node(bar,'div').className='topbar-sp'
 const search=q('#cd-hsearch')
 for(const [title,icon,fn] of [['全局搜索','search',()=>{search.hidden=!search.hidden;if(!search.hidden)q('#cd-hsearch-input').focus()}],['页面地图','grid',()=>cdPaperGo('sitemap')],['记忆存档盘','save',cdPaperSaveDrawer]]){
  const b=cd31Button(bar,'',fn);b.className='icon-btn';b.innerHTML=cdPaperIcons[icon];b.title=title
 }
 search.hidden=true;bar.after(search)
 for(const id of ['theme','fullscreen','close']){
  const b=q('#cd-btn-'+id);bar.append(b);b.classList.add('icon-btn')
  if(id==='fullscreen')b.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'
  if(id==='close')b.innerHTML='<svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>'
  if(id==='theme')b.textContent='◐'
 }
 const work=cd31Node(nav.parentNode,'div');work.className='workspace paperWork'
 nav.before(work);work.append(nav,q('#cd-body'),q('#cd-settings-panel'))
 nav.classList.add('sidebar')
 nav.querySelectorAll('small').forEach(n=>n.className='nav-group-label')
 for(const b of nav.querySelectorAll('button')){
  b.className='nav-item'
  b.insertAdjacentHTML('afterbegin',cdPaperIcons[cdPaperPages[b.dataset.mode][1]])
 }
 cdPaperActive('home')
}
function cdPaperMenu(mode){
 const host=document.getElementById('cd-content')
 host.replaceChildren()
 const keys=Object.keys(cdPaperPages).filter(k=>k!=='timeline')
 const list=mode==='more'?keys.slice(9,16):mode==='system'?['log','export','clear','help','changelog','settings']:keys
 if(mode==='sitemap'){
  const card=cdPaperEl(host,'section','card')
  cdPaperEl(card,'h3','card-title','全部页面直达地图')
  const group=cdPaperEl(card,'div','grid-3')
  for(const k of keys)if(k!==mode)cdPaperAction(group,cdPaperPages[k][0],()=>cdPaperGo(k),'btn sm outline').dataset.page=k
  return
 }
 const grid=cd31Node(host,'div');grid.className='grid-3 paperGrid'
 for(const k of list){
  if(k===mode)continue
  const [title,icon,desc]=cdPaperPages[k]
  const b=cd31Button(grid,'',()=>cdPaperGo(k));b.className='card';b.dataset.page=k
  cd31Node(b,'span').innerHTML=cdPaperIcons[icon];b.firstChild.className='row-ico'
  const text=cd31Node(b,'div');cd31Node(text,'div',title).className='row-title'
  if(desc)cd31Node(text,'div',desc).className='row-sub'
 }
 if(mode==='more')cd31Button(host,'全部工具',cdMoreOpen).className='btn'
}
async function cdPaperHome(autoSum,pendingFloors,edit,{st,list,hiddenN}){
 const host=document.getElementById('cd-content')
 host.replaceChildren()
 const panel=cdPaperEl(host,'div','paperHome')
 const ctx=SillyTavern.getContext(),data=await cdGetData()
 if(!panel.isConnected)return
 const S={autoSum,pendingFloors,chapterTitle:escapeHtml(String(data._chapterTitle||data.archive?.chapterTitle||ctx.name2||'角色日记')),diaries:Object.values(data.diaries||{}).flat()}
 const I=cdPaperIcons
 panel.innerHTML=`
    <div class="hero-panel">
      <div class="hero-head">
        <div>
          <div class="hero-ch">${S.chapterTitle}</div>
          <div class="hero-title">${escapeHtml(String(ctx.chatId||ctx.name2||"角色日记"))}</div>
          <div class="hero-meta">${S.pendingFloors > 0 ? `有 ${S.pendingFloors} 层新对话待总结` : '全部对话已记录完毕'} · 已归档 ${S.diaries.length} 篇日记</div>
        </div>
        <span class="pill ${S.autoSum?'sage':''}">${S.autoSum?'● 自动中':'○ 已暂停'}</span>
      </div>
      <div class="progress"><i style="width:${Math.round((1-S.pendingFloors/Math.max(1,ctx.chat.length))*100)}%"></i></div>
      <div class="hero-actions" style="grid-template-columns:repeat(4,minmax(0,1fr));">
        <button class="act-tile pri" data-go="quickSummarize">${I.spark}<span>立即总结</span><span class="sub">${S.pendingFloors>0?S.pendingFloors+' 层待处理':'已是最新'}</span></button>
        <button class="act-tile ${S.autoSum?'on':''}" data-go="toggleAutoSum">${I.power}<span>${S.autoSum?'关闭总结':'开启总结'}</span><span class="sub">${S.autoSum?'运行中':'已暂停'}</span></button>
        <button class="act-tile" data-go="openCompressModal">${I.layers}<span>压缩档案</span><span class="sub">整理剧情</span></button>
        <button class="act-tile save" data-go="openSaveDrawer">${I.save}<span>记忆存档</span><span class="sub">读取中</span></button>
      </div>
    </div>

    <div class="paperQuick"></div>

    <div class="group-label">主要内容</div>
    <div class="list-group">
      <button class="list-row" data-go="diary"><span class="row-ico dark">${I.book}</span><div class="row-main"><div class="row-title">角色日记</div><div class="row-sub">按角色阅读 · 搜索 / 收藏 / 心情统计 / 随机回顾</div></div><span class="chev">›</span></button>
      <button class="list-row" data-go="plot"><span class="row-ico sage">${I.doc}</span><div class="row-main"><div class="row-title">剧情档案</div><div class="row-sub">9 类完整字段 · 时间线 · 原文编辑 · TXT 导入导出</div></div><span class="chev">›</span></button>
      <button class="list-row" data-go="status"><span class="row-ico amber">${I.map}</span><div class="row-main"><div class="row-title">状态与关系</div><div class="row-sub">角色状态 · 好感 · 关系图 · 旅程地图 · 备忘录</div></div><span class="chev">›</span></button>
      <button class="list-row" data-go="saves"><span class="row-ico">${I.save}</span><div class="row-main"><div class="row-title">游戏存档盘</div><div class="row-sub">按角色分组 · 封面 · 感言 · ZIP/JSON 导入导出</div></div><span class="chev">›</span></button>
    </div>

    <div class="group-label">整理与配置</div>
    <div class="list-group">
      <button class="list-row" data-go="floors"><span class="row-ico">${I.layers}</span><div class="row-main"><div class="row-title">楼层管理与压缩</div><div class="row-sub">只保留最近 N 层 · 批量补写 · 压缩融合剧情档案</div></div><span class="chev">›</span></button>
      <button class="list-row" data-go="phone"><span class="row-ico sage">${I.phone}</span><div class="row-main"><div class="row-title">手机与小助手</div><div class="row-sub">私聊 · 群聊 · LIWE 小助手 · 四位心理大师</div></div><span class="chev">›</span></button>
      <button class="list-row" data-go="settings"><span class="row-ico">${I.gear}</span><div class="row-main"><div class="row-title">设置</div><div class="row-sub">省心预设与清晰的分区开关</div></div><span class="chev">›</span></button>
      <button class="list-row" data-go="more"><span class="row-ico amber">${I.grid}</span><div class="row-main"><div class="row-title">更多功能</div><div class="row-sub">论坛 · 情报表 · 向量库 · 注入与提示词 · 彩蛋 · 日志</div></div><span class="chev">›</span></button>
    </div>`
 const routes={diary:'browse',plot:'archive',status:'graph',saves:'save',openSaveDrawer:'save'}
 for(const b of panel.querySelectorAll('[data-go]'))b.onclick=async()=>{
  const k=b.dataset.go
  try{
   if(k==='openSaveDrawer')return await cdPaperSaveDrawer()
   if(k==='quickSummarize')await cdRunDiary({manual:true})
   else if(k==='toggleAutoSum')await cdToggleAutoSummary()
   else if(k==='openCompressModal')cdPaperCompress()
   else await cdPaperGo(routes[k]||k)
  }catch(e){toastr.error(e.message)}
 }
 const floor=document.querySelector('.cd31nav [data-mode=floors]')
 floor?.querySelector('.nav-badge')?.remove()
 if(floor&&pendingFloors)cd31Node(floor,'span',String(pendingFloors)).className='nav-badge'
 const count=panel.querySelector('.save .sub')
 cdSaveGetLib().then(lib=>{count.textContent=Object.values(lib).flat().filter(Boolean).length+' 个槽位'}).catch(()=>{count.textContent='读取失败'})
 const options=cdPaperEl(panel,'details','archiveMore')
 cd31Node(options,'summary','自定义概览')
 options.open=edit
 const toolbar=cdPaperEl(options,'div','toolbar')
 cdPaperEl(toolbar,'span','row-main',st.diary+' 篇日记 · '+st.chars+' 位角色 · '+st.unread+' 未读')
 cdPaperEl(toolbar,'button','btn sm',edit?'完成':'编排').id='cd-hm-edit'
 if(hiddenN)cdPaperEl(toolbar,'button','btn sm','恢复已隐藏（'+hiddenN+'）').id='cd-hm-restore'
 const cards=cdPaperEl(options,'div','list-group')
 for(const c of list){
  const info=cdDashCardBody(c.id,st),row=cdPaperEl(cards,'div','list-row')
  const title=cdPaperAction(row,c.t+' · '+info.n+info.u,()=>cdHomeOpenDrawer(c.id),'btn sm')
  title.disabled=edit
  if(edit){
   cdPaperAction(row,'前移',()=>cdHomeCardMove(c.id,-1))
   cdPaperAction(row,'后移',()=>cdHomeCardMove(c.id,1))
   cdPaperAction(row,'隐藏',()=>cdHomeCardHide(c.id))
  }else cdPaperEl(row,'span','row-main',info.sub)
 }
 await cd31Floors(panel.querySelector('.paperQuick'))
}
function cdPaperSections(tab){
 const host=document.getElementById('cd-content'),editor=host.querySelector(':scope > details.cd31')
 delete host.dataset.reading
 if(!editor)return
 if(tab==='snap')return cdPaperTable(host,editor)
 editor.open=false
 const bar=document.createElement('nav');bar.className='seg-bar paperTabs'
 host.prepend(bar)
 function add(label,fn){
  const b=cd31Button(bar,label,()=>{
   for(const btn of bar.children)btn.classList.toggle('active',btn===b)
   return fn()
  })
  b.className='seg-btn'
  if(bar.children.length===1)b.classList.add('active')
 }
 const primary=[...host.children].filter(x=>x!==editor&&x!==bar)
 editor.remove()
 function editorOnly(){
  for(const node of [...host.children])if(node!==bar)node.remove()
  host.append(editor);editor.open=true;host.closest('#cd-body')?.scrollTo(0,0)
 }
 function restorePrimary(){
  editor.remove()
  for(const node of primary)if(!node.isConnected)host.append(node)
 }
 const lift=el=>{if(el){bar.after(el);if(el.tagName==='DETAILS')el.open=true}}
 if(tab==='diary'){
  const list=host.querySelector('.cd-card-list'),search=host.querySelector('.cd-browse-toolbar'),overview=host.querySelector('.cd-browse-overview-wrap')
  const filter=search?.querySelector('select')
  if(filter){
   filter.hidden=true
   const chips=cdPaperEl(search,'div','paperPeople')
   for(const o of filter.options)cdPaperAction(chips,o.value||'全部',()=>{
    filter.value=o.value
    filter.dispatchEvent(new Event('change',{bubbles:true}))
   },'btn sm'+(o.selected?' pri':''))
   cdPaperAction(search,'批量管理',()=>{
    host.dataset.reading='edit';editorOnly()
   })
  }
  const fav=cd31Node(host,'div');fav.className='paperFav'
  function show(mode){
   restorePrimary();host.dataset.reading=mode
   if(!overview&&(mode==='mood'||mode==='random'))host.dataset.reading='list'
   editor.open=false
   fav.replaceChildren()
   if(mode==='fav'){
    const rows=cdGetGlobalFavs()
    if(!rows.length)cd31Node(fav,'p','还没有收藏日记')
    for(const row of rows){
     const c=cd31Node(fav,'article');c.className='card'
     cd31Node(c,'strong',row.name+' · '+row.date)
     cd31Node(c,'p',row.entry)
    }
    lift(fav)
   }else if(mode==='list'){lift(list);lift(search)}
   else if(overview){
    lift(overview)
    for(const el of overview.querySelectorAll('.cd-browse-overview-item'))el.hidden=el.classList.contains('cd-browse-random')!==(mode==='random')
   }else toastr.info('清除筛选或添加日记后查看')
  }
  for(const [k,t] of Object.entries({list:'全部日记',fav:'收藏列表',mood:'心情统计',random:'随机回顾'}))add(t,()=>show(k))
  show('list')
  host.querySelectorAll('.cd-entry-head button').forEach((btn,i)=>btn.setAttribute('aria-label',['收藏','心理补全','编辑','重新生成','删除'][i%5]))
  host.querySelectorAll('.cd-diary-card').forEach((c,i)=>{c.open=true;c.classList.remove('has-cover');c.style.backgroundImage='none'})
  list?.querySelectorAll('.cd-entry').forEach((e,i)=>e.open=i<4)
 }
 if(tab==='card')add('数据管理',restorePrimary)
 if(tab!=='diary'||!host.querySelector('.paperPeople'))add('编辑与批量管理',()=>{if(tab==='diary')host.dataset.reading='edit';editorOnly()})
}
function cdPaperSlots(groups,total,size,role){
 const host=document.getElementById('cd-content'),el=cdPaperEl,act=cdPaperAction
 const footer=host.querySelector('.cd-sv-footbar')
 footer.className='cd-sv-footbar paperSaveTools toolbar'
 footer.querySelectorAll('button').forEach(b=>b.className='btn sm')
 const top=el(host,'div','toolbar'),tabs=el(top,'div','paperSaveTabs')
 act(tabs,'全部',()=>cdRenderSave(),'btn xs'+(role===null?' pri':''))
 for(const g of groups){
  const b=el(tabs,'button','btn xs'+(role===g.charName?' pri':''),g.charName)
  b.type='button';b.dataset.cd31Save='slots';b.dataset.roleName=g.charName
 }
 el(top,'span','pill',total+' 份'+(size?' · '+size:''))
 act(top,'导入',()=>host.querySelector('#cd-save-import').click())
 act(top,'新建存档',()=>role===null?cdSaveNewCurrent():cdSaveNewIn(role),'btn sm pri')
 const list=el(host,'div','paperSaveList')
 for(const {charName,slots} of groups){
  if(role!==null&&role!==charName)continue
  const sorted=slots.filter(Boolean).sort((a,b)=>Number(!!b.star)-Number(!!a.star)||_cdSaveTs(b)-_cdSaveTs(a))
  for(const rec of sorted){
   const card=el(list,'article','save-slot paperSlot'+(rec.star?' star':''))
   const head=el(card,'div','card-hd')
   el(head,'span','slotName',(rec.star?'★ ':'')+'SLOT '+String(slots.indexOf(rec)+1).padStart(2,'0')+' · '+charName)
   el(head,'span','pill',rec.time||rec.chatFile||'')
   el(card,'div','card-title',rec.note||rec.chapterTitle||rec.chatFile||'未命名存档')
   el(card,'p','card-sub',[rec.chapterTitle,rec.floorCount!=null?rec.floorCount+' 层':'',rec.size?_cdSaveFmtBytes(rec.size):''].filter(Boolean).join(' · '))
   const actions=el(card,'div','slotButtons')
   for(const [key,label] of [['preview','读档预览'],['rename','改名'],['memo','感言'],['star',rec.star?'取消置顶':'置顶'],['delete','删除']]){
    const b=el(actions,'button','btn xs'+(key==='preview'?' pri':key==='delete'?' danger':''),label)
    Object.assign(b.dataset,{cd31Save:key,roleName:charName,slotId:rec.id});b.type='button'
   }
  }
 }
 if(!list.childElementCount)el(list,'p','card','还没有存档')
 if(role!==null)el(host,'div','paperGroupMemo').dataset.name=role
 host.append(footer);cd31SaveSetAccessible()
}

// Keep compression behind explicit confirmation, then use the existing host action.
function cdPaperCompress(){
 const root=document.getElementById('cd-modal-root')
 const dlg=cd31Node(root,'dialog');dlg.className='paperDialog'
 cd31Node(dlg,'h3','压缩融合剧情档案')
 cd31Node(dlg,'p','将使用当前总结接口处理剧情档案并保存结果。是否继续？')
 const actions=cd31Node(dlg,'div');actions.className='toolbar'
 cd31Button(actions,'取消',()=>dlg.close()).className='btn'
 const identity=cd31Identity()
 cd31Button(actions,'确认压缩',async()=>{
  dlg.close()
  if(cd31Identity()!==identity)throw Error('聊天已切换，请重新打开')
  if(cdViewMode!=='floors')await cdSwitchView('floors')
  const b=root.querySelector('#cd-do-compress')
  if(!b||b.disabled||cd31Identity()!==identity)throw Error('当前无法压缩，请检查聊天与档案')
  b.click()
 }).className='btn pri'
 dlg.onclose=()=>dlg.remove()
 dlg.showModal()
}
// Only the active subpage owns controls. Drafts never mutate live chat records.
async function cdRenderArchive(initial=0){
 const host=document.getElementById('cd-content'),identity=cd31Identity()
 const root=document.createElement('section')
 root.className='paperArchive'
 host.replaceChildren(root)
 const data=await cdGetData()
 if(!root.isConnected||identity!==cd31Identity())return
 const el=cdPaperEl,act=cdPaperAction,arc=data.archive||{}
 const records=cdStudioArchiveItems(data).map(x=>({...x,value:x.text,meta:x.extra,checked:false}))
 const labels=['主线','支线','重要状态变化','未解决事项','时间锚点']
 const plain=records.slice(0,5)
 const custom=(cdGetSettings().customFields||[]).filter(f=>f?.key&&f.label)
 const groups=plain.map((x,i)=>({name:labels[i],rows:[x]}))
 for(const [name,keys] of [['地点',['locations']],['物品与持有',['items','itemsHold']],['任务',['tasks']],['自定义追踪项',['custom']]]){
  groups.push({name,keys,rows:records.filter(x=>keys.includes(x.ref.field))})
 }
 const open=new Set([groups[0]])
 let query='',busy=false,rawDraft=null,timer=null,mode=0
 const dirty=x=>x.value!==x.text||x.meta!==x.extra
 const guard=()=>{if(!root.isConnected||identity!==cd31Identity())throw Error('聊天已切换，请重新打开档案')}
 function clean(){guard();if(busy||records.some(dirty))throw Error('请先保存或还原修改')}
 async function save(){
  guard()
  if(busy)return
  const edits=records.filter(dirty).map(x=>({ref:x.ref,text:x.value,extra:x.meta}))
  if(!edits.length)return toastr.info('没有改动')
  busy=true
  try{
   if(await cdStudioSaveEdits(edits)!==edits.length)throw Error('保存未确认')
   guard();await cdRefreshInjection();guard();await cdRenderArchive(mode)
  }finally{busy=false}
 }
 async function remove(chosen){
  clean()
  if(!chosen.length)return toastr.info('请先勾选记录')
  const ids=chosen.map(x=>x.id),pv=await cdStudioPreview(ids,'arc')
  guard()
  cdStudioConfirmDialog('确认删除','将移除 '+ids.length+' 条记录。',pv.items,async()=>{
   clean();await cdStudioDelete(ids,'arc',chosen.map(x=>x.ref))
   guard();await cdRefreshInjection();guard();await cdRenderArchive(mode)
  })
 }
 const format=()=>plain.map((x,i)=>'【'+labels[i]+'】\n'+x.value).join('\n\n')
 function parse(text,full){
  const parts=text.replace(/^\uFEFF/,'').split(/^[ \t]*(?:【|—\s*|#+[ \t]+)(主线|支线|重要状态变化|未解决事项|时间锚点)(?:】|[ \t]*—)?[ \t]*\r?$/m)
  const changes=new Map()
  if(parts.length<3||parts[0].trim())throw Error('请保留独占一行的【字段名】')
  for(let i=1;i<parts.length;i+=2){
   const x=plain[labels.indexOf(parts[i])]
   if(!x||changes.has(x))throw Error('段落重复，请核对标题')
   changes.set(x,parts[i+1].replace(/^\r?\n/,'').replace(i+2<parts.length?/\r?\n\r?\n$/:/$/,''))
  }
  if(full&&changes.size!==plain.length)throw Error('请保留所有字段标题，清空内容可留空行')
  return changes
 }
 const copy=text=>cdCopyPlain(text,'已复制','没有可复制的内容')
 function textPage(){
  const card=el(body,'div','card'),hd=el(card,'div','card-hd')
  el(hd,'h3','card-title','剧情档案原文编辑')
  const tools=el(hd,'div','archiveActions')
  const t=el(card,'textarea','archiveRaw')
  t.id='rawPlotArea';t.value=rawDraft??format()
  t.oninput=()=>rawDraft=t.value
  act(tools,'复制',()=>copy(t.value))
  act(tools,'保存',()=>{parse(t.value,true).forEach((v,x)=>x.value=v);rawDraft=null;return save()},'btn sm pri').id='cd-arch-rawedit-save'
  el(card,'p','card-sub','请保留字段标题。地点、物品、任务和自定义记录在档案字段中逐条编辑。')
 }
 function cards(){
  const title=data._chapterTitle||arc.chapterTitle,lead=data._chapterLead||arc.chapterLead||arc.timeAnchor
  if(title||lead){
   const intro=el(body,'div','card archiveIntro')
   el(intro,'strong','',title||'时间锚点')
   if(lead)el(intro,'div','',lead)
  }
  const tools=el(body,'div','toolbar'),search=el(tools,'div','search-box')
  search.innerHTML=cdPaperIcons.search
  const q=el(search,'input','');q.type='search';q.value=query;q.placeholder='搜索并定位字段或内容…'
  const match=x=>[x.title,x.value,x.meta,x.group].join(' ').toLowerCase().includes(query.toLowerCase())
  function locate(){
   const first=groups.find(g=>!g.node.hidden)
   if(!first)return toastr.info('没有匹配的字段')
   if(more.contains(first.node))more.open=true
   first.toggle(true);for(const e of first.node.querySelectorAll('.archiveItemEditor'))e.open=e.textContent.toLowerCase().includes(query.toLowerCase());first.node.scrollIntoView({block:'nearest'})
  }
  function filter(){
   query=q.value.trim();if(query)more.open=true
   for(const g of groups)g.node.hidden=!!query&&!g.name.includes(query)&&!g.rows.some(match)
  }
  q.oninput=filter;q.onkeydown=e=>{if(e.key==='Enter')locate()}
  act(tools,'定位',locate)
  const file=el(tools,'input','');file.type='file';file.accept='.txt,text/plain';file.hidden=true
  file.onchange=async()=>{
   try{
    if(!file.files.length)return
    const values=parse(await file.files[0].text(),false)
    guard()
    if(confirm('替换 '+values.size+' 段草稿？保存后生效。')){
     values.forEach((v,x)=>x.value=v.trim());draw(0)
    }
   }catch(e){toastr.error(e.message)}finally{file.value=''}
  }
  for(const [name,icon,fn] of [['复制','copy',()=>copy(format())],['导入','upload',()=>file.click()],['导出','download',()=>{
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([format()],{type:'text/plain;charset=utf-8'}))
   link.download='剧情档案-正文段落.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
  }]]){
   const b=act(tools,'',fn);b.innerHTML=cdPaperIcons[icon];b.title=name;b.setAttribute('aria-label',name);el(b,'span','tool-lbl',name)
  }
  const display=cdGetSettings().archiveDisplay||[true]
  const more=el(body,'details','archiveMore')
  el(more,'summary','','其他档案字段')
  for(const [index,g] of groups.entries()){
   const item=g.node=el(index===0||display[index]?body:more,'section','acc-item'),head=act(item,'',()=>g.toggle(!open.has(g)),'acc-head')
   el(head,'span',g.keys?'pill sage':'pill',g.name)
   const preview=el(head,'span','acc-preview')
   el(head,'span','acc-arrow').innerHTML=cdPaperIcons.chev
   const panel=el(item,'div','acc-body')
   g.toggle=on=>{
    on?open.add(g):open.delete(g);panel.hidden=!on
    head.setAttribute('aria-expanded',String(on));item.classList.toggle('open',on)
   }
   g.toggle(open.has(g))
   function sync(){
    const changed=g.rows.some(dirty)
    item.classList.toggle('dirty',changed)
    preview.textContent=(changed?'● [未保存] ':'')+(g.keys?g.rows.length+' 条记录 · ':'')+(g.rows[0]?.value||'空')
   }
   sync()
   for(const x of g.rows){
    const row=el(panel,'div','archiveRow')
    const edit=g.keys?el(row,'details','archiveItemEditor'):row
    if(g.keys){
     const label=el(edit,'summary','list-row')
     el(label,'span','row-main',[x.ref.field==='custom'?x.title:'',x.meta,x.value].filter(Boolean).join(' · ')||x.title)
     el(label,'span','pill','编辑')
    }
    const t=el(edit,'textarea','');t.setAttribute('aria-label',x.title);t.value=x.value
    let meta
    if(x.extraLabel){
     meta=el(edit,'input','');meta.placeholder=x.extraLabel;meta.value=x.meta
     meta.oninput=()=>{x.meta=meta.value;update()}
    }
    const foot=el(edit,'div','acc-foot'),note=el(foot,'small',''),actions=el(foot,'div','archiveActions')
    if(g.keys)act(actions,'删除',()=>remove([x]),'btn xs danger')
    const revert=act(actions,'还原',()=>{x.value=t.value=x.text;if(meta)x.meta=meta.value=x.extra;update()})
    act(actions,'保存',save,'btn sm pri')
    function update(){
     if(g.keys){
      const label=edit.querySelector('.row-main')
      label.textContent=[x.ref.field==='custom'?x.title:'',x.meta,x.value].filter(Boolean).join(' · ')||x.title
     }
     sync();revert.hidden=!dirty(x)
     note.textContent=dirty(x)?'有未保存修改 · 保存全部草稿':'已与本地记忆同步'
    }
    t.oninput=()=>{x.value=t.value;update()};update()
   }
   if(g.keys?.[0]==='custom'){
    const t=el(panel,'textarea','');t.id='cd-custom-fields-input'
    t.value=custom.map(f=>f.label+(f.desc?'：'+f.desc:'')+(f.mode==='overwrite'?' [覆盖]':'')).join('\n')
    t.placeholder='每行填写 显示名：描述 [追加] 或 [覆盖]'
    act(panel,'保存追踪规则',()=>{clean();return cdCustomSaveFields()})
   }else if(g.keys){
    const add=el(panel,'div','archiveActions'),input=el(add,'input','')
    input.placeholder='新增一条'+g.name+'…'
    let type
    if(g.keys.length>1){
     type=el(add,'select','')
     for(const k of g.keys)el(type,'option','',k==='items'?'物品':'持有').value=k
    }
    act(add,'添加',async()=>{
     clean()
     const text=input.value.trim(),key=type?.value||g.keys[0]
     if(!text)return
     const next=JSON.parse(JSON.stringify(await cdGetData()))
     guard()
     if(!cdPushBackup(next,'新增档案前'))throw Error('无法创建备份')
     const target=next.archive??={}
     if(!Array.isArray(target[key]??[]))throw Error('字段格式不兼容')
     ;(target[key]??=[]).push(key==='locations'?text:key==='items'?{desc:text,time:''}:{line:text})
     await cdSaveData(next);guard();await cdRefreshInjection();guard();await cdRenderArchive()
    },'btn sm pri')
   }
  }
  if(more.children.length===1)more.remove()
  else body.append(more)
  filter()
  const manage=el(body,'details','archiveMore')
  el(manage,'summary','','批量管理')
  const row=el(manage,'div','archiveActions')
  act(row,'全选结果',()=>{for(const x of records)x.check.checked=match(x)})
  act(row,'删除勾选',()=>remove(records.filter(x=>x.check.checked)),'btn sm danger')
  for(const x of records){
   const label=el(manage,'label','list-row')
   x.check=el(label,'input','');x.check.type='checkbox';label.append(x.title+' · '+x.value.slice(0,60))
  }
 }
 function timeline(){
  const tools=el(body,'div','toolbar')
  el(tools,'span','row-main','按时间节点回顾关键事件')
  const batch=act(tools,'批量管理',()=>{
   list.classList.toggle('batch')
   del.hidden=!list.classList.contains('batch')
   batch.textContent=del.hidden?'批量管理':'取消'
  })
  const selected=[]
  const del=act(tools,'删除选中',async()=>{
   clean()
   const checked=selected.filter(r=>r.check.checked)
   if(!checked.length||!await cdPaperConfirm('删除选中的 '+checked.length+' 段档案？'))return
   clean()
   const edits=[]
   for(const x of plain.slice(0,4)){
    const pieces=selected.filter(r=>r.x===x)
    if(pieces.some(r=>r.check.checked))edits.push({ref:x.ref,text:pieces.filter(r=>!r.check.checked).map(r=>r.raw).join('\n')})
   }
   if(await cdStudioSaveEdits(edits)!==edits.length)throw Error('未确认保存')
   guard();await cdRefreshInjection();guard();await cdRenderArchive(1)
  },'btn sm danger')
  del.hidden=true
  const list=el(body,'div','list-group archiveEvents')
  for(const x of plain.slice(0,4)){
   const first=x.value.search(/^【[^】]+】/m)
   const parts=first<0?x.value.split('\n'):[...(first?x.value.slice(0,first-1).split('\n'):[]),...x.value.slice(first).split(/\n(?=【[^】]+】)/)]
   for(const raw of parts){
    const check=document.createElement('input');check.type='checkbox'
    selected.push({x,raw,check})
    if(!raw.trim())continue
    const row=el(list,'label','list-row');row.append(check)
    const text=el(row,'div','row-main')
    const time=raw.match(/^【([^】]+)】/)
    el(text,'strong','row-title',x.title+'  '+(time?.[1]||''))
    el(text,'div','archiveEvent',raw.slice(time?.[0].length||0))
   }
  }
  if(!list.childElementCount)el(list,'div','list-row','暂无剧情记录')
  const more=el(body,'details','card')
  el(more,'summary','','剧情回放与去重')
  const controls=el(more,'div','archiveActions')
  const entries=Object.entries(data.diaries||{}).flatMap(([name,rows])=>rows.map(e=>({...e,name}))).sort((a,b)=>a.message_id-b.message_id)
  const speed=el(controls,'select','')
  for(const n of [1,2,4])el(speed,'option','',n+'×').value=2000/n
  speed.value='1000'
  const replay=act(controls,'回放日记',()=>{
   if(!entries.length)return toastr.info('暂无日记')
   if(timer){stop();return}
   let i=0
   replay.textContent='停止'
   function tick(){
    if(!more.isConnected||identity!==cd31Identity()||i>=entries.length)return stop()
    const e=entries[i++];stage.textContent=[e.name,e.date,e.mood,e.attitude_to_user,e.entry].filter(Boolean).join(' · ')
    timer=setTimeout(tick,+speed.value)
   }
   tick()
  })
  function stop(){clearTimeout(timer);timer=null;replay.textContent='回放日记'}
  act(controls,'AI 去重',async()=>{clean();if(await cdPaperConfirm('调用当前模型检查重复条目？')){clean();await cdAiDedupe()}})
  const stage=el(more,'p','archiveEvent')
  for(const e of entries)el(more,'div','list-row',[e.date,e.name,e.entry].filter(Boolean).join(' · '))
 }
 function compression(){
  const card=el(body,'article','card')
  el(card,'h3','card-title','压缩融合预览')
  el(card,'p','card-sub','保留关键事件、关系与待办，精简重复描写。')
  const grid=el(card,'div','grid-2 archiveStats')
  for(const [title,count] of [['压缩前',plain.reduce((n,x)=>n+Array.from(x.text).length,0)+' 字'],['压缩后','生成后可见']]){
   const box=el(grid,'div','');el(box,'span','pill',title);el(box,'strong','',count)
  }
  const row=el(card,'div','archiveActions')
  act(row,'查看字段字数',()=>{detail.hidden=!detail.hidden})
  act(row,'应用压缩',()=>{clean();cdPaperCompress()},'btn sm pri')
  const detail=el(card,'div','list-group');detail.hidden=true
  for(const x of plain)el(detail,'div','list-row',x.title+' · '+Array.from(x.text).length+' 字')
 }
 function draw(i){
  guard()
  if(mode===2&&rawDraft!==null){
   try{parse(rawDraft,true).forEach((v,x)=>x.value=v);rawDraft=null}
   catch(e){nav.select(2,true);throw e}
  }
  clearTimeout(timer);timer=null;mode=i
  body.replaceChildren();[cards,timeline,textPage,compression][i]()
  host.closest('#cd-body')?.scrollTo(0,0)
 }
 const nav=cdPaperTabs(root,['档案字段','时间线','原文编辑','压缩预览'],i=>{
  if(mode===2&&i===2&&rawDraft!==null)return
  return draw(i)
 },-1)
 const body=el(root,'div','archivePage')
 nav.select(initial)
}
// Status parsing stays in cdRenderGraph. Render each record in exactly one card.
async function cdStatusCards(data,prot,env,roles,locations,current){
 const el=cdPaperEl,act=cdPaperAction
 const host=document.getElementById('cd-content')
 host.replaceChildren();host.classList.remove('cd-st-managing')
 const root=el(host,'section','paperGraph'),grid=el(root,'div','grid-2')
 const main=el(grid,'article','card'),map=el(grid,'article','card')
 el(main,'h3','card-title','主角状态')
 const values={当前位置:current,时间:data.archive?.timeAnchor,...prot,...env}
 delete values.地址
 for(const [k,v] of Object.entries(values)){
  if(!v)continue
  const row=el(main,'div','list-row');el(row,'span','',k);el(row,'span',k==='当前位置'?'pill sage':'',v)
 }
 if(main.children.length===1)el(main,'p','card-sub','暂无主角状态')
 el(map,'h3','card-title','旅程地图')
 el(map,'div','routeLine',locations.join(' ── ')||'暂无地点记录')
 el(map,'p','card-sub','已踏足 '+locations.length+' 处地点')
 el(root,'div','group-label','角色状态与好感')
 const cards=el(root,'div','grid-2')
 function check(parent,kind,i){
  const label=el(parent,'label','cd-st-cb-wrap')
  const cb=el(label,'input','cd-st-cb');cb.type='checkbox'
  cb.dataset.kind=kind;cb.dataset.idx=i
 }
 if(!roles.length)el(cards,'article','card',data.archive?.states||'暂无角色状态')
 roles.forEach((r,i)=>{
  const card=el(cards,'article','card'),hd=el(card,'div','card-hd')
  check(hd,'role',i)
  el(hd,'span','av',r.name.slice(0,1));el(hd,'strong','row-main',r.name)
  if(Number.isFinite(r.fav)){
   el(hd,'span','pill sage','好感 '+r.fav)
   el(el(card,'div','relationTrack'),'i','').style.width=Math.min(100,Math.max(0,r.fav))+'%'
  }
  if(Object.keys(r.grid||{}).length){
   for(const [k,v] of Object.entries(r.grid))if(k!=='好感'&&v)el(card,'div','',k+'：'+v)
  }else el(card,'div','',r.text)
 })
 const rel=el(root,'article','card'),hd=el(rel,'div','card-hd')
 el(hd,'h3','card-title','人物关系图')
 const links=cdStudioRelItems(data)
 if(!links.length)el(rel,'p','card-sub','暂无关系记录')
 for(const x of links){
  const row=el(rel,'div','relationLink')
  el(row,'b','',x.ref.from);row.append(' ── ');el(row,'span','pill sage',x.extra||'关联')
  row.append(' ── ');el(row,'b','',x.ref.to)
  if(x.text)el(row,'div','',x.text)
 }
 if(links.length)act(hd,'编辑',async()=>{
  const {body}=cdPaperDrawer('人物关系')
  await cd31Editor(body,'rel','人物关系')
  const box=body.querySelector('.cd31')
  box.open=true;box.querySelector('summary').remove()
 })
 const memo=el(root,'article','card')
 el(memo,'h3','card-title','备忘录（对话时注入 AI）')
 const t=el(memo,'textarea','');t.id='cd-memo-input';t.value=data.memo||''
 act(memo,'保存备忘录',()=>cdSaveMemo(),'btn sm pri')
 const arc=data.archive||{}
 for(const [field,label,kind] of [['tasks','任务','task'],['itemsHold','当前持有','itemhold'],['items','物品变动','itemlog']]){
  if(!arc[field]?.length)continue
  const card=el(root,'article','card')
  el(card,'h3','card-title',label)
  arc[field].forEach((item,i)=>{
   const row=el(card,'div','list-row');check(row,kind,i)
   el(row,'span','row-main',[item.time,item.line||item.desc].filter(Boolean).join(' · '))
  })
 }
 const bar=el(root,'div','cd-st-manage-bar')
 for(const [id,title] of [['manage-btn','批量管理'],['del','删除选中'],['cancel','取消']]){
  const b=el(bar,'button','btn sm',title);b.type='button';b.id='cd-st-'+id
  if(id!=='manage-btn')b.classList.add('cd-st-manage-ops')
 }
 el(bar,'span','cd-st-manage-ops').id='cd-st-sel-num'
}
