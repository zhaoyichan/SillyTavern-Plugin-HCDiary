const fs=require('fs'),{chromium}=require('playwright'),dir='./';
(async()=>{let b=await chromium.launch({channel:'msedge'});try{let p=await b.newPage();await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({body:'<html><body></body></html>',contentType:'text/html'}):r.abort());await p.goto('http://localhost:7354');p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});await p.addScriptTag({path:process.env.DIARY_JQUERY});await p.evaluate(()=>{window.ctx={chat:Array.from({length:36},(_,i)=>({is_user:!(i%2),name:i%2?'林舟':'我',mes:['我把船票翻了个面。','他看着窗外，雾笛在北码头响起。','明天还会有船吗？','会的。我陪你去。'][i%4]})),chatId:'雾港来信',chatMetadata:{},name1:'我',name2:'林舟',extensionSettings:{},eventSource:{on(){}},eventTypes:{},characters:[],saveChat(){},saveMetadata(){}};window.SillyTavern={getContext:()=>ctx};window.toastr=new Proxy({},{get:()=>()=>{}});window.extension_settings={};window.chat=ctx.chat;window.chat_metadata=ctx.chatMetadata})
await p.addStyleTag({path:"style.css"});await p.addScriptTag({path:dir+'index.js'});await p.evaluate(async()=>{let d=emptyData();d.processedFloors=[0,1,2,3,4,5];d.diaries={'林舟':[{entry:'雾散了',content:'雨停之前，她把伞偏向我这边。',text:'雨停之前，她把伞偏向我这边。',date:'10 月 18 日',message_id:21,title:'旧邮局'}]};Object.assign(d.archive,{mainline:'林舟带来了一封没有署名的信。\n\n我们约好天亮前去北码头。',sideline:'钟表铺的老板认出了邮戳。',states:'林舟右手受伤。',unresolved:'谁寄出了这封信？',locations:['北码头','旧邮局'],items:[{time:'今天',desc:'票'}],tasks:[{line:'等船'}],custom:{天气:[{desc:'雾',time:'今天'}]}});ctx.chatMetadata.extensions={[PLUGIN_ID]:d};await cdOpenPanel()})
await p.waitForTimeout(850);await p.evaluate(async()=>{if(!document.querySelector('#cd-content'))await cdOpenPanel()});await p.waitForTimeout(600);
await p.evaluate(()=>cdOpenPanel());await p.waitForTimeout(450);console.log('visible',await p.locator('#cd-modal-root').isVisible());for(const k of ['home','floors','archive','graph','browse','manage','table','save','phone','vector','inject','prompt','log','help','theatre']){
await p.evaluate(k=>cdSwitchView(k),k);await p.waitForTimeout(160)
console.log(k,await p.evaluate(()=>[document.querySelectorAll('.cd31nav button').length,document.querySelectorAll('.cd31').length,document.querySelector('#cd-content').innerText.length]))
if(k==='home'){for(const width of [1080,380]){await p.setViewportSize({width,height:780});await p.waitForTimeout(300);if(!await p.locator(".cd-sheet").evaluate(el=>el.getBoundingClientRect().right<=innerWidth+1))throw Error("viewport");if(process.env.DIARY_SHOTS)await p.screenshot({path:process.env.DIARY_SHOTS+'/'+width+'.png'})}}if(k==='floors')console.log(await p.evaluate(async()=>{
let buttons=[...document.querySelectorAll('.cd31 button')];let op=async t=>{await buttons.find(x=>x.textContent===t).onclick();return ctx.chat.filter(cdIsHCHidden).length}
return [await op('只保留最近 25 层'),await op('撤销')]}))
if(k==='archive')console.log(await p.evaluate(async()=>{let t=document.querySelector('.cd31 textarea');t.value='真实编辑测试';await [...document.querySelectorAll('.cd31 button')].find(b=>b.textContent==='保存修改').onclick();return [(await cdGetData()).archive.mainline,document.querySelector('[data-arch-key="主线"]')?.value]}))
}
await p.evaluate(async()=>{
 await cdSwitchView('archive')
 const raw=document.querySelector('[data-arch-key="主线"]')
 raw.value='原文改动';raw.dispatchEvent(new Event('input'))
 if(document.querySelector('.cd31 textarea').value!==raw.value)throw Error('raw binding')
 document.querySelector('#cd-arch-rawedit-save').click()
 await new Promise(r=>setTimeout(r,350))
 if((await cdGetData()).archive.mainline!=='原文改动')throw Error('raw save')
 await cdSwitchView('archive')
 const edit=document.querySelector('.cd31')
 for(const [key,val] of [['地点','北站'],['物品','票根'],['任务','上船'],['天气','小雨']]){
  const input=edit.querySelector('textarea[aria-label="'+key+'"]')
  if(!input)throw Error(key)
  input.value=val
 }
 await edit.querySelector('.save31').onclick()
 const saved=(await cdGetData()).archive
 if(saved.locations[0]!=='北站'||saved.items[0].desc!=='票根'||saved.tasks[0].line!=='上船'||saved.custom.天气[0].desc!=='小雨')throw Error('list edit')
 console.log('PASS list edit')
 const file=document.querySelector('.cd31 input[type=file]')
 const dt=new DataTransfer()
 dt.items.add(new File(['【主线】\n测试一\n【支线】\n测试二'],'draft.txt'))
 file.files=dt.files;window.confirm=()=>true
 await file.onchange()
 if(document.querySelector('[data-arch-key="主线"]').value!=='测试一'||document.querySelector('[data-arch-key="支线"]').value!=='测试二')throw Error('TXT')
 console.log('PASS TXT')
 await cdSwitchView('archive')
 const group=document.querySelector('.cd31')
 const find=t=>[...group.querySelectorAll('button')].find(b=>b.textContent===t)
 const search=group.querySelector('input[type=search]')
 search.value='地点';search.oninput()
 await find('全选结果').onclick()
 await find('删除勾选').onclick()
 document.querySelector('#cd-studio-dlg-ok').click()
 await new Promise(r=>setTimeout(r,450))
 if((await cdGetData()).archive.locations.length!==0||cdGetBackups()[0].archive.locations.length!==2)throw Error('delete or backup')
 const other=cdGetBackups().length
 ctx.chatId='其他聊天'
 if(cdGetBackups().length>=other)throw Error('backup scope')
 ctx.chatId='雾港来信'
 const a={A:[{id:'a',chat:[],memory:{}}]}, b={B:[{id:'b',chat:[],memory:{}}]}
 await cdSaveSetLib(a);await cdSaveSetLib(b,a)
 await cdSwitchView('save');await new Promise(r=>setTimeout(r,280))
 window.confirm=()=>true
 await [...document.querySelectorAll('.cd-sv-footbar button')].find(el=>el.textContent==='撤销导入').onclick()
 if(!(await cdSaveGetLib()).A)throw Error('rollback')
 ctx.chat.splice(2,1);await cdOnMessageDeleted(ctx.chat.length)
 if((await cdGetData()).processedFloors.length!==5)throw Error('delete remap')
 const orig=ctx.chatMetadata.extensions[PLUGIN_ID]
 ctx.saveChat=ctx.saveMetadata=async()=>{throw Error('offline')}
 let rejected=false
 try{await cdSaveData({...orig,lastFloor:999})}catch{rejected=true}
 if(!rejected||ctx.chatMetadata.extensions[PLUGIN_ID]!==orig)throw Error('failed save')
 console.log('PASS failure')
 
})
console.log('PASS raw, list, TXT, batch delete, backup scope, IndexedDB rollback, deletion, rejected save')
await p.evaluate(()=>cdRenderSettings());console.log('settings',await p.locator('.cds-gtitle').count())
}finally{await b.close()}})()

