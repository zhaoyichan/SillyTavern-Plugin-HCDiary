const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const read=(dir)=>fs.readFileSync(path.join(__dirname,dir,'index.js'),'utf8').split(/\r?\n/)
const diary=read('.')
const run=(src,ranges,env)=>{
 const names=ranges.length===3?['cdSaveGetLib','cdSaveSetLib','cdSaveGetSlots','cdSaveSetSlots','_cdLE16','_cdLE32','_cdCrc32','_cdZipHeader','_cdW16','_cdW32','cdMakeSaveZip','cdReadSaveZip','cdSaveImportFile']:['cdAngleBlocks','cdCollectScanLatest','cdExtractCollectFromMes','cdCollectIntoArchive','cdHideRecordedKeepNewest']
 for(const n of names){
 const i=src.findIndex(l=>l.startsWith('function '+n+'(')||l.startsWith('async function '+n+'('))
 if(i<0)throw Error(n)
 const j=src[i].endsWith('}')?i:src.indexOf('}',i)
 vm.runInNewContext(src.slice(i,j+1).join('\n'),env)
 }
}
function check(name,ok,detail){console.log(ok?'PASS':'FAIL',name,JSON.stringify(detail));if(!ok)process.exitCode=1}
const noop=()=>{}
async function saves(){
 let lib,task,err=false,notice
 const env={confirm:()=>true,TextDecoder,TextEncoder,Blob,_cdSaveStore:'s',cdRenderSave:noop,toastr:{success:m=>notice=m,error:m=>notice=m},
 FileReader:class{readAsArrayBuffer(f){this.result=f;task=this.onload()}},
 cdSaveDB:async()=>({transaction(){let tx={objectStore:()=>({
 get(){let r={result:{v:structuredClone(lib)}};queueMicrotask(()=>err?r.onerror():r.onsuccess());return r},
 put(o){lib=structuredClone(o.v);queueMicrotask(()=>tx.oncomplete())}
 })};return tx}})}
 run(diary,[[27058,27087],[27103,27115],[27267,27373]],env)
 const zip=await env.cdMakeSaveZip({A:[{id:'s1',chat:[],memory:{}}]}).arrayBuffer()
 for(const [name,f] of [['正常 ZIP',zip],['截断 ZIP',zip.slice(0,12)],['生图配置 JSON',Buffer.from('{"__app":"nai-art-workbench","settings":{}}')],['JSON null',Buffer.from('null')]]){
 lib={B:[{id:'s2'}]};notice=''
 await env.cdSaveImportFile(f);await task
 check(name,name==='正常 ZIP'?lib.A?.[0]?.id==='s1':!!lib.B,{lib,notice})
 }
 lib={B:[{id:'s2'}]};err=true
 try{await env.cdSaveSetSlots('A',[{id:'s3'}])}catch{}
 check('读取失败后保留 B',!!lib.B,lib)
}
async function collect(){
 const chat=[{mes:'<state id="1">[A]x</state>'}],data={}
 let hidden=[]
 const e={SillyTavern:{getContext:()=>({chat})},cdAddLog:noop,cdGetData:()=>data,cdIsHCHidden:()=>false,cdNativeHideSet:(ctx,ids)=>{hidden=ids;return {count:ids.length}},toastr:{success:noop,info:noop}}
 run(diary,[[2388,2428],[2993,3024],[3062,3138],[7241,7277]],e)
 const scan=e.cdCollectScanLatest(),value=e.cdExtractCollectFromMes(chat[0].mes,scan.tags,scan.boxes)
 check('属性标签',value==='【A】x',{scan,value})
 chat[0].mes='<state>[A]x</state><state>[B]y</state>'
 const fields=e.cdCollectScanLatest().boxes
 check('同名标签',fields.includes('B'),fields)
 const args={collectTags:[],collectTag:'state',collectBoxes:['A']}
 const preview=e.cdExtractCollectFromMes(chat[0].mes,[],['A']),actual=(await e.cdCollectIntoArchive(chat,{},args)).text
 check('取消全部标签',preview===actual,{preview,actual})
 chat.push({mes:'无摘要'},{mes:'最新保留'})
 const windowFloors=chat.slice(0,2).map((m,message_id)=>({...m,message_id}))
 const res=await e.cdCollectIntoArchive(windowFloors,data,{...args,collectTags:['state']})
 // 单独运行原批次标记逻辑及隐藏函数，不启动整个酒馆。
 if(res.ok)vm.runInNewContext(diary.slice(diary.findIndex(x=>x.includes('const _batchIds =')),diary.findIndex(x=>x.includes('const _batchIds ='))+13).join('\n')+'\n}',{windowFloors,data,_collectMode:true,collectedIds:res.ids})
 await e.cdHideRecordedKeepNewest(1)
 check('仅隐藏成功采集的楼层',hidden.length===1&&hidden[0]===0,{data,hidden})
}

;(async()=>{await collect();await saves()})()
