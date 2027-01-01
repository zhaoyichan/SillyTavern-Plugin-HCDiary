// Validate only our distribution format. Never execute archive contents, extract
// to a path supplied by a ZIP, or send a local archive to a Git install route.
const hcPackageFolder='SillyTavern-Plugin-HCDiary'
const hcZipLimit=16*1024*1024
async function cdInspectPackage(file){
  const requireOK=(ok,msg='安装包结构或校验错误')=>{if(!ok)throw Error(msg)}
  requireOK(file&&file.size>=22&&file.size<=hcZipLimit,'ZIP 为空或超过 16 MB')
  const a=new Uint8Array(await file.arrayBuffer()),v=new DataView(a.buffer)
  const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true)
  const decode=new TextDecoder('utf-8',{fatal:true})
  let end=a.length-22
  while(end>=0&&end>=a.length-65557&&u32(end)!==0x06054b50)end--
  requireOK(end>=0&&end+22+u16(end+20)===a.length&&!u32(end+4))
  const count=u16(end+10),base=u32(end+16)
  requireOK(count>0&&count<=64&&u16(end+8)===count&&base+u32(end+12)===end)
  const files=new Map(),seen=new Set()
  let pos=base,total=0,next=0
  function extras(p,n){
    const end=p+n
    while(p<end){
      requireOK(p+4<=end&&[0x5455,0x7875].includes(u16(p)))
      p+=4+u16(p+2)
    }
    requireOK(p===end)
  }
  for(let i=0;i<count;i++){
    requireOK(u32(pos)===0x02014b50&&!u16(pos+34))
    const flags=u16(pos+8),method=u16(pos+10),crc=u32(pos+16),size=u32(pos+20),out=u32(pos+24)
    const n=u16(pos+28),extra=u16(pos+30),comment=u16(pos+32),offset=u32(pos+42)
    const name=decode.decode(a.subarray(pos+46,pos+46+n))
    const type=(u32(pos+38)>>>16)&0xf000
    requireOK(!(flags&~0x80e)&&[0,8].includes(method)&&!comment&&n<=180&&offset===next)
    requireOK(name.startsWith(hcPackageFolder+'/')&&/^[a-zA-Z0-9_./-]+$/.test(name)&&!name.includes('..')&&!name.includes('//')&&!seen.has(name),'非法路径、重复文件或非角色日记安装包')
    seen.add(name)
    const path=name.slice(hcPackageFolder.length+1)
    const dir=name.endsWith('/')
    requireOK(!type||type===(dir?0x4000:0x8000),'禁止链接和特殊文件')
    requireOK(dir?/^(|assets\/|src\/|src\/v31\/|tools\/|tools\/css\/)$/.test(path):
      /^(manifest\.json|index\.js|style\.css|README\.md|DEVELOPMENT\.md|build-v31\.cjs|assets\/charimages\.js|src\/v31\/(design-core|history|host|offline|paper|presentation|save-safety|secondary)\.js|src\/v31\/presentation\.css|tools\/css\/(\.gitignore|package(-lock)?\.json))$/.test(path),'包内含非发行文件')
    requireOK(u32(offset)===0x04034b50&&u16(offset+6)===flags&&u16(offset+8)===method&&u16(offset+26)===n)
    requireOK(a.subarray(offset+30,offset+30+n).every((b,j)=>b===a[pos+46+j]))
    extras(pos+46+n,extra);extras(offset+30+n,u16(offset+28))
    const start=offset+30+n+u16(offset+28)
    next=start+size
    let header=offset+14
    if(flags&8){header=next+(u32(next)===0x08074b50?4:0);next=header+12}
    requireOK(next<=base&&u32(header)===crc&&u32(header+4)===size&&u32(header+8)===out)
    total+=out
    requireOK(total<=24*1024*1024&&out<=10*1024*1024&&(!dir||(!size&&!out)),'解压大小异常')
    const packed=a.subarray(start,start+size)
    let bytes=packed
    if(method===8){
      requireOK(typeof DecompressionStream==='function','该 WebView 不支持安全解压，请使用系统解压工具')
      const reader=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
      bytes=new Uint8Array(out)
      let used=0
      try{
        while(true){
          const {value,done}=await reader.read()
          if(done)break
          requireOK(used+value.length<=out)
          bytes.set(value,used);used+=value.length
        }
      }finally{await reader.cancel()}
      requireOK(used===out)
    }
    requireOK(bytes.length===out&&(_cdCrc32(bytes)>>>0)===crc)
    if(['manifest.json','index.js','style.css'].includes(path))files.set(path,decode.decode(bytes))
    pos+=46+n+extra+comment
  }
  requireOK(pos===end&&next===base&&files.size===3)
  const m=JSON.parse(files.get('manifest.json'))
  requireOK(m.id==='character-diary'&&m.name===m.id&&m.js==='index.js'&&m.css==='style.css'&&m.repository?.url==='https://github.com/zhaoyichan/'+hcPackageFolder,'插件身份不符')
  requireOK(/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(m.version)&&files.get('index.js').includes("const PLUGIN_VERSION = '"+m.version+"'")&&files.get('style.css').includes('--hc-paper-build:v'+m.version+'}'),'清单、脚本或样式版本不一致')
  const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',a))].map(b=>b.toString(16).padStart(2,'0')).join('')
  return {version:m.version,digest}
}
// Optional integration contract, NOT an upstream ST or TT endpoint. The host
// must independently verify a trusted release digest and own rollback on crash.
function cdUpdateHost(){
  const h=SillyTavern.getContext().hcDiaryOfflineUpdater
  return h?.contract===1&&['trusted','stage','commit','rollback'].every(k=>typeof h[k]==='function')?h:null
}
const hcPending='hc-diary.pendingUpdate.v1'
async function cdVerifyRestart(){
  const raw=sessionStorage.getItem(hcPending)
  if(!raw)return
  const h=cdUpdateHost()
  try{
    const pending=JSON.parse(raw)
    if(!h)throw Error('宿主未提供更新核验')
    const ok=pending.version===PLUGIN_VERSION&&getComputedStyle(document.getElementById(MODAL_ID)).getPropertyValue('--hc-paper-build').trim()==='v'+PLUGIN_VERSION
    if(!ok||await h.commit(pending)!==true){
      if(await h.rollback(pending)!==true)throw Error('回滚未确认')
      sessionStorage.removeItem(hcPending);toastr.error('更新未生效，宿主已回滚，请重启');return
    }
    sessionStorage.removeItem(hcPending);toastr.success('已核实角色日记 v'+PLUGIN_VERSION)
  }catch(e){toastr.error('更新未确认，请在宿主检查版本及备份')}
}
function cdOfflineMount(){
  const node=document.getElementById('cd-upd-status')
  if(!node)return
  const panel=document.createElement('div');node.after(panel);panel.className='cds-hint'
  const input=cd31Node(panel,'input');input.type='file';input.accept='.zip';input.hidden=true;input.id='hc-zip'
  const choose=cd31Button(panel,'手动更新：导入 ZIP',()=>input.click());choose.className='cd-btn-secondary'
  const status=cd31Node(panel,'div');status.setAttribute('role','status');status.style.cssText='white-space:normal;overflow-wrap:anywhere;margin-top:6px'
  const hint='当前宿主不支持应用内安全覆盖。核对来源与哈希后，请退出酒馆，备份并替换原扩展目录，保留 .git 和数据。'
  status.textContent=cdUpdateHost()?'请选择可信的角色日记安装包。':hint
  input.onchange=async()=>{
    const file=input.files?.[0];input.value=''
    if(!file)return
    choose.disabled=true
    try{
      status.textContent='正在本地检查…'
      const meta=await cdInspectPackage(file)
      const h=cdUpdateHost()
      status.textContent='包版本 '+meta.version+' · SHA-256 '+meta.digest+'。'
      if(cdCmpVer(meta.version,PLUGIN_VERSION)<=0){status.textContent+='非更新版本，未安装。';return}
      if(!h){status.textContent+=hint;return}
      if(await h.trusted(meta)!==true)throw Error('宿主未确认安装包来源')
      if(!await cdPaperConfirm('升级到 v'+meta.version+'？宿主将备份代码并重载，保留设置与聊天。')){status.textContent+='已取消';return}
      let staged=false
      try{
        if(await h.stage(file,meta)!==true)throw Error('宿主未接受事务安装')
        staged=true
        sessionStorage.setItem(hcPending,JSON.stringify(meta))
        status.textContent='等待重新加载验证版本'
        location.reload()
      }catch(e){
        if(staged&&await h.rollback(meta)!==true)throw Error('回滚未确认，请检查宿主备份')
        throw e
      }
    }catch(e){status.textContent='未确认安装：'+String(e.message||e)}
    finally{choose.disabled=false}
  }
}
