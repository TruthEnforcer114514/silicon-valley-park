// 从同一套源码生成静态站点。只构建线上副本，不写 dist 下的离线网页。
import {assemble, packFrames, sheets} from './build.mjs'
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const root=fileURLToPath(new URL('../',import.meta.url))
const read=f=>readFileSync(resolve(root,f))
const digest=b=>createHash('sha256').update(b).digest('hex')
const src=assemble()
const html=src.result.toString('utf8')
const out=resolve(root,'dist/site')
const check=process.argv.includes('--check')
const entries=new Set()
function emit(name,buf) {
  if(typeof buf==='string')buf=Buffer.from(buf)
  assert(!entries.has(name),'文件重名 '+name)
  entries.add(name)
  const p=resolve(out,name)
  if(check)assert(readFileSync(p).equals(buf),'请重新构建在线文件 '+name)
  else if(!existsSync(p)||!readFileSync(p).equals(buf))writeFileSync(p,buf)
}
if(!check)mkdirSync(resolve(out,'data'),{recursive:true})
const manifest={intro:[],first:[],rest:[]}
const counts={first:0,rest:0}
function packet(stage,kind,key,raw,zip=true,meta=null){
  const input=typeof raw==='string'?Buffer.from(raw):raw
  const buf=zip?gzipSync(input,{level:6}):input
  if(zip)assert(gunzipSync(buf).equals(input))
  const hash=digest(buf)
  const path='data/'+hash.slice(0,24)+'.bin'
  if(!entries.has(path))emit(path,buf)
  const row={path,hash,kind,key,bytes:buf.length,plain:input.length,zip}
  if(meta)row.parts=meta
  manifest[stage].push(row)
}
// 只按动作所属角色和场次分组。共享部件、相馆屋顶、观众席彩蛋和习得动作均在首段。
const F=packFrames(sheets()),byId=new Map(F.entries.map(v=>[v[0],v]))
const earlyActors=new Set(JSON.parse(read('data/cast.json')).filter(q=>q.x<9840).map(q=>q.id))
const first=new Set()
const finaleActors=new Set(JSON.parse(read('data/cast.json')).filter(q=>q.x>=19840).map(q=>q.id))
const owner=id=>/^(?:jr03-[JAS]|fly03-|fist03-B|walk03-|jh02-)([0-9]+)(?:-|$)/.exec(id)
function forFinale(id){
  const owned=owner(id)
  return owned?finaleActors.has(+owned[1]):/^(?:dual05-|w6-|d03base-|c6-|gr02-|alley03-|tin03-|gh03-)/.test(id)
}
function neededEarly(id){
  const owned=owner(id)
  if(owned)return earlyActors.has(+owned[1])
  return !/^(?:dual05-|w6-|d03base-|c6-|gr02-|alley03-|tin03-|egg03-|river03-|gh03-|postWhole|postCV)/.test(id)
}
function requireEarly(id){
  if(first.has(id))return
  first.add(id)
  for(const link of byId.get(id)[4])requireEarly(link)
}
for(const [name] of F.entries)if(neededEarly(name))requireEarly(name)
// 第二段只有一个下载队列。按地点分开存放，使河边能先展开，后巷继续保留压缩数据。
const river=new Set()
function requireRiver(id){
  if(first.has(id)||river.has(id))return
  river.add(id)
  for(const link of byId.get(id)[4])requireRiver(link)
}
for(const [name] of F.entries)if(!forFinale(name))requireRiver(name)
const band=id=>first.has(id)?0:river.has(id)?1:2
const nextIndex=[],newPages=[]
for(const zone of [0,1,2]){
  const stage=zone===0?'first':'rest'
  let page='',unit=[],details=[],size=0
  function flush(){
    if(!size)return
    packet(stage,'frames',details[0][0],Buffer.concat(unit),true,details)
    if(zone)manifest.rest.at(-1).zone=zone
    unit=[];details=[];size=0
  }
  function closePage(){
    if(!page)return
    const id=newPages.length,bytes=Buffer.from(page)
    newPages.push(page);details.push([id,bytes.length]);unit.push(bytes);size+=bytes.length
    page=''
    if(size>=2420000)flush()
  }
  for(const [id,p,n,length,links] of F.entries){
    if(band(id)!==zone)continue
    const raw=F.pages[p].slice(n,n+length)
    if(page.length+raw.length>524288)closePage()
    nextIndex.push([id,newPages.length,page.length,raw.length,links])
    page+=raw
    counts[stage]++
  }
  closePage()
  flush()
}
assert.equal(byId.size,nextIndex.length)
for(const [id,p,n,len,links] of nextIndex){
  const [,old,at]=byId.get(id)
  assert.equal(newPages[p].slice(n,n+len),F.pages[old].slice(at,at+len))
  assert(links.every(k=>band(k)<=band(id)))
  if(band(id)===2)assert(links.every(k=>band(k)!==1),'跨幕引用需要常驻 '+id)
}
function once(s,find,to){
  const at=s.indexOf(find)
  assert(at!==-1&&s.indexOf(find,at+1)<0,'线上接入点改变，请核对 '+find.slice(0,64))
  return s.slice(0,at)+to+s.slice(at+find.length)
}
function locate(q,from=0){
  const at=html.indexOf(q,from)
  assert(at>=0,'找不到网页片段 '+q)
  return at
}
const a=locate('<svg width="0" height="0" style="position:absolute;pointer-events:none"')
const b=locate('<script type="text/plain" id="pages30-0">',a)
const c=locate('</script>',locate('id="pages30-'+(F.pages.length-1)+'">',b))+9
const d=locate('<script>;(function runtime(entries)',c)
const e=locate('</script><script>',d)
const f=locate('</script><script type="audio/ogg"',e+17)
let combat=html.slice(d+8,e),world=html.slice(e+17,f)
const layout=html.slice(a,b)+html.slice(c,d)
assert(layout.includes('id="title08"')&&layout.includes('id="movie"'))
const OGG={intro:['foley09','titleStem08','start09'],first:['motor09','park13','shutter12','fastLearn20'],rest:['river13','dragon12','locked13','parkStem06','sunStem06']}
assert.equal([...html.slice(f).matchAll(/type="audio\/ogg"/g)].length,Object.values(OGG).flat().length)
// 运行时依旧同步取一页。这里只替换原先从 HTML 文本区读源串的那一行。
combat=once(combat,JSON.stringify(F.entries),JSON.stringify(nextIndex))
combat=once(combat,"raw=document.getElementById('pages30-'+page).textContent","raw=window.ParkStream.page(page,id);if(raw==null)return")
combat=once(combat,'window.framesInUse30=()=>','window.ParkStream.bindFrames(settle);window.framesInUse30=()=>')
const audioFrom=combat.indexOf('const base=document.getElementById(id).textContent.trim()')
const audioTo=combat.indexOf('const b=await ac.decodeAudioData(bytes.buffer)',audioFrom)
assert(audioFrom>0&&audioTo>audioFrom&&audioTo-audioFrom<500)
combat=combat.slice(0,audioFrom)+'const bytes=await window.ParkStream.ogg(id)\n    '+combat.slice(audioTo)
combat=once(combat,"document.addEventListener('DOMContentLoaded',()=>{","window.addEventListener('park-mounted',()=>{")
// 同一时刻队列里只有已下载的声音。预热未来曲目不会占用前面歌曲的解码位置。
combat=once(combat,'if(!settled(i)&&!pending.has(i))load(i)','if(!settled(i)&&!pending.has(i)&&window.ParkStream.hasTrack(stems[i][0]))load(i)')
combat=once(combat,'const settled=i=>!!buffers[i]||errors[i]>=2',"const settled=i=>!!buffers[i]||errors[i]>=2\n window.addEventListener('park-tracks',queue)")
for(const name of ['loop','jump','stop']){
  const pcm=read('audio/effects/'+name+'.pcm')
  packet('rest','voice',name,pcm)
  manifest.rest.at(-1).zone=2
  combat=once(combat,JSON.stringify(pcm.toString('base64')),JSON.stringify(name))
}
combat=once(combat,'const s=atob(raw[part]),b=context.createBuffer','const s=window.ParkStream.voice(part),b=context.createBuffer')
world=once(world,'  frame=f\n }\n box.hidden=!on','  frame=f;window.ParkStream.title(f>=317)\n }\n box.hidden=!on')
world=once(world,'box.hidden=true;unloadTitle30()', 'box.hidden=true;window.ParkStream.title(false);unloadTitle30()')
world=once(world,'press=0;complete=true;show(335);pushed()','if(!window.ParkStream.canStart())return\n  press=0;complete=true;show(335);pushed()')
world=once(world,"by('loading23').textContent='准备就绪'","window.ParkStream.prepared()")
world=once(world,"by('boot23')?.remove()","window.ParkStream.reveal()")
// 一般通关不触发此边界。只有后段资料未齐且已获胜时才沿用原有的右版边。
world=once(world,'const lock=barrier23(act21(at))','const a=act21(at)\n   if((a===3&&done.has(5)&&!window.ParkStream.riverReady)||(a===7&&done.has(10)&&!window.ParkStream.alleyReady))return Math.max(at,exit26(a))\n   const lock=barrier23(a)')
world=once(world,'forward30.step(dt)','const region=act21(actorX)\n   window.ParkStream.road(actorX,((region===3&&done.has(5))||(region===7&&done.has(10)))&&learnClock20<0&&!active&&!held&&!paused&&!pausedShell&&!gearOpen21&&actorX>=exit26(region)-1)\n   forward30.step(dt)')
for(const [stage,list] of Object.entries(OGG)){
  for(const id of list)packet(stage,'audio',id,read('audio/'+id+'.ogg'),false)
}
// 标题时间线、动作、镜头、音乐脚本保持同一份，只存在于该构建的共享部分。
packet('intro','shell','layout',layout)
packet('intro','shell','combat',combat)
packet('intro','shell','world',world)
const head=html.slice(0,a).replace(/#boot23 i::after\{[^}]*\}/g,'').replace(/@keyframes progress23\{.*?\}\}/,'').replace(/@media\(prefers-reduced-motion:reduce\)\{\}/,'')
const ui=read('tools/web/panel.html').toString('utf8')
const loader=read('tools/web/loader.js').toString('utf8')
assert(!loader.toLowerCase().includes('</script'))
const page=head+ui+'\n<script>\n;('+loader.trim()+')('+JSON.stringify(manifest)+')\n</script></body></html>'
emit('index.html',page)
const totals=Object.fromEntries(Object.entries(manifest).map(([k,v])=>[k,v.reduce((a,b)=>a+b.bytes,0)]))
console.log(JSON.stringify({base:src.report.sha256,frames:counts,html:Buffer.byteLength(page),packets:entries.size-1,bytes:totals,firstPlayable:totals.intro+totals.first,transfer:Object.values(totals).reduce((a,b)=>a+b,0),check}))
