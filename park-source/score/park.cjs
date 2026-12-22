'use strict'
// 《追着太阳跑》公园段，脉冲波、三角波和合成鼓。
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

// 《追着太阳跑》 公园至相馆，D 多利亚调式，120 BPM，40 小节。
// A 句反复弹回高音 A；B 句拉宽至两拍，间奏让短笛吹出相馆的四音动机。
function park(){
 start(6000,640)
 const A=[
  [0,69,2,74,5,72,6,69,8,65,10,67,11,69,14,74],
  [0,71,3,67,4,62,6,67,9,69,10,71,12,74,14,76],
  [0,77,3,76,4,74,6,69,8,72,11,69,12,67,13,69,14,72],
  [0,76,2,74,4,72,6,67,9,0,10,64,12,67,14,69],
  [0,69,2,74,5,72,6,69,8,65,10,67,11,69,14,77],
  [0,79,3,77,4,76,6,74,8,71,11,67,12,71,14,74],
  [0,73,3,69,4,76,6,73,8,81,11,79,12,77,14,76],
  [0,74,3,69,4,65,6,62,9,0,12,62,13,64,14,65,15,67]]
 const B=[
  [0,72,6,69,8,65,10,69,12,72,14,74],
  [0,76,5,74,6,72,8,67,11,64,12,67,14,72],
  [0,71,3,72,4,74,9,71,10,69,12,67,14,64],
  [0,69,5,67,6,65,8,64,10,65,11,67,12,69,14,72],
  [0,74,3,71,4,67,6,62,8,67,11,69,12,71,14,74],
  [0,79,4,76,7,72,10,67,12,72,14,76],
  [0,77,2,76,4,74,6,72,8,69,10,65,12,62,14,65],
  [0,64,4,69,6,73,8,76,11,0,13,73,14,69,15,67]]
 const C=[
  [0,74,3,69,4,74,6,77,8,76,11,0,12,72,14,69],
  [0,71,3,67,4,71,6,74,8,72,11,0,12,71,14,67],
  [0,69,3,65,4,69,6,72,8,74,12,69,14,65],
  [0,67,5,64,6,62,8,60,11,0,12,60,13,62,14,64,15,65],
  [0,67,2,71,4,74,6,79,10,77,12,76,14,74],
  [0,77,2,76,4,74,6,72,8,69,11,65,12,69,14,72],
  [0,71,3,67,4,64,6,62,8,64,10,67,12,71,14,74],
  [0,73,3,69,4,76,6,73,8,81,11,0,14,69,15,73]]
 const chord={
  d:[38,45,53,57,62,65],G:[31,38,55,59,62,67],F:[41,48,53,57,60,65],
  C:[36,43,52,55,60,64],A:[33,40,55,57,61,64],e:[40,47,52,55,59,62]}
 for(const [p,part] of [A,B,C,B,A].entries())for(const [j,line] of part.entries()){
  const t=(p*8+j)*16,h=(part===A?'dGFCdGAd':part===B?'FCedGCdA':'dGFCGFeA')[j]
  const [lo,f,...c]=chord[h],soft=p===2&&j<4,bright=p>=3,fill=j===7
  phrase(line,(k,m,g)=>{
   const v=soft?'pluck':part===B?'flute':p===4?'lead':'duo'
   const d=g<=1?.8:g<=3?g*.86:g-.45
   note(t+k,d,m,soft?.248:k%4?.157:.184,v,-.1,k%4===0?-.068:0)
   note(t+k+1.52,d*.72,m,.033,'echo',.54)
   if(g>2||soft)note(t+k+.045,d*.85,m-12,soft?.12:.064,soft?'flute':'pipe',.17)
   if(bright&&g>=2){
    const a=Math.max(...c.flatMap(n=>[n,n+12,n+24]).filter(n=>n<=m-3))
    note(t+k+.045,d*.92,a,.082,'bow',-.34)
   }
  })
  // 只在 A 段第 4、8 小节接住两次换气。最后一拍仍让给鼓花。
  if(part===A&&(j===3||j===7)){
   const short=j===3
   note(t+7.68,short?2.78:4.45,short?64:65,short?.071:.084,'pipe',-.20)
   if(!short)note(t+8.15,3.54,69,.053,'bow',.27,0,main,-3)
  }
  // 留出四分音符的重心，减掉贴着主旋律的十六分低音。
  const strides=j%2?[[0,lo,3.35],[4,f,1.67],[6,lo+12,1.46],[8,lo,3.35],[12,f,2.52]]:
   [[0,lo,3.44],[4,f,2.67],[8,lo,2.67],[12,lo+12,1.56],[14,f,1.33]]
  for(const [k,m,len] of strides){
   if(soft&&k%4||fill&&k>=12)continue
   note(t+k,len,m,.243,'bass',0,.055)
   if(k%4===0)note(t+k,len*.72,m+12,.054,'wire',-.21)
  }
  for(const k of [2,6,10,14]){
   if(soft&&k%8===6||fill&&k>=12)continue
   for(let l=0;l<2;l++)note(t+k+.035*l,1.68,c[l+(k%8===2?1:0)],.078,k%8===2?'edge':'pluck',k<8?.35:-.34)
  }
  if(soft||bright||part===B)for(let k=0;k<8;k++){
   if(fill&&k>=6)break
   if(!soft&&k%2===0)continue
   note(t+2*k+1,.85,c[[0,1,2,3,2,1,3,2][k]]+12,soft?.112:.059,'bell',k<4?-.48:.47)
  }
  for(let k=0;k<16;k++){
   if(fill&&k>=12){drum(t+k,'sabd'[k-12],.68);continue}
   if((j%2?[0,6,10]:[0,8]).includes(k)&&(!soft||k%4===0))drum(t+k,'k',.81)
   if(k===4||k===12)drum(t+k,'s',soft?.37:.62)
   if(k%2===0)drum(t+k,k===14&&j%2?'o':'h',k%4?.32:.16)
   if(k===7&&j===6)drum(t+k,'s',.2)
  }
  if(!j&&!soft)drum(t,'c',.46)
 }
 print('park13','追着太阳跑',1.229)
}
park()
