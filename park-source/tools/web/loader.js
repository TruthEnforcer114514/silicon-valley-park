function bootOnline(manifest){
'use strict'
const el=id=>document.getElementById(id)
const boot=el('boot23'),status=el('loading23'),panel=el('netWait'),body=document.body
const hint=panel.querySelector('span'),label=panel.querySelector('b')
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const retry=document.createElement('button')
retry.className='retry';retry.type='button';retry.textContent='↵ 重试'
const progress=boot.querySelector('i')
const firstList=[...manifest.intro,...manifest.first],restList=manifest.rest
const total=list=>list.reduce((s,r)=>s+r.bytes,0)
const firstSize=total(firstList),secondSize=total(restList)
const text=new TextDecoder('utf-8',{fatal:true})
const earlyHash=/^#(?:s0[1-6]|fight5|learn20|tea[01]|drive)$/
const jump=!!location.hash||/[?&](?:exit|still)(?:=|&|$)/.test(location.search)
const deep=jump&&!earlyHash.test(location.hash)&&!/[?&]still(?:=|&|$)/.test(location.search)
const shell=new Map(),pages=new Map(),audio=new Map(),voices=new Map(),missed=new Set()
let mounted=false,shown=false,firstReady=false,secondReady=false,atTitle=false,edge=false
// 下载流按首段和后段划分。内存按活动区域管理，重来时直接复用已下载的压缩文件。
const RIVER=1,ALLEY=2
let demand=0,warm=0,downloaded=false,primed=false,preparing=false,failed=null,busy=false,repaint=null,milestone=false
let firstBytes=0,secondBytes=0,lastUI='',booting=true,initError=false
const url=new URL('.',location.href)
for(const x of [...firstList,...restList]){x.got=0;x.ok=false}
for(const line of [progress,panel.querySelector('.track')]){
 line.setAttribute('role','progressbar')
 line.setAttribute('aria-label','载入进度')
 line.setAttribute('aria-valuemin','0');line.setAttribute('aria-valuemax','100')
}
function draw(){
 const bootingLate=deep&&firstReady&&!shown
 const partB=bootingLate||edge
 const size=partB?secondSize:firstSize,got=partB?secondBytes:firstBytes
 const ready=partB?secondReady:firstReady
 const pct=ready?100:Math.min(99,Math.floor(100*got/size))
 const problem=failed&&failed.late===partB
 const pop=shown&&!ready&&(atTitle||edge)
 const key=[shown,pop,pct,partB,!!problem,ready,milestone,got===size,initError].join('/')
 if(lastUI===key)return
 lastUI=key
 body.toggleAttribute('data-pending',!firstReady)
 body.toggleAttribute('data-fence',!!(edge&&!secondReady))
 panel.toggleAttribute('data-gate',edge)
 panel.hidden=!pop
 const message=problem?'连接中断':(got===size&&!ready||milestone&&!shown&&ready)?'准备中':partB?'载入下一幕':'正在载入'
 label.textContent='❯ '+message
 hint.textContent=pct+'%'
 if(!initError)status.textContent=message+'  '+pct+'%'
 for(const wrapper of [boot,panel]){
  wrapper.style.setProperty('--fill',String(pct/100))
  wrapper.querySelector('[role=progressbar]').setAttribute('aria-valuenow',String(pct))
 }
 if(problem&&(!shown||pop)&&!initError){
   const parent=shown?panel:boot.querySelector('section')
   if(retry.parentNode!==parent)parent.append(retry)
 }else retry.remove()
}
function note(row,amount,late){
 const diff=amount-row.got
 row.got=amount
 if(late)secondBytes+=diff
 else firstBytes+=diff
 if(!late||edge||booting)draw()
}
function panic(detail,error){
 if(initError)return
 initError=true
 console.error('加载异常',error)
 retry.remove();panel.hidden=true;boot.hidden=false
 status.textContent=detail
}
async function transfer(row,late,attempt){
 const ctrl=new AbortController()
 let timer
 function watch(){clearTimeout(timer);timer=setTimeout(()=>ctrl.abort(),18000)}
 watch()
 try{
  const res=await fetch(new URL(row.path,url),{signal:ctrl.signal,cache:attempt?'reload':'default'})
  if(!res.ok||!res.body)throw Error('HTTP '+res.status)
  const reader=res.body.getReader(),arr=new Uint8Array(row.bytes)
  let offset=0
  for(;;){
    const {done,value}=await reader.read()
    if(done)break
    watch()
    if(offset+value.byteLength>arr.length){await reader.cancel();throw Error('资源长度不符')}
    arr.set(value,offset);offset+=value.byteLength
    note(row,offset,late)
  }
  if(offset!==arr.length)throw Error('传输未完成')
  if(globalThis.crypto?.subtle){
    const b=await crypto.subtle.digest('SHA-256',arr)
    if(Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')!==row.hash)throw Error('文件校验失败')
  }
  return new Blob([arr])
 }finally{clearTimeout(timer)}
}
async function unpack(row,blob){
 const data=row.zip?new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))):blob
 if(row.kind==='audio'){
  audio.set(row.key,blob)
  window.dispatchEvent(new Event('park-tracks'))
  return
 }
 const bytes=new Uint8Array(await data.arrayBuffer())
 if(bytes.length!==row.plain)throw Error('展开长度不符')
 if(row.kind==='frames'){
  let i=0
  for(const [id,n] of row.parts){
    pages.set(id,bytes.subarray(i,i+n))
    i+=n
  }
  if(i!==bytes.length)throw Error('画格包不完整')
 }else if(row.kind==='voice'){
  voices.set(row.key,bytes)
 }else shell.set(row.key,text.decode(bytes))
}
async function receive(row,late){
 for(let i=0;i<3;i++){
   try{
    const body=await transfer(row,late,i||row.retry)
    if(late&&row.kind!=='audio')row.packed=body
    else await unpack(row,body)
    row.ok=true;row.retry=false
    return
   }catch(err){
    note(row,0,late);row.retry=true
    if(i===2)throw err
    await pause(i===0?350:1100)
   }
 }
}
// 两条下载通道共享同一份清单。重试只请求没有通过校验的部分。
async function group(list,late){
 let next=0,issue=null
 async function pull(){
   while(!issue&&next<list.length){
    const r=list[next++]
    if(r.ok)continue
    try{await receive(r,late)}catch(error){issue={late,error}}
   }
 }
 await Promise.all([pull(),pull()])
 if(issue)throw issue
}
function refresh(){
 if(missed.size&&repaint){missed.clear();repaint()}
}
function retire(row){
 if(row.kind==='frames')for(const [id] of row.parts)pages.delete(id)
 if(row.kind==='voice')voices.delete(row.key)
 row.open=false
}
function syncWarm(){
 warm=0
 if(downloaded){
  for(const zone of [RIVER,ALLEY]){
   if((zone&demand)&&restList.every(r=>r.zone!==zone||r.open))warm|=zone
  }
 }
 secondReady=downloaded&&(warm&demand)===demand
}
async function prepareSecond(){
 if(preparing||!downloaded||failed)return
 preparing=true
 let active=null
 try{
  for(;;){
   // 先归还不在本段活动范围内的画格源数据。保留下载文件以便重开和回退。
   for(const r of restList)if(r.open&&!(r.zone&demand))retire(r)
   active=restList.find(r=>(r.zone&demand)&&!r.open)
   if(!active)break
   await unpack(active,active.packed)
   active.open=true
   await pause(8)
  }
  syncWarm()
  refresh();draw()
  if(deep&&!mounted&&secondReady)mount()
 }catch(error){
  if(active){
   retire(active);active.ok=false;active.retry=true;delete active.packed
   downloaded=false;syncWarm();note(active,0,true)
   failed={error,late:true};draw()
  }else panic('初始化失败，请刷新',error)
 }finally{preparing=false}
}
function prime(zones=RIVER|ALLEY){
 if(zones===demand)return
 demand=zones;primed=!!zones
 syncWarm()
 if(downloaded)void prepareSecond()
}
const net={
 bindFrames(fn){repaint=fn},
 page(n,id){
  const raw=pages.get(n)
  if(!raw){missed.add(id);return null}
  return text.decode(raw)
 },
 voice(id){
  const a=voices.get(id)
  if(!a)throw Error('声音尚未就绪')
  return {length:a.length,charCodeAt:i=>a[i]}
 },
 hasTrack:id=>audio.has(id),
 ogg:async id=>new Uint8Array(await audio.get(id).arrayBuffer()),
 canStart:()=>firstReady,
 get restReady(){return secondReady},
 get riverReady(){return !!(warm&RIVER)},
 get alleyReady(){return !!(warm&ALLEY)},
 prepared(){milestone=true;draw()},
 reveal(){
  shown=true;booting=false;boot.hidden=true;draw()
 },
 title(t){if(t!==atTitle){atTitle=t;draw()}},
 road(x,boundary){
  // 过球场预备沿河。到了取餐台才展开最后几场，到后巷后回收沿河。
  let zones=0
  if(x>=6500&&x<22800)zones|=RIVER
  if(x>=14600)zones|=ALLEY
  prime(zones)
  const next=!!boundary&&!secondReady
  if(next!==edge){edge=next;draw()}
 },
 read:()=>({firstReady,secondReady,firstBytes,secondBytes,firstSize,secondSize,primed,atTitle,edge,shown,
    downloading:busy,failed:failed?(failed.late?'later':'first'):null,
    pages:pages.size,downloaded,warm,sourceBytes:[...pages.values()].reduce((s,b)=>s+b.byteLength,0),
    missing:Array.from(missed).slice(0,12),tracks:audio.size,
    waitingCompressed:restList.reduce((s,r)=>s+(r.open?0:r.packed?.size||0),0)})
}
Object.defineProperty(window,'ParkStream',{value:net})
function mount(){
 if(mounted||initError)return
 mounted=true
 try{
  document.body.insertAdjacentHTML('beforeend',shell.get('layout'))
  shell.delete('layout')
  // 这两个源块按原始网页顺序执行，代码和清单来自同一版打包器。
  for(const which of ['combat','world']){
   const s=document.createElement('script')
   s.textContent=shell.get(which)
   document.body.append(s)
   s.remove();shell.delete(which)
  }
  if(!window.movie16?.ready)throw Error('启动模块缺失')
  window.dispatchEvent(new Event('park-mounted'))
  window.movie16.ready.catch(err=>panic('初始化失败，请刷新',err))
 }catch(error){panic('初始化失败，请刷新',error)}
}
async function work(){
 if(busy||initError||preparing)return
 busy=true;failed=null;draw()
 try{
  if(!firstReady){
   await group(manifest.intro,false)
   if(!jump)mount()
   await group(manifest.first,false)
   firstReady=true;refresh();draw()
   if(jump&&!deep)mount()
   if(deep)prime()
  }
  if(!downloaded){
   await group(restList,true)
   downloaded=true
   await prepareSecond()
  }
 }catch(issue){
  if(issue?.error){failed=issue;console.warn('网络暂不可用',issue.error);draw()}
  else panic('初始化失败，请刷新',issue)
 }finally{busy=false}
}
function again(){if(failed&&!busy&&!initError)void work()}
retry.addEventListener('click',again)
window.addEventListener('online',again)
window.addEventListener('keydown',e=>{
 if(!e.repeat&&retry.isConnected&&['Enter','NumpadEnter','Space'].includes(e.code)){
  e.stopImmediatePropagation();e.preventDefault();again()
 }
},true)
if(location.protocol==='file:')panic('请通过网页地址打开',new Error('需要 HTTP 服务'))
else if(typeof DecompressionStream!=='function')panic('请更新浏览器或使用离线版',new Error('不支持 gzip 解压缩'))
else void work()
}