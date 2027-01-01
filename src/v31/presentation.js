// Presentation enhancement for the real host views; do not replace original controls/data.
function cd31SectionNav(host, groups, options={}) {
  if(!host||!groups.length) return null;
  const old=host.querySelector(':scope > .cd31sections');
  if(old) return old;
  const nav=document.createElement('nav');nav.className='cd31sections';nav.setAttribute('aria-label',options.label||'功能导航');
  const head=cd31Node(nav,'div');head.className='cd31sectionhead';cd31Node(head,'b',options.title||'快速定位');
  const list=cd31Node(nav,'div');list.className='cd31sectionitems';
  const items=[];
  const apply=(key,scroll=true)=>{
    for(const {key:k,target,button} of items){button.setAttribute('aria-pressed',String(k===key));if(options.filter)target.classList.toggle('cd31section-hidden',key!=='all'&&k!==key);}
    if(options.filter&&key==='all')for(const {target} of items)target.classList.remove('cd31section-hidden');
    nav.dataset.selected=key;
    if(scroll&&key!=='all'){const item=items.find(x=>x.key===key);if(item)item.target.scrollIntoView({block:'start',behavior:'auto'});}
  };
  if(options.filter){const a=cd31Button(list,'全部',()=>apply('all',false));a.className='cd31sectionall';a.setAttribute('aria-pressed','true');nav._cd31Select=key=>{a.setAttribute('aria-pressed',String(key==='all'));apply(key,false);};}
  const unique=new Set();
  for(const group of groups){if(!group.target||unique.has(group.target))continue;unique.add(group.target);const key=String(group.key);const b=cd31Button(list,group.label,()=>{if(options.filter){nav._cd31Select(key);group.target.scrollIntoView({block:'start',behavior:'auto'});}else apply(key,true);});b.setAttribute('aria-pressed','false');items.push({...group,key,button:b});}
  if(options.search){const search=document.createElement('input');search.type='search';search.placeholder='查找设置分组或项目';search.setAttribute('aria-label',search.placeholder);head.append(search);const note=cd31Node(nav,'small','');note.className='cd31sectionresult';search.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase();let count=0;for(const x of items){const found=!q||((x.label+' '+x.target.textContent).toLocaleLowerCase().includes(q));x.button.hidden=!found;if(found)count++;}note.textContent=q?(count?'找到 '+count+' 个分组':'没有匹配项，试试其他关键词。'):'';});}
  host.insertBefore(nav,options.before||host.firstChild);
  return nav;
}
// Named interface presets use the existing extension settings store. The active
// endpoint stays in the original source/endpoints fields consumed by the API.
function cdPaperApiPresets(api,sourceBody,grid) {
 const el=cdPaperEl, act=cdPaperAction;
 const sources=['tavern','openai','claude','gemini'];
 const sourceNames={tavern:'酒馆直连',openai:'OpenAI',claude:'Claude',gemini:'Gemini'};
 const current=()=>{
  const s=cdGetSettings(), source=sources.includes(s.source)?s.source:'tavern';
  const ep=source==='tavern'?{}:(s.endpoints?.[source]||{});
  return {id:'',name:'当前接口（'+sourceNames[source]+'）',group:'默认',source,url:ep.url||'',model:ep.model||'',key:ep.key||''};
 };
 const list=()=>Array.isArray(cdGetSettings().paperApiPresets)?cdGetSettings().paperApiPresets.filter(x=>x&&typeof x.id==='string'&&sources.includes(x.source)):[];
 const active=()=>list().find(x=>x.id===cdGetSettings().paperApiPresetId)||current();
 const capture=()=>{
  const source=sources.includes(window._cdEditSource)?window._cdEditSource:current().source;
  const v=id=>api.querySelector('#cd-s-'+id)?.value||'';
  return {...active(),source,url:source==='tavern'?'':v('url'),model:source==='tavern'?'':v('model'),key:source==='tavern'?'':v('key')};
 };
 const save=(entry,select=true)=>{
  const items=list().filter(x=>x.id!==entry.id);
  items.push(entry);
  return cdSaveSettings({paperApiPresets:items,paperApiPresetId:select?entry.id:cdGetSettings().paperApiPresetId});
 };
 const id=()=>globalThis.crypto?.randomUUID?.()||('preset-'+Date.now()+'-'+Math.random().toString(36).slice(2));
 const row=el(api,'div','paperPresetHeader'), groupBadge=el(row,'span','pill sage');
 const title=api.querySelector('h3');title.textContent='当前接口预设';
 title.after(row);
 el(row,'span','card-sub','按分组保存接口，选择后直接生效。');
 const chips=el(api,'div','chip-group paperPresetChips');
 row.after(chips);
 const names=el(api,'div','grid-2 paperEndpoint paperPresetNames');chips.after(names);
 const nLabel=el(names,'label','','预设名称'), name=el(nLabel,'input','paperInput');name.setAttribute('aria-label','预设名称');
 const gLabel=el(names,'label','','分组标签'), group=el(gLabel,'input','paperInput');group.setAttribute('aria-label','分组标签');
 const follow=el(api,'div','paperTavernCurrent');
 const fl=el(follow,'div','paperEndpoint');el(fl,'label','','接口地址 (Endpoint)');el(fl,'div','paperPresetReadOnly','跟随酒馆当前连接');el(fl,'label','','模型名称 (Model)');el(fl,'div','paperPresetReadOnly','跟随酒馆当前模型');
 sourceBody.before(follow);
 const syncSource=()=>{follow.hidden=window._cdEditSource!=='tavern';};
 const holder=el(api,'div','toolbar paperPresetActions');
 const cssSource=api.querySelector('.paperSources');if(cssSource)names.after(cssSource);
 const named=()=>({...capture(),name:name.value.trim()||'未命名预设',group:group.value.trim()||'默认'});
 const refresh=()=>{
  const a=active();
  name.value=a.name;group.value=a.group;groupBadge.textContent=a.group;syncSource();
  chips.replaceChildren();
  const entries=a.id?list():[a,...list()];
  for(const item of entries){
   const b=act(chips,'['+item.group+'] '+item.name,async()=>{
    if(item.id===active().id)return;
    const settings=cdGetSettings(), endpoints={...(settings.endpoints||{})};
    if(item.source!=='tavern')endpoints[item.source]={url:item.url||'',model:item.model||'',key:item.key||''};
    await cdSaveSettings({paperApiPresetId:item.id,source:item.source,endpoints});
    cdRenderSettings();
   },'chip');
   b.classList.toggle('on',a.id===item.id);b.setAttribute('aria-pressed',String(a.id===item.id));
  }
  remove.hidden=!a.id;
 };
 const add=act(row,'＋ 存为新预设',async()=>{
  const a=named(), result=await cdPaperForm('新的接口预设','保存当前配置，不会发起模型请求。',[['预设名称',a.name],['分组标签',a.group]],'保存');
  if(!result||!api.isConnected)return;
  await save({...a,id:id(),name:result[0].trim()||'未命名预设',group:result[1].trim()||'默认'});
  refresh();
 },'btn sm pri');
 const persistName=async()=>{
  const a=named();if(!a.id)a.id=id();await save(a);if(api.isConnected)refresh();
 };
 const persistTyping=()=>{
  const a=named();if(!a.id)a.id=id();save(a);groupBadge.textContent=a.group;
  const chip=chips.querySelector('[aria-pressed=true]');if(chip)chip.textContent='['+a.group+'] '+a.name;
 };
 name.addEventListener('input',persistTyping);group.addEventListener('input',persistTyping);
 name.addEventListener('change',persistName);group.addEventListener('change',persistName);
 act(holder,'保存当前预设',persistName,'btn sm pri');
 act(holder,'测试连接',async()=>cdTestApiProbe(),'btn sm');
 const remove=act(holder,'删除预设',async()=>{
  const a=active();if(!a.id||!(await cdPaperConfirm('删除此预设？当前接口仍保持不变。'))||!api.isConnected)return;
  await cdSaveSettings({paperApiPresets:list().filter(x=>x.id!==a.id),paperApiPresetId:''});refresh();
 },'btn sm danger');
 // Keep active named entry in sync with the original endpoint form. Do not
 // create presets automatically or touch credentials on merely opening settings.
 const syncEndpoint=ev=>{
  if(!['cd-s-url','cd-s-model','cd-s-key'].includes(ev.target.id))return;
  const a=active();if(a.id)save({...capture(),name:a.name,group:a.group});
 };
 api.addEventListener('input',syncEndpoint);api.addEventListener('change',syncEndpoint);
 api.addEventListener('click',ev=>{
  if(!ev.target.closest('.cd-s-src-btn'))return;
  setTimeout(()=>{if(!api.isConnected)return;syncSource();const a=active();if(a.id)save({...capture(),name:a.name,group:a.group});else refresh()},0);
 });
 refresh();
}
function cd31SettingsNav(){
 const p=document.getElementById('cd-settings-panel')
 if(!p||p.querySelector('.cd31sections'))return
 const cards=[...p.querySelectorAll('.cds-card.cds-sec[data-cds]')]
 const by=key=>cards.find(c=>c.dataset.cds===key)
 const advanced=by('advanced'),collect=by('collect'),generate=by('generate')
 const el=cdPaperEl,act=cdPaperAction
 // Move the actual controls. Never duplicate API inputs or their credentials.
 const api=advanced.querySelector('[data-cds="api"]')
 const details=api.querySelector('details')
 const sources=details.querySelector('.cd-s-src-btn').parentElement
 const sourceBody=details.querySelector('#cd-custom-api')
 api.replaceChildren()
 el(api,'h3','card-title','当前接口')
 el(api,'p','card-sub','选择来源后使用该来源已保存的接口地址和模型。')
 sources.className='paperSources';api.append(sources,sourceBody)
 const grid=el(sourceBody,'div','grid-2 paperEndpoint')
 for(const id of ['url','model','key']){
  const input=p.querySelector('#cd-s-'+id),row=input.closest('.cds-row')
  const label=el(grid,'label','',row.querySelector('.cds-lab').textContent)
  label.append(input);row.remove()
 }
 sourceBody.prepend(grid)
 cdPaperApiPresets(api,sourceBody,grid)
 const extra=el(advanced,'details','paperAdvanced')
 el(extra,'summary','','过滤与高级处理')
 for(const block of [...advanced.children])if(![api,extra].includes(block)&&!block.matches('.cds-sec-head'))extra.append(block)
 advanced.querySelector('.cds-gtitle').textContent='模型接口与分组预设'
 advanced.querySelector('.cds-gsub')?.remove()
 const mode=p.querySelector('#cd-s-process-mode'),diary=p.querySelector('#cd-s-diary')
 const picker=el(collect,'div','paperModes')
 mode.closest('.cds-row').replaceWith(picker)
 mode.hidden=true;picker.append(mode)
 collect.querySelector('.cds-gtitle').textContent='工作模式选择'
 collect.querySelector('.cds-gsub')?.remove()
 const sync=()=>{
  const index=mode.value==='collect'?(diary.checked?2:0):1
  Array.from(picker.querySelectorAll('button')).forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
 }
 for(const [i,[name,txt]] of [['正文采集模式','只抓标签，关闭日记生成'],['AI 总结模式','按生成开关调用模型'],['混合模式','采集档案并开启 AI 日记']].entries()){
  const b=act(picker,'',()=>{
   mode.value=i===1?'summary':'collect'
   if(i!==1)diary.checked=i===2
   mode.dispatchEvent(new Event('change',{bubbles:true}));sync()
  },'btn')
  el(b,'b','',name);el(b,'small','',txt)
 }
 diary.addEventListener('change',sync);mode.addEventListener('change',sync);sync()
 const options=el(generate,'details','paperAdvanced')
 el(options,'summary','','档案页展示字段')
 el(options,'p','card-sub','只控制档案页的展示，不删除记录或修改模型采集范围。')
 const labels=['主线','支线','重要状态变化','未解决事项','时间锚点','地点','物品与持有','任务','自定义追踪项']
 const controls=labels.map((name,i)=>{
  const label=el(options,'label','list-row'),b=el(label,'input','')
  b.type='checkbox';b.checked=i===0||!!cdGetSettings().archiveDisplay?.[i];b.disabled=i===0
  label.append(name)
  b.onchange=()=>cdSaveSettings({archiveDisplay:controls.map(n=>n.checked)})
  return b
 })
 const order=[advanced,collect,generate,by('runtime'),by('inject'),by('hidefloor'),...cards.filter(c=>!['advanced','collect','generate','runtime','inject','hidefloor','basic'].includes(c.dataset.cds)),by('basic')]
 const anchor=document.createComment('settings')
 cards[0].before(anchor)
 const groups=order.map((c,i)=>{
  anchor.before(c)
  c.classList.add('card')
  c.querySelector('.cds-no').textContent=(i+1)+'.'
  return {key:c.dataset.cds,label:c.querySelector('.cds-gtitle').textContent,target:c}
 })
 anchor.remove()
 const nav=cd31SectionNav(p,groups,{title:'设置',label:'设置导航',filter:true,search:true,before:advanced})
 const links=nav.querySelector('.cd31sectionitems'),search=nav.querySelector('input')
 const more=el(nav,'details','paperSettingsLinks')
 el(more,'summary','','分组');more.append(links)
 search.addEventListener('input',()=>{more.open=!!search.value})
 nav.querySelector('.cd31sectionall')?.addEventListener('click',()=>nav._cd31Select('all'))
}
function cd31RevealSetting(key){const nav=document.querySelector('#cd-settings-panel > .cd31sections');nav?._cd31Select?.(key||'all');}
function cd31PhoneNav(settings){
 const host=document.querySelector('#cd-content .cdp-wall-content'); if(!host)return;
 const tabs=cd31Node(host,'nav');tabs.className='paperTabs seg-bar';host.prepend(tabs)
 const assistant=host.closest('.cdp-wrap').querySelector('.cdp-assist-row')
 if(assistant)tabs.after(assistant)
 const chats=host.querySelector('#cdpChatSec')||cd31Node(host,'p','尚无会话。可在联系人页选择角色发起私聊。')
 const sections=[chats,host.querySelector('#cdpCharSec'),host.querySelector('#cdpPsyRow')]
 const prefs=cdPaperEl(host,'section','paperPhonePrefs')
 sections.push(prefs)
 if(sections[1])cdPaperAction(sections[1],'新建群聊',()=>window.cdPhoneStartGroup(),'btn sm pri').classList.add('newGroup')
 if(sections[2])cdPaperAction(sections[2],'大师工具',()=>window.cdPhonePsycho())
 tabs.after(...sections.filter(Boolean))
 if(assistant)tabs.after(assistant)
 function select(i){
  if(i===3)settings(prefs)
  sections.forEach((el,n)=>el?.classList.toggle('paperHidden',i!==n))
  assistant?.classList.toggle('paperHidden',i!==0)
  Array.from(tabs.children).forEach((el,n)=>el.classList.toggle('active',i===n))
 }
 ;['消息','联系人','心理大师','设置'].forEach((label,i)=>{
  cd31Button(tabs,label,()=>select(i)).className='seg-btn'
 })
 select(0)
}
function cd31BindHistoryButton(head,load){
 if(!head)return;
 head.setAttribute('role','button');head.tabIndex=0;head.setAttribute('aria-label','加载更早的历史消息');
 head.style.cursor='pointer';head.style.pointerEvents='auto';
 head.onclick=(ev)=>{ev.preventDefault();load();};head.onkeydown=(ev)=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();load();}};
}
function cd31VectorNav(...counts){cdPaperVector(...counts)}
function cd31RitualNav(){
 const host=document.getElementById('cd-content');if(!host)return;
 const mods=[...host.querySelectorAll('.cd-rit-mod')];if(!mods.length)return;
 const nav=cd31SectionNav(host,mods.map((target,i)=>({key:'r'+i,label:target.querySelector('.cd-rit-name,.cd-rit-title,.cd-rit-hd b')?.textContent.trim()||('符契 '+(i+1)),target})),{title:'仪式模块'});

 if(nav){const small=cd31Node(nav,'small',mods.length+' 个模块 · 点击定位，原版开关和注入档位不变');small.className='cd31sectionresult';}
}
function cd31SavePreview(rec,charName){
 const host=document.getElementById('cd-modal-root');if(!host||!rec)return;
 document.getElementById('cd31-save-drawer')?.remove();
 const mask=cd31Node(host,'div');mask.id='cd31-save-drawer';mask.className='cd31drawer-mask';
 const drawer=cd31Node(mask,'section');drawer.className='cd31drawer';drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.setAttribute('aria-labelledby','cd31-save-drawer-title');
 const top=cd31Node(drawer,'div');top.className='cd31drawerhead';
 const heading=cd31Node(top,'h2','存档预览');heading.id='cd31-save-drawer-title';
 const close=cd31Button(top,'关闭',()=>mask.remove());close.setAttribute('aria-label','关闭存档预览');
 cd31Node(drawer,'small','原聊天不受影响 · 读档将新建聊天');
 cd31Node(drawer,'h3',String(rec.note||'未命名'));
 const dl=cd31Node(drawer,'dl');for(const [k,v] of [['角色',charName||rec.charName||'未归类'],['存档时间',rec.time||'未记录'],['原聊天楼层',Number.isFinite(rec.floorCount)?rec.floorCount:'未记录'],['实际保留消息',Array.isArray(rec.chat)?rec.chat.length:0],['章回',rec.chapterTitle||'未记录'],['来源',rec.chatFile||'未记录']]){cd31Node(dl,'dt',k);cd31Node(dl,'dd',String(v));}
 const text=rec.memory?.archive?.mainline||rec.cover||'';if(text){cd31Node(drawer,'b','剧情摘要');const p=cd31Node(drawer,'p',String(text).slice(0,600));p.className='cd31previewtext';}
 const chat=Array.isArray(rec.chat)?rec.chat.slice(-4):[];if(chat.length){cd31Node(drawer,'b','最近保留的消息');const list=cd31Node(drawer,'div');list.className='cd31previewchat';for(const row of chat){if(!row)continue;const article=cd31Node(list,'article');cd31Node(article,'small',String(row.name||'未命名'));cd31Node(article,'p',String(row.mes||'').slice(0,400));}}
 const actions=cd31Node(drawer,'div');actions.className='cd31draweractions';cd31Button(actions,'查看感言',()=>{mask.remove();return cdSaveShowMemo(rec.id,charName);});cd31Button(actions,'继续读档',()=>{mask.remove();cdSaveConfirmLoad(rec);}).className='cd31primary';
 mask.addEventListener('click',e=>{if(e.target===mask)mask.remove();});mask.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();mask.remove();}});close.focus();
}
function cd31SaveSetAccessible(){
 const host=document.getElementById('cd-content');if(!host)return;
 const rows=host.querySelectorAll('.cd-sv-card[data-cd31-save],.cd-sv-slot[data-cd31-save],.cd-sv-back[onclick],.cd-sv-slot-thumb[data-cd31-save]');
 for(const row of rows){row.tabIndex=0;row.setAttribute('role','button');row.addEventListener('keydown',e=>{if(e.target===row&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();row.click();}});}
 for(const btn of host.querySelectorAll('[data-cd31-save]')){
  btn.addEventListener('click',async e=>{e.stopPropagation();const {cd31Save:act,roleName:role,slotId:id}=btn.dataset;
   try{
    if(act==='slots')await cdSaveGoSlots(role);
    if(act==='new')cdSaveNewIn(role);
    if(act==='preview')await cdSaveLoadById(id,role);
    if(act==='memo')await cdSaveShowMemo(id,role);
    if(act==='rename')await cdSaveAskRename(id,role);
    if(act==='star')await cdSaveToggleStar(id,role);
    if(act==='delete')await cd31DeleteSaveAndRefresh(role,id);
   }catch(err){toastr.error(err.message||String(err));}
  });
 }
}