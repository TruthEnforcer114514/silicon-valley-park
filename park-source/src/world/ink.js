const inkBrush04=(function createInk04(){
 const black='#0c091e',memory=new Map(),point=(x,y)=>[x,y],mix=(a,b,t)=>[a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t]
 const p=a=>Math.round(a[0]*10)/10+' '+Math.round(a[1]*10)/10
 const mag=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
 function read(d){
  const words=d.match(/[a-z]|[-+]?(?:\d*\.?\d+)(?:e[-+]?\d+)?/ig)
  if(!words)return
  let x=0,y=0,x0=0,y0=0,i=0,cmd='',b=[],list=[],prev=null
  function line(u,v){
   const a=[x,y],e=[u,v]
   if(mag(a,e)>.1)b.push([a,mix(a,e,.333),mix(a,e,.667),e])
   prev=null;x=u;y=v
  }
  function flush(loop){if(b.length)list.push({b,loop});b=[];prev=null}
  while(i<words.length){
   if(/[a-z]/i.test(words[i][0]))cmd=words[i++]
   let c=cmd.toUpperCase(),rx=c===cmd?0:x,ry=c===cmd?0:y
   const X=()=>Number(words[i++])+rx,Y=()=>Number(words[i++])+ry
   if(c==='Z'){line(x0,y0);flush(true);cmd='';continue}
   if(c==='M'){flush(false);x=x0=X();y=y0=Y();cmd=cmd==='m'?'l':'L'}
   else if(c==='H')line(X(),y)
   else if(c==='V')line(x,Y())
   else if(c==='L')line(X(),Y())
   else if('CQTS'.includes(c)&&c){
    let a=[x,y],short=c==='S'||c==='T',q=c==='Q'||c==='T',v=short?(prev&&prev.q===q?mix(prev.a,a,2):a):point(X(),Y())
    let w=q?v:point(X(),Y()),e=point(X(),Y())
    prev={a:w,q}
    b.push([a,q?mix(a,v,2/3):v,q?mix(e,v,2/3):w,e])
    x=e[0];y=e[1]
   }else return
   if(!Number.isFinite(x+y))return
  }
  flush(false)
  return list
 }
 // 在色块下缘压笔。长直边用一段贝塞尔曲线收向转角，短折角只留原有细边。
 function ribbon([a,b,c,e],w,loop,beg,end,dir,scale){
  let len=mag(a,e),length=mag(a,b)+mag(b,c)+mag(c,e)
  if(!length||len<1||length<Math.max(6,w*2.05)||length>1600)return ''
  let ab=mag(a,b),ce=mag(c,e)
  if(ab<.45)b=mix(a,e,.08)
  if(ce<.45)c=mix(a,e,.92)
  let f=mag(a,b),g=mag(c,e)
  const n0=[(a[1]-b[1])/f,(b[0]-a[0])/f],n1=[(c[1]-e[1])/g,(e[0]-c[0])/g]
  // 光从左上来。以外法线判断压笔面。自由线条的起笔钝、末端尖。
  const d=loop?dir*((e[1]-a[1])*.52-(e[0]-a[0])*.86)/len:0
  let w0=.5*w*scale
  const thick=loop?1.12+.50*d:1.12
  let l=loop?.66:beg?.16:.6,r=loop?.51:end?.025:.55
  let j=loop?thick*1.04:1.56,k=loop?thick*1.56:.88
  if(!loop&&len>140){j=1.2;k=1.36}
  if(loop&&d<-.6){j=thick*.85;k=thick*1.24}
  let t=Math.min(1,Math.max(.53,len/(w*6)))
  const pt=(a,n,m)=>p([a[0]+w0*n[0]*m*t,a[1]+w0*n[1]*m*t])
  let path='M'+pt(a,n0,l)+'C'+pt(b,n0,j)+' '+pt(c,n1,k)+' '+pt(e,n1,r)+'L'+pt(e,n1,-r)+'C'+pt(c,n1,-k)+' '+pt(b,n0,-j)+' '+pt(a,n0,-l)+'Z'
  return /NaN|Infinity/.test(path)?'':path
 }
 const attr=(s,n)=>(s.match(new RegExp(' '+n+'="([^"]+)"'))||[])[1]
 const mult={art:1.06,mid:.81,near:1.15,play:1.17,far:.6}
 function edge(s,depth,paired=false){
  const col=attr(s,'stroke'),w=+attr(s,'stroke-width')
  if(!col||!/^#[\da-f]{6}$/i.test(col)||!(w>=1.45)||w>25||/ id=|clip-path=|stroke-dasharray| transform=| opacity=/.test(s))return s
  const key=depth+(paired?'*':'')+s
  if(memory.has(key))return memory.get(key)
  const color=parseInt(col.slice(1),16),r=color>>16,g=(color>>8)&255,b=color&255
  let dark=r<106&&g<87&&b<110&&g+r+b<245,fill=attr(s,'fill'),closed=fill&&fill!=='none'
  if(!dark&&(closed||w>4.8||w<1.85))return s
  if(col===black&&closed)return s
  const m=mult[depth],ink=dark?(depth==='far'?'#39364b':depth==='mid'?'#1c172e':black):col
  let width=w,extra='',scale=m
  if(w>8||depth==='far'){
   if(!dark)return s
   if(w>8&&!closed&&g>58&&r>60)return s
   return s.replace('stroke="'+col+'"','stroke="'+ink+'"').replace('stroke-width="'+w+'"','stroke-width="'+(depth==='far'?Math.round(w*.71*10)/10:w)+'"')
  }
  const rect=s.startsWith('<rect')
  let d=attr(s,'d')
  if(rect){
   let x=+attr(s,'x'),y=+attr(s,'y'),W=+attr(s,'width'),H=+attr(s,'height'),z=Math.max(w,+(attr(s,'rx')||0))
   if(W+H<47||W<z*2||H<z*2||!closed)return dark?s.replace('stroke="'+col+'"','stroke="'+ink+'"'):s
   d='M'+(x+z)+' '+y+'H'+(x+W-z)+'M'+(x+W)+' '+(y+z)+'V'+(y+H-z)+'M'+(x+W-z)+' '+(y+H)+'H'+(x+z)+'M'+x+' '+(y+H-z)+'V'+(y+z)
  }
  if(!d)return s
  let groups=read(d)
  if(!groups)return dark?s.replace('stroke="'+col+'"','stroke="'+ink+'"'):s
  for(let group of groups){
   const {b,loop}=group
   let area=loop?b.reduce((sum,[a,,,e])=>sum+a[0]*e[1]-a[1]*e[0],0):1
   for(let i=0;i<b.length;i++)extra+=ribbon(b[i],w,closed||loop,i===0,i===b.length-1,area<0?-1:1,scale)
  }
  if(extra)width=Math.max(.3,w*m*(closed?.62:.21))
  else width=w*Math.min(1,m)*.84
  if(paired)width=Math.max(width,w*.9)
  // 长的结构笔画是门窗压条、悬绳与梁。用窄底线承重，不能在与构件相交时完全削断。
  if(!closed&&dark&&w>=3.3&&groups.some(({b})=>b.some(([a,,,e])=>mag(a,e)>w*9)))width=Math.max(width,w*Math.min(m,1)*.58)
  if(!closed&&w>=3.8&&groups.every(({b})=>b.length===1&&mag(b[0][0],b[0][3])<w*5))width=Math.max(width,w*.82)
  if(!dark&&!extra)return s
  let out=s.replace('stroke="'+col+'"','stroke="'+ink+'"').replace(/stroke-width="[^"]*"/,'stroke-width="'+Math.round(width*100)/100+'"')
  if(extra)out+='<path fill="'+ink+'" stroke="none" d="'+extra+'"/>'
  if(memory.size<9700)memory.set(key,out)
  return out
 }
 // 套描的水管、电线、金属钉保留中心颜色。顶层只处理轮廓，不改内芯。
 return (s,depth='art')=>s.replace(/(<path d="([^"]+)" fill="none" [^<>]+\/>)(<path d="\2" fill="none" [^<>]+\/>)|<(?:path|rect)\b[^<>]{1,4800}\/>/g,
  (tag,outer,d,inner)=>inner?edge(outer,depth,true)+inner:tag.includes(' stroke=')?edge(tag,depth):tag)
})();
