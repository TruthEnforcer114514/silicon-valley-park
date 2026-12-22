'use strict'
// 《沿河暮色》连奏版，脉冲波、三角波和合成鼓。
// 用 node tools/music.mjs 合成，无需外部音色库。
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),assert=require('node:assert/strict')
if(!process.argv[2])throw Error('请使用 node tools/music.mjs')
const out=path.resolve(process.argv[2])
fs.mkdirSync(out,{recursive:true})
const hz=48000,pre=0
let step,duration,main
const tau=2*Math.PI,{sin,cos,abs,max,min,pow,exp,floor}=Math
const buf=()=>[new Float32Array(duration),new Float32Array(duration)]
const index=(n,intro)=>n<duration?n:intro?duration-1:n-duration+pre*step
const hzOf=n=>440*2**((n-69)/12)
const table=new Map()
// 预先限带，保留主旋律的脉冲宽度差异。三角低音叠少量八度泛音。
function wave(type,note){
 const id=type+note
 if(table.has(id))return table.get(id)
 const w=new Float32Array(2048),low=type==='bass',duty={lead:.25,duo:.45,bell:.15,echo:.31,arp:.125,edge:.375,deep:.5}[type]??.5
 const cap=(low?3700:type==='lead'?6800:type==='edge'?5500:4800)/hzOf(note)
 let sum=0
 for(let j=1;j<=Math.min(40,cap);j++){
  const v=type==='bow'?((-1)**(j-1)*(.82+.18*cos(j*2.41))/(j**.94))*(1-(j/cap)**2):
   type==='organ'?([0,1,.46,.09,.34,.02,.18,0,.12,.012][j]||0):
   type==='flute'?([0,1,.065,.39,.105,.096,.064,.024,.022][j]||0):
   type==='bayan'?([0,1,.34,-.48,.19,-.12,.14,.21,.04,.089,.06,.038,-.06,.025][j]||0)*(1-(j/cap)**2):
   type==='trumpet'?([0,.77,.58,.56,.5,.16,.11,.21,.26,.1,.08,.05,.067,.015][j]||0)*(1-(j/cap)**2):
   type==='pluck'?([0,.87,.52,-.62,.21,.3,-.08,.16,.09,-.04,.14,.04,.08,.025,.017][j]||0)*(1-(j/cap)**2):
   type==='pipe'?([0,1,.54,.14,.36,.04,.096,0,.062][j]||0):
   type==='brass'?([0,.92,.68,.5,.28,.18,.21,.12,.09,.14,.05,.038,.047][j]||0):
   type==='wire'?sin(j*1.25)/(j**.91)*(1-(j/cap)**2):
   low?(j%2?(j%4===1?1:-1)*1/(j**1.88):j===2?.23:j===4?.1:0):
   sin(Math.PI*duty*j)/(j**(type==='bell'?1.55:1.14))*(1-(j/cap)**2)*(.95+.05*cos(j))
  for(let i=0;i<w.length;i++)w[i]+=v*(low?sin:cos)(tau*j*i/2048)
 }
 for(let a of w)sum+=a*a
 const c=.53/Math.sqrt(sum/w.length)
 for(let j=0;j<w.length;j++)w[j]*=c
 table.set(id,w);return w
}
function note(t,len,m,level,type,pan=0,bend=0,mix=main,cents=0,shape=null){
 const start=Math.round((t+pre)*step),count=Math.round(len*step),w=wave(type,m),freq=hzOf(m+cents/100)/hz*2048,att=shape?shape[0]*hz:type==='bass'?72:type==='bow'?1740:type==='flute'?545:type==='pipe'?1420:['brass','bayan','trumpet'].includes(type)?320:100,rel=min(count*.46,shape?shape[1]*hz:type==='pipe'||type==='bow'?3700:570)
 const L=level*Math.sqrt(1-pan),R=level*Math.sqrt(1+pan)
 const vib=type==='flute'||type==='bow'||type==='bayan'||type==='trumpet'||type==='brass'||type==='lead'||type==='duo',pl=type==='arp'||type==='bell'||type==='echo'
 let phase=0
 for(let i=0;i<count;i++){
  const tm=i/hz
  const env=min(1,i/att,(count-i)/rel)*(type==='pluck'?.09+.91*exp(-tm*24):type==='bayan'?.84+.13*sin(tm*14+.4):pl?.24+.76*exp(-tm*17):.74+.26*exp(-tm*20))*(vib?Math.max(.64,1-.23*tm):1)
  phase+=freq*(1+(bend?bend*exp(-tm*80):0)+(vib&&tm>.135?.0046*sin(40*tm)*min((tm-.135)*11,1):0))
  const value=env*w[floor(phase)&2047],j=index(start+i,t<0)
  mix[0][j]+=L*value;mix[1][j]+=R*value
 }
}
// 试速版进入河段时的随机数状态，沿用原有鼓点和噪声波形。
let seed=4127559199
const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>10)/2097152-1
function drum(t,k,v=1,mix=main){
 const start=Math.round(step*(t+pre)),len=Math.round(hz*({k:.19,s:.21,h:.054,o:.20,c:.65,a:.18,b:.21,d:.22}[k]))
 let mem=0,lo=0,n=0,old=0
 const pan={c:-.23,h:.19,o:.15,a:-.28,b:.1,d:.27}[k]||0
 for(let i=0;i<len;i++){
  const tm=i/hz
  if(!(i%3))n=noise()
  mem+=(n-mem)*.64;lo+=(mem-lo)*.24
  const high=mem-lo,air=mem-old;old=mem
  let z
  if(k==='k')z=.73*sin(tau*(54*tm+1.66*(1-exp(-tm*118))+1.27*(1-exp(-tm*32))))*exp(-tm*22)+.26*high*exp(-tm*280)
  else if(k==='s')z=.34*sin(tau*(155*tm+.81*(1-exp(-tm*116))))*exp(-tm*29)+.63*(high+.31*lo)*exp(-tm*19)+.24*air*exp(-tm*28)
  else if(k==='a'||k==='b'||k==='d')z=(.47*sin(tau*(({a:151,b:108,d:80}[k])*tm+1.4*(1-exp(-tm*41))))+.26*high*exp(-tm*86))*exp(-tm*17)
  else z=(.44*air+.085*high)*exp(-tm*({o:18,h:66,c:6}[k]))*(k==='c'?1:.70)
  z=Math.round(64*z)/64*v*min(1,i/30,(len-i)/330)
  const j=index(start+i,t<0);mix[0][j]+=z*(1-pan);mix[1][j]+=z*(1+pan)
 }
}

function start(grid,units){step=grid;duration=grid*units;main=buf()}
function hall(){
 const input=main.map(a=>a.slice())
 for(let ch=0;ch<2;ch++)for(const [lag,v,same] of [[.042,.084,0],[.069,.07,1],[.112,.052,0],[.198,.036,1],[.283,.025,0]]){
  const n=Math.round((lag+ch*.008)*hz),s=input[same?ch:1-ch]
  const dst=main[ch]
  for(let j=0;j<duration;j++)dst[(j+n)%duration]+=v*s[j]
 }
}

function encode(name,pcm){
 const dest=path.join(out,name)
 const run=spawnSync('ffmpeg',['-loglevel','error','-n','-f','f32le','-ar',String(hz),'-ac','2','-i','pipe:0',...(name.endsWith('.mp3')?['-c:a','libmp3lame','-b:a','256k']:['-c:a','libopus','-b:a','144k','-vbr','on','-frame_duration','20']),dest],{input:pcm,windowsHide:true})
 if(run.status!==0)throw Error(run.stderr?.toString()||String(run.error))
}
function master(name,x,n,level,loop){
 const res=Buffer.alloc(n*8)
 let peak=0,rms=0
 for(let ch=0;ch<2;ch++){
  let low=0,prev=0,hp=0
  for(let j=loop?-8000:0;j<n;j++){
   const v=x[ch][(j+n)%n]
   hp=hp*.996+v-prev;prev=v
   low+=.71*(hp-low)
   if(j<0)continue
   const z=Math.tanh(level*low)*.85*(loop?1:min(1,(n-j)/244))
   peak=max(peak,abs(z));rms+=z*z
   res.writeFloatLE(z,j*8+ch*4)
  }
 }
 console.log(name,n/hz,'秒',n,'samples','peak',peak.toFixed(3),'RMS',Math.sqrt(rms/n/2).toFixed(4))
 encode(name+'.ogg',res)
 return res
}

// 一个格子是十六分音符。旋律用相邻起点控制长短，0 为空拍。
function phrase(line,fn){
 for(let i=0;i<line.length;i+=2){
  const k=line[i],m=line[i+1],span=(line[i+2]??16)-k
  assert(span>0&&Number.isFinite(m))
  if(m)fn(k,m,span)
 }
}
function print(id,name,level){
 hall()
 master(id,main,duration,level,true)
}

// 《沿河暮色》 横街至后巷和桥下。B 小调，112.5 BPM，48 小节。
// 长线条旋律，低声部在空当接唱。B 段暂入关系大调，末段在属和弦停顿。
function river(){
 start(6400,768)
 const A=[
  [0,78,6,76,7,74,8,73,11,74,12,78,14,81],
  [0,79,6,78,8,76,11,74,12,71,14,67],
  [0,69,3,74,4,76,6,73,8,69,12,64,14,69],
  [0,66,3,69,4,74,10,0,12,69,13,71,14,73,15,74],
  [0,76,6,74,7,73,8,71,11,73,12,76,14,79],
  [0,78,7,76,8,74,12,73,14,71],
  [0,73,3,70,4,66,6,70,8,73,10,74,11,76,12,78,14,73],
  [0,71,9,0,12,66,13,69,14,70,15,71]]
 const B=[
  [0,69,3,74,4,78,10,81,12,78,14,76],
  [0,76,6,73,8,69,11,71,12,73,14,76],
  [0,78,3,81,4,83,8,81,10,78,11,76,12,74,14,73],
  [0,71,5,74,6,79,12,78,14,76],
  [0,74,2,71,4,69,6,66,8,69,12,74,14,78],
  [0,79,4,78,7,76,10,74,12,71,14,67],
  [0,64,2,67,4,71,6,73,8,76,11,79,12,78,14,76],
  [0,73,4,70,6,66,8,73,11,0,12,73,13,74,14,76,15,77]]
 const C=[
  [0,71,2,73,3,74,4,71,6,67,8,64,13,67,14,71],
  [0,69,4,64,6,69,8,73,10,76,12,81,14,79],
  [0,78,2,76,3,74,4,69,6,66,8,62,13,66,14,69],
  [0,71,4,66,6,71,8,74,10,78,12,83,14,81],
  [0,79,6,78,8,74,12,71,14,67],
  [0,76,3,74,4,73,6,71,8,67,11,64,12,67,14,71],
  [0,70,3,73,4,78,8,76,11,73,12,70,14,66],
  [0,61,4,66,6,70,8,73,10,76,12,78,14,82]]
 const chord={
  b:[35,42,54,59,62,66],G:[31,38,55,59,62,67],A:[33,40,52,57,61,64],
  D:[38,45,54,57,62,66],e:[40,47,55,59,64,67],F:[30,37,54,58,61,64]}
 const answer=[[66,64,62,61],[59,62,67,66],[64,61,57,61],[62,66,69,73],[67,64,59,64],[66,62,59,62],[61,64,66,70],[71,69,66,62]]
 for(const [p,part] of [A,B,A,C,B,A].entries())for(const [j,line] of part.entries()){
  const t=(p*8+j)*16,slow=p===3&&j<4,full=p===2||p>3,jump=j===7
  const h=p===5&&j===7?'F':(part===A?'bGADebFb':part===B?'DAbGDGeF':'eADbGeFF')[j]
  const [lo,f,...c]=chord[h]
  const end=p===5&&j===7
  const vocal=end?[0,71,4,66,6,70,8,73,11,76,12,78,14,0]:line
  phrase(vocal,(k,m,g)=>{
   // 连奏。弓、笛跨过下一次起音再各自收尾，保留乐句里的换气。
   const d=g+(g<=1?.16:.26)
   const v=p===1?'bayan':slow?'flute':p===4?'lead':'bow'
   note(t+k,d,m,k%4?.157:.188,v,-.185,k%4===0?-.029:0,main,-3,[.014,.058])
   note(t+k+.058,g+.18,m,v==='bow'?.102:.079,v==='bow'?'flute':'bow',.23,0,main,5,[.024,.052])
   if(g>=3)note(t+k+.02,g+.32,m-12,.082,'pipe',.26)
   note(t+k+2.96,g*.84,m,.039,'echo',.48)
   if(full&&g>1){
    const a=Math.max(...c.flatMap(n=>[n-12,n,n+12,n+24]).filter(n=>n<=m-3))
    note(t+k+.065,g+.08,a,.076,p===5?'trumpet':'duo',-.38)
   }
  })
  if(part===A&&!end){
   const off=[0,1,2,3,8,9,9,7][j]
   for(const [i,m] of answer[j].entries()){
    const k=off+i*2
    note(t+k,1.67,m,.103,'pluck',.44)
    note(t+k,1.44,m+12,.028,'arp',.58)
   }
  }
  // 高低拨弦从河两岸交错进入，拨弦保持原来的疏密。
  for(const [k,n] of [0,1,2,3,2,1,2,3,0,1,2,1,3,2,1,2].entries()){
   if(jump&&k>12||k%2===1||(!full&&k%4!==2)||slow)continue
   note(t+k,1.48,c[n]+(k===10?12:0),k%4===2?.081:.047,'pluck',k%8===2?.50:-.49)
  }
  // 中提琴与木管轮换长音。第二个声部接住后半小节，过门仍轻一些。
  note(t+.04,12.1,c[0],slow?.032:.05,'bow',-.39,0,main,-7,[.086,.245])
  note(t+.42,8.38,c[1],slow?.026:.046,'pipe',.29,0,main,3,[.089,.228])
  note(t+6.28,10.52,c[2],slow?.055:.059,'bow',.30,0,main,2,[.203,.193])
  note(t+8.26,8.68,c[1],slow?.041:.044,'pipe',-.32,0,main,-3,[.175,.224])
  // 旋律第四小节的留白由内声部接唱，最后一拍仍保留原来的节奏。
  if(part===A&&j===3){
   note(t+9.01,4.31,69,.135,'bow',-.18,0,main,-2,[.125,.166])
   note(t+9.43,3.68,66,.105,'flute',.21,0,main,3,[.081,.102])
  }
  if(jump){
   const high=part===A&&!end?74:73
   note(t+(end?12:8.32),end?5.07:4.99,high,end?.106:.112,'bow',-.23,0,main,-2,[.144,.145])
   note(t+(end?13:9.13),end?3.95:3.78,part===A&&!end?66:70,.091,'pipe',.31,0,main,3,[.104,.106])
  }
  const rhythm=slow?[[0,lo,5.48],[8,f,4.3],[14,lo+12,1.54]]:
   j%2===0?[[0,lo,4.88],[6,f,1.58],[8,lo,3.55],[12,f,2.84]]:
   [[0,lo,3.51],[4,f,2.43],[8,lo+12,1.6],[10,lo,3.48],[14,f,1.44]]
  for(const [i,[k,m,d]] of rhythm.entries()){
   if(jump&&k>=12)continue
   const next=rhythm[i+1]?.[0]??16
   const span=Math.max(d,next-k-(i%2?.59:.34))
   note(t+k,span,m,.242,'bass',0,.036,main,0,[.003,.064])
   note(t+k,d*.77,m+12,.07,'pluck',-.26)
  }
  const kicks=slow?[0]:j%2===0?[0,8]:[0,6,10]
  for(const k of kicks)if(!jump||k<12)drum(t+k,'k',.834)
  if(!slow)drum(t+4,'s',.48)
  if(!jump)drum(t+(slow?8:12),'s',.63)
  if(!slow&&(j===3||j===6))drum(t+15,'a',.42)
  if(jump)for(let i=0;i<4;i++)drum(t+12+i,'asbd'[i],.68)
  for(let i=2;i<16;i+=4)drum(t+i,i===6&&j%2?'o':'h',slow?.19:.38)
  if(!j)drum(t,'c',.51)
 }
 print('river13','沿河暮色',1.12)
}
river()
