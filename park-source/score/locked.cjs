'use strict'
// 《驳回》合成鼓沿用最初连续编排时该曲开头的随机序列。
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
function note(t,len,m,level,type,pan=0,bend=0,mix=main,cents=0){
 const start=Math.round((t+pre)*step),count=Math.round(len*step),w=wave(type,m),freq=hzOf(m+cents/100)/hz*2048,att=type==='bass'?72:type==='bow'?1740:type==='flute'?545:type==='pipe'?1420:['brass','bayan','trumpet'].includes(type)?320:100,rel=min(count*.4,type==='pipe'||type==='bow'?3700:570)
 const L=level*Math.sqrt(1-pan),R=level*Math.sqrt(1+pan)
 const vib=type==='flute'||type==='bow'||type==='bayan'||type==='trumpet'||type==='brass'||type==='lead'||type==='duo',pl=type==='arp'||type==='bell'||type==='echo'
 let phase=0
 for(let i=0;i<count;i++){
  const tm=i/hz
  const env=min(1,i/att,(count-i)/rel)*(type==='pluck'?.09+.91*exp(-tm*24):type==='bayan'?.84+.13*sin(tm*14+.4):pl?.24+.76*exp(-tm*17):.74+.26*exp(-tm*20))*(vib?1-.038*floor(tm*7):1)
  phase+=freq*(1+(bend?bend*exp(-tm*80):0)+(vib&&tm>.135?.0046*sin(40*tm)*min((tm-.135)*11,1):0))
  const value=env*w[floor(phase)&2047],j=index(start+i,t<0)
  mix[0][j]+=L*value;mix[1][j]+=R*value
 }
}
let seed=1998407199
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

// 《驳回》小克 常态战，G 小调，160 BPM，40 小节。
// D 持续音上三、三、二的截句，三次上冲都退回属和弦。
function locked(){
 start(4500,640)
 const A=[
  [0,74,3,75,6,74,8,67,11,70,14,69],
  [0,66,3,62,6,66,8,69,10,72,12,75,14,74],
  [0,70,3,72,6,70,8,67,11,63,14,62],
  [0,60,2,62,3,63,6,66,8,69,11,72,12,75,14,78],
  [0,79,3,80,6,79,8,74,11,70,14,74],
  [0,75,3,74,6,72,8,68,10,67,12,65,14,63],
  [0,62,3,66,6,69,8,72,11,75,14,72],
  [0,74,4,69,6,66,8,62,11,0,14,62,15,66]]
 const B=[
  [0,67,6,70,8,75,13,74,14,72],
  [0,74,4,70,6,67,8,62,11,0,12,62,13,63,14,65,15,67],
  [0,68,6,72,8,75,12,79,14,80],
  [0,78,6,75,8,72,11,69,12,66,14,62],
  [0,63,4,67,6,72,8,75,11,79,14,77],
  [0,74,6,70,8,67,12,65,14,63],
  [0,66,2,67,3,69,6,72,8,75,10,74,11,72,14,69],
  [0,66,6,62,8,69,11,72,14,78]]
 const C=[
  [0,62,3,63,6,62,8,55,11,58,14,57],
  [0,54,3,50,6,54,8,57,10,60,12,63,14,66],
  [0,67,3,68,6,67,8,62,11,58,14,62],
  [0,63,3,62,6,60,8,56,10,55,12,53,14,51],
  [0,50,2,57,4,62,6,66,8,69,11,72,14,75],
  [0,74,2,70,4,67,6,62,8,58,11,55,14,58],
  [0,60,2,63,4,66,6,69,8,72,10,75,12,78,14,81],
  [0,78,3,75,6,72,8,69,11,66,14,0]]
 const chord={
  g:[38,43,55,58,62,67],D:[38,45,54,57,60,62],x:[38,45,54,57,60,63],
  E:[39,46,55,58,63,67],A:[32,39,56,60,63,68],c:[36,43,55,60,63,67],
  G:[31,38,55,58,62,67],a:[38,44,56,60,63,68]}
 for(const [p,part] of [A,B,C,B,A].entries())for(const [j,line] of part.entries()){
  const t=(p*8+j)*16,h=(part===A?'gxExgaxD':part===B?'EgAxcGxD':'gxgaDgxD')[j]
  const [lo,f,...c]=chord[h],thin=p===2&&j<4,full=p>=3,fanfare=part===A
  const cuts=[0,3,6,8,11,14],gates=[2.28,2.22,1.41,2.28,2.22,1.41]
  phrase(line,(k,m,g)=>{
   const d=g<2?.77:g===2?1.57:g===3?2.19:g-.42
   note(t+k,d,m,.183,thin?'brass':p===3?'lead':'organ',-.13, k%8===0?-.053:0)
   note(t+k+.025,d*.93,m,thin?.062:.088,fanfare?'edge':'bow',.15,0,main,4)
   if((g>=3||p===4)&&!thin)note(t+k,d*.84,m-12,.091,'bow',.24)
   if(thin)note(t+k+1.51,d*.65,m+12,.084,'bell',.48)
   if(full&&g>1){
    const under=Math.max(...c.flatMap(n=>[n-12,n,n+12,n+24]).filter(n=>n<=m-3))
    note(t+k+.04,d*.87,under,.09,'organ',-.33)
   }
   note(t+k+1.5,d*.75,m,.031,'echo',.52)
  })
  for(const [i,k] of cuts.entries()){
   if(j===7&&k>=11)break
   const m=(k===3||k===11)?f:k===6?lo+12:lo
   note(t+k,gates[i],m,.274,'bass',0,.064)
   note(t+k,gates[i]*.72,m+12,.107,'wire',.08)
   if(!thin){
    const a=k===0||k===8
    for(const [n,y] of c.entries())if(a?n<3:n===0||n===2){
     note(t+k+.018*n,a?1.75:.86,y,a?.07:.052,'brass',n%2?.49:-.48)
    }
   }
  }
  // 右侧向下，左侧向上，回到 D。低谷时只留三声钟。
  if(thin){
   for(const k of [0,6,11])note(t+k,4,c[k?1:0]+24,.092,'bell',.52)
  }else for(let k=0;k<16;k++){
   if(j===7&&k>=11||!full&&p!==1&&k%2===0)continue
   const m=c[[3,2,1,0,1,2,3,1][k%8]]
   note(t+k,.8,m+(k%8===0?12:0),.066,k%2?'arp':'pluck',k<8?.49:-.46)
  }
  for(let k=0;k<16;k++){
   if(j===7&&k>=11){
    if(k!==13||p!==4)drum(t+k,'saabd'[k-11],p===4&&k>12?.25:.74)
    continue
   }
   if((thin?[0,6,11]:j%2===0?[0,3,6,8,11,14]:[0,2,5,7,8,10,14]).includes(k))drum(t+k,'k',.92)
   if(thin?k===8:k===4||k===12)drum(t+k,'s',.8)
   if(!thin&&k%2===0)drum(t+k,k===6&&j%2?'o':'h',.41)
   if(j===3&&k>=13)drum(t+k,'abd'[k-13],.68)
  }
  if(!j||j===4)drum(t,'c',.57)
 }
 print('locked13','驳回',.89)
}
locked()
