'use strict'
// 《嘘》标题循环，脉冲波、鼓组与升降音。
// 用 node tools/music.mjs 合成，无需外部音色库。
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),assert=require('node:assert/strict')
if(!process.argv[2])throw Error('请使用 node tools/music.mjs')
const out=path.resolve(process.argv[2])
fs.mkdirSync(out,{recursive:true})
const hz=48000,step=hz/8,pre=0,duration=256*step
const tau=2*Math.PI,{sin,cos,abs,max,min,pow,exp,floor}=Math
const buf=()=>[new Float32Array(duration),new Float32Array(duration)],main=buf(),storm=buf()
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
  const v=type==='pipe'?([0,1,.54,.14,.36,.04,.096,0,.062][j]||0):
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
function note(t,len,m,level,type,pan=0,bend=0,mix=main){
 const start=Math.round((t+pre)*step),count=Math.round(len*step),w=wave(type,m),freq=hzOf(m)/hz*2048,att=type==='bass'?72:type==='pipe'?1420:type==='brass'?460:100,rel=min(count*.4,type==='pipe'?3700:570)
 const L=level*Math.sqrt(1-pan),R=level*Math.sqrt(1+pan)
 const vib=type==='brass'||type==='lead'||type==='duo',pl=type==='arp'||type==='bell'||type==='echo'
 let phase=0
 for(let i=0;i<count;i++){
  const tm=i/hz
  const env=min(1,i/att,(count-i)/rel)*(pl?.24+.76*exp(-tm*17):.74+.26*exp(-tm*20))*(vib?1-.038*floor(tm*7):1)
  phase+=freq*(1+(bend?bend*exp(-tm*80):0)+(vib&&tm>.135?.0046*sin(40*tm)*min((tm-.135)*11,1):0))
  const value=env*w[floor(phase)&2047],j=index(start+i,t<0)
  mix[0][j]+=L*value;mix[1][j]+=R*value
 }
}
let seed=29247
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
// 每格十六分音符。Gm / Cm / F7 / Bb / Eb / Aø7 / D7 / Gm
const roots=[43,36,41,34,39,33,38,31]
const chords=[[55,58,62,67],[55,60,63,67],[53,57,60,63],[53,58,62,65],[55,58,63,67],[55,57,60,63],[54,57,60,62],[55,58,62,67]]

// 16 小节，慢半拍。低声部在左，高声部在右，第三轮对位。
// 一格 1/8 秒 = 三帧。起句闪光分别落在 7、30、44、48、57 帧，START 于 71 帧落稳。
const opening=[
 [[50,2],[55,5],[null,1],[60,2],[67,2],[75,2],[72,2]],
 [[77,3],[75,1],[72,3],[69,1],[70,6],[65,2]],
 [[67,3],[63,1],[70,2],[67,2],[69,4],[72,2],[75,2]],
 [[74,3],[69,1],[66,2],[69,2],[67,6],[62,2]]]
const crown=[
 [[70,3],[69,1],[67,3],[74,1],[75,5],[74,1],[72,2]],
 [[69,3],[70,1],[72,2],[77,2],[74,6],[70,2]],
 [[75,3],[74,1],[70,3],[67,1],[69,3],[72,1],[75,2],[79,2]],
 [[78,5],[75,1],[74,2],[79,6],[77,1],[75,1]]]
const middle=[
 [[74,5],[75,1],[74,1],[70,1],[72,4],[67,2],[63,2]],
 [[65,3],[67,1],[69,2],[72,2],[70,6],[69,2]],
 [[67,2],[70,3],[75,1],[74,1],[70,1],[72,3],[69,1],[67,2],[63,2]],
 [[62,2],[66,2],[69,2],[72,2],[70,3],[69,1],[67,2],[62,2]]]
const end=[
 [[70,3],[69,1],[67,2],[74,2],[75,3],[74,1],[72,2],[79,2]],
 [[81,3],[79,1],[77,2],[75,2],[74,5],[70,1],[74,2]],
 [[79,3],[77,1],[75,2],[74,2],[72,3],[75,1],[79,2],[81,2]],
 [[78,4],[74,2],[72,2],[69,6],[null,2]]]
const response=[
 [55,58,62,58,55,60,63,67],[60,57,53,57,58,62,65,62],
 [63,58,55,58,57,60,63,67],[66,62,60,57,55,58,62,65]]
function call(t,m,d,voice,level,side){
 if(!m)return
 const gate=d-(d>2?.36:.16)
 note(t,gate,m,level,voice,side,voice==='brass'?-.03:-.015)
 note(t+1.54,gate*.88,m,level*.185,'echo',side*-.9)
 note(t+3.07,gate*.69,m,level*.081,'bell',side*.76)
}
for(let q=0;q<4;q++){
 const offset=q*64,mel=[opening,crown,middle,end][q]
 for(let i=0;i<8;i++){
  const cell=(q===3&&i===7)?6:i,b=roots[cell],c=chords[cell],t=offset+8*i
  const first=q===0&&i<2,last=t===248
  for(let j=0;j<3;j++)note(t+(j*.04),last?6.35:8.2,c[j]-12,j===1?.093:.081,'pipe',j===1?-.45:.42)
  note(t,first?6.85:last?5.89:5.37,b,.242,'bass',0,.046)
  if(!first&&!last)note(t+6,1.57,b+(cell===5?6:7),.162,'bass')
  if(!first){
   if(q!==2)note(t,3.54,b+12,.097,'brass',-.25)
   const fill=q===0?[4,5,6,7]:q===2?[0,2,4,6]:q===1?[0,2,3,4,6,7]:[0,1,2,3,4,5,6,7]
   for(const j of fill){
    if(last&&j>4)continue
    const k=[0,2,1,2,3,2,1,2][j]
    note(t+j,.84,c[k]+(q===2||q===3&&j>3?12:0),q===2?.071:.085,'arp',.36)
   }
  }
  if(q===2)continue
  if(i%2===0)drum(t,'k',.93)
  else if(i!==1||q!==0){drum(t,'s',.68);drum(t,'d',.5)}
  if(q===1||q===3){
   for(const j of [0,2,4,6])if(!(last&&j>=4))drum(t+j,j===6&&i%2?'o':'h',j===4?.46:.3)
   if(i%2===0)drum(t+6,'k',.54)
   if(i===5)drum(t+5,'s',.31)
  }
 }
 for(let bar=0;bar<4;bar++){
  const t=offset+bar*16
  let j=0
  for(const [m,d] of mel[bar]){
   const low=(q===0&&(bar>=2||bar===0&&j<10))||q===2
   call(t+j,m,d,low?'brass':q===1?'duo':'lead',low?.203:.171,low?-.22:.125)
   if(m&&d>=3){
    const space=m<=62?12:0
    note(t+j+.042,d*.70,m+space,.061,q===2?'bell':'pipe',low?.36:-.32)
    if(q!==2)note(t+j+.065,d*.6,m+12,.053,'bell',low?-.52:.41)
   }
   if(q===3&&m)note(t+j,d-.22,m-12,.082,'brass',-.27)
   j+=d
  }
  assert.equal(j,16)
  if(q===2||q===3&&bar<3)response[bar].forEach((m,k)=>{
   note(t+2*k,k%2?1.34:1.64,m+(q===2?0:-12),q===2?.114:.094,q===2?'duo':'wire',.22)
  })
 }
 if(q!==2)drum(offset,'c',q?.58:.36)
}
// 武峰低音落下，鲸鲸上行。接字标两响和算力卡的闪光。
for(const [f,n] of [[7,43],[30,48],[44,48],[48,41],[57,53],[71,46]]){
 const t=f/3
 drum(t,f===44?'s':'d',f===57?.38:.74)
 note(t,1.75,n+12,.105,'deep',-.18)
}
for(const [t,m] of [[8,60],[8.5,63],[9,67],[9.5,72],[10,75],[19,84],[19.5,87],[20,89],[23.66,82],[24,86]])note(t,1.33,m,.108,'bell',.47)
// 只给标题的持续声部一点左右交错的房间反射。整个尾声回绕到开头。
const early=main.map(a=>a.slice())
for(const [sec,vol] of [[.063,.084],[.097,.065],[.18,.05],[.246,.052],[.377,.031],[.503,.023]])for(let ch=0;ch<2;ch++){
 const shift=Math.round((sec+ch*.012)*hz)
 for(let j=0;j<duration;j++)main[ch][(j+shift)%duration]+=early[1-ch][j]*vol
}
for(const t of [60,124,188,252]){
 const v=t===188?.87:t===252?.50:.58
 ;['s','a','b','d'].forEach((k,i)=>drum(t+i,k,v))
}

function encode(name,pcm){
 const dest=path.join(out,name)
 const run=spawnSync('ffmpeg',['-loglevel','error','-n','-f','f32le','-ar',String(hz),'-ac','2','-i','pipe:0',...(name.endsWith('.mp3')?['-c:a','libmp3lame','-b:a','256k']:['-c:a','libopus','-b:a','160k','-vbr','on','-frame_duration','20']),dest],{input:pcm,windowsHide:true})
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
master('titleStem08',main,duration,1.01,true)
