// 球飞到篮圈之前在圈上，穿网阶段进到前圈之后，网兜拉长再回弹。
live.push(grp('inHoop24',grp('netFront24',L('M-49 0L-26 65M-26 0L4 67M8 0L29 66M-8 0L-32 64M30 0L-1 66M49 0L23 64M-36 33Q-5 38 36 33M-30 64Q0 68 31 64','#fff1c9',2.8))+g(22952,179,1,box(-63,-7,126,14,'#f06530',6,D,3)+L('M-54 -3H50','#ffc16e',3))))


// 仅内嵌自己生成的 SVG。以完整图元分组，层内叠放顺序保持不变。
defs=inkBrush04(defs,'mid')
function stripPool30(){
 const mounted=new Set()
 let loaded=0,freed=0
 const fetchTile=t=>{
  if(t.url)return
  // 本页构造的矢量源，不走网络。撤销后释放 URL 对象，回走时可用同一串重建。
  const el=t.el,html=el.localName==='img',attr=html?'src':'href'
  const blob=new Blob([t.source],{type:'image/svg+xml;charset=utf-8'})
  const url=t.url=URL.createObjectURL(blob)
  mounted.add(t);loaded++
  t.attr=attr
  el.setAttribute(attr,url)
  if(!el.decode)return
  t.decode=el.decode().catch(()=>{
   if(t.url!==url)return
   // 少数浏览器拒绝 file 页面中的 object URL。继续使用原版内嵌地址。
   URL.revokeObjectURL(url)
   const inline=t.url='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(t.source)))
   el.setAttribute(attr,inline)
   return el.decode().catch(()=>{if(t.url===inline)t.error=true})
  })
 }
 function unload(t){
  if(!t.url)return
  t.el.removeAttribute(t.attr)
  if(t.url.startsWith('blob:'))URL.revokeObjectURL(t.url)
  t.url=null;t.decode=null;t.error=false
  mounted.delete(t);freed++
 }
 function need(t,inRange,near){
  if(inRange)fetchTile(t)
  else if(!near)unload(t)
 }
 async function ready(){
  const start=[...mounted]
  await Promise.all(start.map(t=>t.decode))
  if(start.some(t=>t.error))throw Error('街景预解码失败')
 }
 function read(){return {loaded,freed,live:mounted.size,bad:[...mounted].filter(t=>t.error).map(t=>t.id)}}
 addEventListener('pagehide',e=>{if(!e.persisted)for(const t of mounted)unload(t)})
 return {need,ready,read}
}
const pool30=stripPool30()
const tiles=[],speeds={'sky16':.19,'hills':.37,'bank':.58,'mid16':1,'land16':1,' art':1,'rim16':1.145}
const nameOf=k=>k.trim()+'Holder'
function mountLayer(k){
  const extra=k==='mid16'?{1890:[240,150],4860:[205,0],15138:[0,310],20449:[120,0],27140:[0,456]}:
   k===' art'?{13115:[0,226],27211:[0,261]}:{}
  const groups=[],v=speeds[k]
  for(const a of layers[k]||[]){
   const pad=extra[a.x]||[0,0]
   const l=Math.floor(a.x-a.r-pad[0]-64),r=Math.ceil(a.x+a.r+pad[1]+64)
   // 只允许跨过完全没有重合的组。树冠、地砖、台阶等每个元件在一张图内画一次。
   let best=null,cost=Infinity
   for(let i=groups.length-1;i>=0;i--){
    const item=groups[i],wide=Math.max(item.r,r)-Math.min(item.l,l),grow=wide-item.r+item.l
    if((wide<=4032||grow===0)&&grow<cost){best=item;cost=grow}
    if(item.r>l&&r>item.l)break
   }
   if(!best){best={l,r,paths:''};groups.push(best)}
   best.l=Math.min(l,best.l)
   best.r=Math.max(r,best.r)
   best.paths+=inkBrush04(a.s,k==='rim16'?'near':k===' art'?'art':k==='mid16'||k==='land16'?'mid':'far')
  }
  let res=''
  for(const {l:x,r,paths} of groups){
   const w=r-x,id='slice16_'+tiles.length
   // 车库落地镜头的上抖有 6 像素，保留真实地面和护栏的下缘，不拉伸现有画面。
   const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="752" viewBox="'+x+' 0 '+w+' 752" font-family="Arial,Microsoft YaHei,sans-serif" stroke-linejoin="round" stroke-linecap="round"><defs>'+defs+'</defs>'+paths+'</svg>'

   res+='<image id="'+id+'" x="'+x+'" width="'+w+'" height="752"/>'
   tiles.push({x,v,id,w,source})
  }
  return grp(nameOf(k),res)
 }
const field='<defs>'+defs+
 '<linearGradient id="dome06" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="270"><stop id="noon06" stop-color="#95d9ed"/><stop id="low06" offset=".52" stop-color="#95d9ed"/><stop id="gold06" offset="1" stop-color="#bce9e9"/></linearGradient>'+
 '<linearGradient id="under06" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#502852"/><stop offset=".25" stop-color="#ff8142" stop-opacity=".28"/><stop offset=".48" stop-color="#612848" stop-opacity=".38"/><stop offset=".76" stop-color="#391e50" stop-opacity=".72"/><stop offset="1" stop-color="#241542"/></linearGradient>'+'<clipPath id="parkScene"><path d="M1392 -240H31300V756H1350V406L1392 352Z"/></clipPath></defs>'+
 '<g clip-path="url(#parkScene)">'+b(1250,-90,W,840,'url(#dome06)')+b(1250,314,W,478,'#758645')+
 ['sky16','hills','bank'].map(mountLayer).join('')+grp('aquaMoving',farLive.join(''))+'<rect id="air06" x="1392" y="0" width="29900" height="575" opacity="0" pointer-events="none"/></g>'+
 mountLayer('mid16')+mountLayer('land16')+mountLayer(' art')+__text("art/stage/studio.svgpart")+'<rect id="shade06" x="1392" y="0" width="29900" height="752" opacity="0" fill="url(#under06)" pointer-events="none"/>'+grp('living16',inkBrush04(live.join(''),'play'))+grp('toys','')
by('near').setAttribute('stroke-linejoin','round');by('near').setAttribute('stroke-linecap','round')
by('near').insertAdjacentHTML('beforeend',inkBrush04(corner+bendSign)+field)
by('view').insertAdjacentHTML('beforeend','<g stroke-linejoin="round" stroke-linecap="round">'+grp('over16',inkBrush04(frontLive.join(''),'near'))+mountLayer('rim16')+'</g>')
let snap16=-1000,oldCam=-1e6,oldTime=-1
for(let tile of tiles)tile.el=by(tile.id)
function slide05(c){
 for(const k of ['sky16','hills','bank'])shift05(nameOf(k),c*(1-speeds[k]))
 shift05('aquaMoving',c*.42);shift05('rim16Holder',-c*speeds.rim16);shift05('over16',-c)
}
function paint(cam0,time,rebuild=false){
 const now=rnd(cam0)
 if(now!==oldCam||rebuild){
 slide05(cam0)
 for(let t of tiles){
 let pos=now*t.v,vis=t.x<pos+1830&&t.x+t.w>pos-600
 const gap=Math.max(t.x-pos-1280,pos-t.x-t.w)
 pool30.need(t,gap<1100,gap<1570)
 if(vis!==t.vis){t.el.style.display=vis?'':'none';t.vis=vis}
 }
 oldCam=now
 }
 by('rim16Holder').style.opacity=1-R.smooth((actorY-585)/107)*.83
 const k=rnd(time*24)
 if(k!==oldTime||rebuild||now!==snap16)for(let [x,id,fn,r] of updates)if(Math.abs(x-now-615)<r||rebuild)fn(k/24,k,id)
 snap16=now;oldTime=k
}

return {swingPath16,foxTick24,paint,tiles,pool30,fxList,outside17,street24,exit20,slide05,canShoot23,shots23:()=>shots23,resetCourt06(){delete shake16[22770];shots23=0;lastHoop23=-Infinity}}

