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
 const keys=Object.keys(cdPaperPages)
 const list=mode==='more'?keys.slice(9,16):mode==='system'?['log','export','clear','help','changelog','settings']:keys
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
async function cdPaperHome(autoSum,pendingFloors,edit){
 const host=document.getElementById('cd-content')
 const previous=cd31Node(document.createDocumentFragment(),'details')
 previous.className='paperExtras card';previous.open=edit
 cd31Node(previous,'summary','自定义概览与工具')
 previous.append(...host.childNodes)
 const panel=cd31Node(host,'div');panel.className='paperHome'
 host.append(previous)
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
    host.dataset.reading='edit';lift(editor);host.scrollTop=0
   })
  }
  const fav=cd31Node(host,'div');fav.className='paperFav'
  function show(mode){
   host.dataset.reading=mode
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
 if(tab==='arc'){
  const raw=host.querySelector('.cd-arch-rawedit')
  add('剧情档案',()=>{editor.open=false;host.append(editor,raw)})
  add('时间线',()=>cdSwitchView('timeline'))
  add('原文编辑',()=>{lift(raw);raw.querySelector('details').open=true})
  add('压缩预览',()=>cdPaperCompressionInfo(raw))
  host.append(editor)
  cdPaperPlot(host,bar,editor)
 }
 if(tab==='rel'){
  const grid=cd31Node(host,'div');grid.className='grid-2 paperStatus'
  for(const el of host.querySelectorAll('.cd-st-prob,.cd-st-map,.cd-st-tasks,.cd-st-memo'))grid.append(el)
  lift(grid);add('状态与关系',()=>lift(grid))
 }
 if(tab==='card'||tab==='snap'){
  host.append(editor);add(tab==='card'?'数据管理':'当前表格',()=>{editor.open=false;host.append(editor)})
 }
 if(tab!=='diary'||!host.querySelector('.paperPeople'))add('编辑与批量管理',()=>{if(tab==='diary')host.dataset.reading='edit';lift(editor)})
}
function cdPaperSlots(groups){
 const host=document.getElementById('cd-content'),grid=host.querySelector('.cd-sv-grid')
 if(!grid||!groups.length)return
 const wrapper=cd31Node(host,'details')
 cd31Node(wrapper,'summary','按角色管理存档与感言')
 wrapper.append(grid)
 const bar=cd31Node(host,'div');bar.className='seg-bar paperTabs'
 const list=cd31Node(host,'div')
 host.prepend(bar,host.querySelector('.cd-sv-top'),list)
 function draw(filter){
  list.replaceChildren()
  Array.from(bar.children).forEach((b,i)=>b.classList.toggle('active',i===filter+1))
  groups.forEach(({charName,slots},index)=>{
   if(filter>=0&&filter!==index)return
   slots.forEach((rec,i)=>{
    if(!rec)return
    const card=cd31Node(list,'article');card.className='card paperSlot'
    cd31Node(card,'small',(rec.star?'★ ':'')+'SLOT '+String(i+1).padStart(2,'0')+' · '+charName)
    cd31Node(card,'div',rec.note||rec.chapterTitle||rec.chatFile||'未命名存档').className='card-title'
    cd31Node(card,'p',[rec.time,rec.chatFile,rec.floorCount!=null?rec.floorCount+' 层':''].filter(Boolean).join(' · ')).className='card-sub'
    const actions=cd31Node(card,'div');actions.className='toolbar'
    for(const [label,fn] of [['预览与读档',cdSaveLoadById],['改名',cdSaveAskRename],['感言',cdSaveShowMemo],[rec.star?'取消置顶':'置顶',cdSaveToggleStar]]){
     cd31Button(actions,label,()=>fn(rec.id,charName)).className='btn xs'+(fn===cdSaveLoadById?' pri':'')
    }
    cd31Button(actions,'管理',()=>cdSaveGoSlots(charName)).className='btn xs'
   })
  })
 }
 ;['全部',...groups.map(g=>g.charName)].forEach((name,i)=>cd31Button(bar,name,()=>draw(i-1)).className='seg-btn')
 draw(-1)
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
function cdPaperPlot(host,bar,editor){
 const head=host.querySelector('.cd-arc-v6-top')
 const tools=cd31Node(host,'div');tools.className='toolbar paperPlot'
 const search=cd31Node(tools,'input');search.type='search';search.placeholder='搜索并定位字段或内容…'
 const groups=[...host.querySelectorAll('.cd-arc-v6-group')]
 if(groups.length)groups[0].open=true
 function locate(){
  const q=search.value.trim().toLowerCase()
  let found=0
  for(const el of groups){
   el.hidden=!!q&&!el.textContent.toLowerCase().includes(q)
   if(!el.hidden){el.open=!!q||found===0;found++}
  }
  result.textContent=q?found+' 项':''
 }
 search.oninput=locate
 const result=cd31Node(tools,'small')
 cd31Button(tools,'定位',locate).className='btn sm'
 cd31Button(tools,'复制',()=>host.querySelector('#cd-arch-copy-all')?.click()).className='btn sm'
 cd31Button(tools,'导入',()=>editor.querySelector('input[type=file]')?.click()).className='btn sm'
 cd31Button(tools,'压缩',cdPaperCompress).className='btn sm'
 bar.after(...[head,tools,...groups].filter(Boolean))
}
