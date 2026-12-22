// 预演停点前后只给镜头 8 帧的减速和起步。角色落点、接杯和声音仍在原帧。
const pans=film.map((r,j)=>{
 let sum=0,wt=0
 for(let i=-8;i<=8;i++){let w=9-Math.abs(i);wt+=w;sum+=w*camAt(film[R.cap(j+i,0,film.length-1)][0])}
 return sum/wt
})
function setLights05(){
 const profiles={
  green:[[0,.124,.251,.387,.526,.658,.786,.908,1],[0,.122,.247,.373,.505,.636,.765,.887,.985],[0,.126,.266,.399,.532,.652,.76,.858,.94],'#6453a9',.18,'#ffec9d',.40,5,7],
  shade:[[0,.125,.254,.395,.538,.672,.801,.918,1],[0,.122,.245,.364,.493,.616,.743,.865,.975],[0,.126,.265,.397,.529,.637,.748,.844,.921],'#60408a',.20,'#ffe393',.48,6,6],
  warm:[[0,.124,.257,.412,.56,.694,.818,.931,1],[0,.122,.235,.343,.464,.584,.705,.829,.946],[0,.123,.264,.391,.512,.622,.72,.821,.9],'#65337c',.23,'#ffc778',.57,7,4],
  sunset:[[0,.125,.263,.417,.558,.693,.818,.933,1],[0,.12,.237,.345,.458,.58,.703,.825,.956],[0,.126,.274,.402,.526,.636,.738,.839,.917],'#56295f',.25,'#ffae50',.7,9,4],
  garage:[[0,.13,.281,.431,.582,.722,.849,.952,1],[0,.114,.228,.333,.444,.548,.659,.767,.913],[0,.133,.285,.414,.525,.611,.701,.788,.856],'#542869',.31,'#ffad34',.88,11,3]
 }
 const gates=[[8000,3800,'green','shade'],[15700,3800,'shade','warm'],[22000,2400,'warm','sunset'],[26050,1600,'sunset','garage']]
 const grad=(a,b,t)=>a+(b-a)*t
 const hex=n=>Math.round(n).toString(16).padStart(2,'0')
 const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>+grad(v,b[i],t).toFixed(3)):typeof a==='string'?'#'+[1,3,5].map(i=>hex(grad(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t))).join(''):grad(a,b,t)
 for(const [x,w,a,b] of gates)for(let j=1;j<=3;j++)profiles[a+j+b]=profiles[a].map((v,i)=>mix(v,profiles[b][i],j/4))
 function zone(x){for(const [at,w,a,b] of gates){if(x<at-w)return a;if(x<at+w){const n=Math.round(2+2*(x-at)/w);return n===0?a:n===4?b:a+n+b}}return 'garage'}
 return {profiles,zone}
}
const sunlight05=(function sunlight05(){
 let shadow
 const {zone:mode,profiles}=setLights05()
 const cache=new Map()
 function cell(svg,x){
   const key=mode(x),colors=profiles[key]
   let table=cache.get(key);if(!table)cache.set(key,table=new Map())
   return svg.replace(/(fill=")(#[\da-fA-F]{6})(?=")/g,(m,p,c)=>{
    if(table.has(c))return table.get(c)
    const a=parseInt(c.slice(1),16),r=a>>16,g=(a>>8)&255,b=a&255
    if(Math.max(r,g,b)<58||Math.max(r,g,b)-Math.min(r,g,b)>160&&g<70){table.set(c,m);return m}
    const cp=[r,g,b],ref=parseInt(colors[3].slice(1),16)
    const lvl=(r*.25+g*.53+b*.22)/255
    const skin=r>230&&g>=152&&g<239&&b<217
    const deep=!(lvl<.2||lvl>.81||skin)?(lvl>.62?.44:.285)*colors[4]:0
    const paint=cp.map((v,i)=>{
     let ix=v*8/255,j=Math.min(7,Math.floor(ix)),out=255*(colors[i][j]+(colors[i][j+1]-colors[i][j])*(ix-j))
     if(skin)out=.4*v+.6*out
     if(deep)out+=deep*(((ref>>(16-i*8))&255)-out)
     return Math.min(255,Math.round(out)).toString(16).padStart(2,'0')
    }).join('')
    const res=p+'#'+paint;table.set(c,res);return res
   })
 }
  function cast06(x){
   const d=profiles[mode(x)],vx=.013*Math.max(0,d[7]-3)+.132+Math.max(0,d[7]-5)*.123
   const t=R.smooth((x-26780)/800)*(1-R.smooth((x-28140)/760))
   const dx=R.cap((x-27797)/445,-1,1)
   const sx=vx*(1-t)+dx*.95*t,sy=.079+vx*.15+t*(.37-.20*Math.abs(dx))
   return [sx,sy,.097+vx*.177+t*.065]
  }
  function passer06(svg,id,left,x){
   const [sx,sy,a]=cast06(x)
   return '<use href="#walkInk06-'+id+'" opacity="'+a+'" filter="url(#shadowFilm05)" transform="matrix(1 0 '+(left*sx)+' '+(-sy)+' 0 0)"/>'+(id===36?'<use href="#walkInk06-36" filter="url(#ray06)" transform="translate('+(left*1.6)+' -3.3)"/>':'')+'<g id="walkInk06-'+id+'">'+svg+'</g>'
  }
  function apply(el,profile,flip=false){
  const key=profile+(flip?'L':'R')
  if(el&&el._sun05!==key){el.setAttribute('filter','url(#sun05-'+key+')');el._sun05=key}
 }
 function hero(x,y){
  const node=by('hero'),profile=mode(x)
  apply(node,profile)
  if(!shadow||!shadow.isConnected){
   shadow=document.createElementNS('http://www.w3.org/2000/svg','use')
   shadow.setAttribute('id','floorSun05')
   shadow.setAttribute('href','#lightBody05')
   shadow.setAttribute('filter','url(#shadowFilm05)')
   const behind=by('parkBack')||node;behind.parentNode.insertBefore(shadow,behind)
  }
   const [vx,vy,a]=cast06(x)
   if(shadow._p!==profile||x>26780){
    shadow.setAttribute('opacity',a)
    shadow._matrix='matrix(1 0 '+(-vx)+' '+(-vy)+' '
    shadow._p=profile
   }
  shadow.setAttribute('transform',shadow._matrix+sub05(x)+' '+sub05(y)+')')
  shadow.style.display=node.style.visibility==='hidden'||node.style.display==='none'?'none':''
 }
  return {hero,cell,mode,passer06,light30:(node,x)=>apply(node,mode(x)),duel(x,left,zoom,camera){
   window.parkFight.cast06=(id,X,Y)=>{
    const [sx,sy,a]=cast06(camera+left+zoom*X)
    return '<use href="#'+id+'" opacity="'+a+'" filter="url(#shadowFilm05)" transform="translate('+X+' '+Y+') matrix(1 0 '+(-sx)+' '+(-sy)+' 0 0) translate('+(-X)+' '+(-Y)+')"/>'
   }
  window.parkFight.lightCel05=svg=>cell(svg,x)
  const body30=by('actor'),profile30=mode(x)
  window.parkFight.sunBody30=profile30.includes('sunset')||profile30==='garage'
  if(window.parkFight.sunBody30)apply(body30,profile30)
  else if(body30?._sun05){body30.removeAttribute('filter');body30._sun05=''}
  for(const id of ['actor','targets'])by(id).dataset.light05=mode(x)
 }}
})()
const cone20={x:968,y:456,r:116,depth:28,label:'踢路锥'}
let shoe20=null
