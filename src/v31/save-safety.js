// Atomic save-slot edits: read and mutate the same IndexedDB transaction.
function cd31SaveKey(lib,charName){return !charName?'__anon__':charName==='未归类'&&!Object.prototype.hasOwnProperty.call(lib,'未归类')&&Object.prototype.hasOwnProperty.call(lib,'__anon__')?'__anon__':String(charName);}
async function cd31MutateSlots(charName,mutate){
 const db=await cdSaveDB();if(!db)throw Error('无法打开存档库');
 return await new Promise((resolve,reject)=>{
  const tx=db.transaction(_cdSaveStore,'readwrite'),store=tx.objectStore(_cdSaveStore);let failure,result;
  tx.onabort=()=>reject(failure||tx.error||Error('存档事务中止'));tx.onerror=()=>reject(failure||tx.error||Error('存档事务失败'));tx.oncomplete=()=>resolve(result);
  const req=store.get('main');req.onsuccess=()=>{try{
   const lib=req.result===undefined?{}:req.result.v;if(!lib||typeof lib!=='object'||Array.isArray(lib))throw Error('存档库结构异常，已停止写入');
   const key=cd31SaveKey(lib,charName),value=Object.prototype.hasOwnProperty.call(lib,key)?lib[key]:[];
   if(!Array.isArray(value))throw Error('角色存档格式异常，已停止写入');
   const slots=value.slice();result=mutate(slots,store,key);if(result===false)return;
   store.put({k:'main',v:{...lib,[key]:slots}});
  }catch(e){failure=e;tx.abort();}};
 });
}
async function cd31UpdateSaveRecord(charName,id,update){
 return cd31MutateSlots(charName,slots=>{const i=slots.findIndex(r=>r&&r.id===id);if(i<0)throw Error('此存档已变更或删除，请刷新后再试');const fresh={...slots[i]};update(fresh);slots[i]=fresh;return fresh;});
}
async function cd31DeleteSaveRecord(charName,id){
 return cd31MutateSlots(charName,(slots,store,key)=>{const i=slots.findIndex(r=>r&&r.id===id);if(i<0)throw Error('存档已不存在');store.put({k:'lastSlotDelete',v:{key,index:i,record:slots[i]}});slots[i]=null;return true;});
}
async function cd31RestoreDeletedSave(){
 const db=await cdSaveDB();if(!db)throw Error('无法打开存档库');
 return await new Promise((resolve,reject)=>{
  const tx=db.transaction(_cdSaveStore,'readwrite'),store=tx.objectStore(_cdSaveStore);let failure,result;
  tx.onabort=()=>reject(failure||tx.error||Error('恢复事务中止'));tx.onerror=()=>reject(failure||tx.error||Error('恢复事务失败'));tx.oncomplete=()=>resolve(result);
  const backup=store.get('lastSlotDelete');backup.onsuccess=()=>{
   const v=backup.result?.v;if(!v||!v.record){failure=Error('没有最近删除的存档');tx.abort();return;}
   const main=store.get('main');main.onsuccess=()=>{try{
    const lib=main.result===undefined?{}:main.result.v;if(!lib||typeof lib!=='object'||Array.isArray(lib))throw Error('存档库结构异常');
    const original=Object.prototype.hasOwnProperty.call(lib,v.key)?lib[v.key]:[];if(!Array.isArray(original))throw Error('角色存档结构异常');
    if(original.some(r=>r&&r.id===v.record.id))throw Error('同一存档已存在，未覆盖任何资料');
    const slots=original.slice();if(Number.isInteger(v.index)&&v.index>=0&&v.index<slots.length&&!slots[v.index])slots[v.index]=v.record;else slots.push(v.record);
    store.put({k:'main',v:{...lib,[v.key]:slots}});store.delete('lastSlotDelete');result=v.record;
   }catch(e){failure=e;tx.abort();}};
  };
 });
}
async function cd31DeleteSaveAndRefresh(charName,id){
 try{if(await cdSaveDelete(charName,id))await cdSaveGoSlots(charName);}catch(e){toastr.error(e.message||String(e));}
}
