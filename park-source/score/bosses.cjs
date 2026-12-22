'use strict'
// 狂扁小模型 · 战斗配乐 12。原创旋律，沿用项目的脉冲波、三角波和合成鼓。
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
  const v=type==='bayan'?([0,1,.34,-.48,.19,-.12,.14,.21,.04,.089,.06,.038,-.06,.025][j]||0)*(1-(j/cap)**2):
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
 const start=Math.round((t+pre)*step),count=Math.round(len*step),w=wave(type,m),freq=hzOf(m+cents/100)/hz*2048,att=type==='bass'?72:type==='pipe'?1420:['brass','bayan','trumpet'].includes(type)?320:100,rel=min(count*.4,type==='pipe'?3700:570)
 const L=level*Math.sqrt(1-pan),R=level*Math.sqrt(1+pan)
 const vib=type==='bayan'||type==='trumpet'||type==='brass'||type==='lead'||type==='duo',pl=type==='arp'||type==='bell'||type==='echo'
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

// 《快门进行曲》D 小调。160 BPM，二拍子，64 小节。每一行写两小节。
// 铜管齐奏、短笛模仿和军鼓。重拍前留出十六分音符的收气。
function cat(){
 start(4500,512)
 const chords={
  d:[38,45,53,57,62,65],g:[31,38,55,58,62,67],A:[33,40,52,55,61,64],B:[34,41,53,58,62,65],
  F:[41,48,53,57,60,65],C:[36,43,52,55,58,64],E:[40,46,52,55,58,62],G:[43,50,55,59,62,67],
  D:[38,45,54,57,60,66],f:[41,48,53,56,60,65],x:[33,40,53,57,62,65]
 }
 // 起音格、音高。句末连线，短音强调军步。
 const a=[
  [[0,74],[3,69],[4,74],[6,77],[8,76],[11,74],[12,73],[14,69]],
  [[0,70],[3,67],[4,70],[6,74],[8,73],[12,69],[13,70],[14,72],[15,73]],
  [[0,74],[3,69],[4,74],[6,77],[8,81],[11,79],[12,77],[14,76]],
  [[0,74],[2,70],[4,67],[6,69],[8,73],[10,76],[12,74],[14,0]]]
 const b=[
  [[0,81],[6,79],[8,77],[11,76],[12,74],[14,70]],
  [[0,72],[2,76],[4,79],[7,77],[8,76],[12,72],[14,69]],
  [[0,70],[2,74],[4,79],[8,77],[11,76],[12,74],[14,72]],
  [[0,73],[3,74],[4,76],[6,77],[8,76],[12,69],[13,73],[14,76],[15,81]]]
 const c=[
  [[0,62],[2,65],[4,69],[6,74],[8,78],[11,74],[12,72],[14,69]],
  [[0,70],[4,67],[6,70],[8,74],[12,70],[14,67]],
  [[0,69],[3,65],[4,69],[6,72],[8,77],[11,72],[12,69],[14,65]],
  [[0,64],[2,67],[4,70],[6,74],[8,73],[12,69],[14,73]]]
 const e=[
  [[0,82],[4,81],[6,77],[8,79],[11,77],[12,74],[14,70]],
  [[0,81],[4,77],[6,76],[8,74],[12,69],[14,74]],
  [[0,79],[3,76],[4,74],[6,70],[8,69],[10,67],[12,65],[14,64]],
  [[0,61],[2,64],[4,69],[6,73],[8,76],[10,79],[12,81],[14,0]]]
 const form=[a,b,a,c,b,e,a,e]
 const h=new Map([[a,'dAgAdBgA'],[b,'FBCCgBAA'],[c,'dDggFFEA'],[e,'BgddExAA']])
 for(let p=0;p<form.length;p++){
  const soft=p===3,bright=p===2||p>=5
  for(let j=0;j<4;j++){
   const t=p*64+j*16,line=form[p][j],names=h.get(form[p]).slice(j*2,j*2+2)
   for(const [i,[k,m0]] of line.entries()){
    if(!m0)continue
    const m=m0+(p===4?-12:0),gap=(line[i+1]?.[0]??16)-k
    const d=gap===1?.79:gap===2?(k===6||k===14?1.65:1.38):gap===3?2.27:gap-.45
    const start=k%4===0,voice=soft?'duo':p===4?'brass':p===2?'lead':'trumpet'
    note(t+k,d,m,start?.198:.175,voice,-.13,start?-.064:0)
    note(t+k+1.51,d*.62,m,.034,'echo',.42)
    if(!soft&&(gap>2||k===6||bright&&k%2===0)){
     const cs=chords[form[p]===a&&j===3&&k>=12?'d':names[k>>3]].slice(2)
     let below=Math.max(...cs.flatMap(v=>[v-12,v,v+12,v+24]).filter(v=>v<=m-3))
     if([0,1,4].includes(p))below=m+(p===4?12:-12)
     note(t+k+.02,d*.91,below,.097,p===4?'lead':'edge',.28)
    }
    if((p===1||p===6)&&gap>2)note(t+k+.05,d*.87,m+12,.052,'bell',.54)
   }
   for(let l=0;l<2;l++){
    const u=t+l*8,[lo,fi,...q]=chords[names[l]]
    const close=form[p]===a&&j===3&&l===1
    const riff=soft?[[0,lo,2.7],[4,fi,2.7]]:
     [[0,lo,1.76],[2,lo+12,.83],[3,lo,.76],[4,fi,1.67],[6,lo,1.45]]
    for(const [k,n,d] of riff){
     note(u+k,d,close&&k>=4?38:n,k===0?.28:.223,'bass',.01,k===0?.083:0)
     if(k%4===0)note(u+k,d,(close&&k>=4?38:n)+12,.081,'wire',-.24)
    }
    for(const k of [2,6])for(let i=0;i<3;i++){
     note(u+k,1.19,close&&k>4?chords.d[2+i]:q[i],i===1?.078:.067,soft?'pluck':'bayan',.34)
    }
    if(bright||soft)for(const k of [1,3,5,7]){
     note(u+k,.87,(close&&k>=4?chords.d.slice(2):q)[[2,3,2,1][k>>1]]+(soft||p===6?12:0),soft?.083:.062,'pluck',-.42)
    }
    const fill=l===1&&j===3
    drum(u,'k',.98)
    if(!soft)drum(u+3,'k',.44)
    drum(u+4,'s',soft?.48:.83)
    if(!fill){
     for(const k of [0,2,4,6])drum(u+k,k===6&&j===1?'o':'h',k%4?.41:.31)
     if(!soft)for(const k of [3,7,7.52])drum(u+k,'s',k===7?.34:.22)
    }else if(p===7||p===2){
     for(const k of [4.5,5,5.5])drum(u+k,'s',.43)
     drum(u+6,'d',.73)
    }else for(let k=4;k<8;k++)drum(u+k,'sabd'[k-4],.72)
   }
   if(j===0)drum(t,'c',soft?.34:.65)
  }
 }
 hall()
 master('shutter12',main,duration,.986,true)
}
cat()

// 《后巷合唱团》E 小调，6/8 拍，附点四分音符每分钟 120 拍。
// 白龙领唱一句，三个桶边声部接尾句。两簧分置左右，拨弦做震音。
function dragon(){
 start(4000,672)
 const palette={
  e:[40,47,55,59,64],b:[35,42,54,57,63],a:[33,40,52,57,60],
  C:[36,43,52,55,60],G:[31,38,55,59,62],D:[38,45,54,57,60],
  F:[42,48,54,57,60],E:[40,47,56,59,62],m:[35,42,55,59,64]
 }
 const chant=[
  [[0,71],[2,72],[3,71],[4,67],[6,64],[10,67]],
  [[0,66],[4,63],[6,59],[8,63],[10,66]],
  [[0,67],[3,71],[4,76],[6,79],[9,78],[10,76]],
  [[0,75],[4,71],[6,0],[8,69],[10,71]],
  [[0,72],[2,71],[3,69],[4,67],[6,64],[10,67]],
  [[0,71],[4,67],[6,64],[8,67],[10,71]],
  [[0,69],[2,72],[4,76],[6,75],[8,72],[10,69]],
  [[0,67],[4,66],[6,64],[9,0]]]
 const reply=[
  [[0,76],[4,79],[6,81],[9,79],[10,76]],
  [[0,74],[3,71],[4,67],[6,71],[10,74]],
  [[0,78],[4,76],[6,74],[8,72],[10,69]],
  [[0,67],[3,71],[4,74],[6,79],[10,78]],
  [[0,76],[4,72],[6,69],[10,72]],
  [[0,71],[2,67],[4,64],[6,67],[9,69],[10,71]],
  [[0,72],[3,69],[4,66],[6,63],[8,66],[10,69]],
  [[0,71],[6,0],[8,71],[9,72],[10,71],[11,69]]]
 const bridge=[
  [[0,64],[2,68],[4,71],[6,74],[10,72]],
  [[0,72],[4,69],[6,64],[10,69]],
  [[0,66],[2,69],[4,72],[6,76],[8,74],[10,72]],
  [[0,71],[3,69],[4,67],[6,62],[8,67],[10,71]],
  [[0,76],[3,74],[4,72],[6,67],[9,69],[10,72]],
  [[0,71],[4,67],[6,64],[8,67],[10,71]],
  [[0,72],[2,76],[4,81],[6,78],[8,76],[10,72]],
  [[0,75],[4,71],[6,66],[9,69],[10,71]]]
 const tracks=[chant,reply,chant,bridge,reply,bridge,chant]
 const change=new Map([[chant,['ee','bb','ee','bb','aa','ee','Fb','me']],
 [reply,['aa','GG','DD','GG','aa','ee','Fb','bb']],
 [bridge,['EE','aa','DD','GG','CC','ee','FF','bb']]])
 function reed(t,d,m,v,breath){
  note(t,d,m,v,'bayan',-.22,breath?-.052:0,main,-4)
  note(t+.055,d*.95,m,v*.62,'bayan',.3,breath?-.028:0,main,6)
  note(t+1.84,d*.63,m,.033,'echo',.55)
 }
 for(let p=0;p<7;p++){
  const part=tracks[p],full=p===2||p>=5,whisper=p===4,pluck=p===3
  for(let j=0;j<8;j++){
   const t=(p*8+j)*12,line=part[j],names=change.get(part)[j]
   for(const [i,[k,m]] of line.entries()){
    if(!m)continue
    const accent=k%6===0,len=(line[i+1]?.[0]??12)-k,d=len-(len>2?.46:.2)
    const w=m-(whisper?12:0)
    if(pluck){
     for(let n=0;n<d-.3;n+=.75)note(t+k+n,.68,w,n===0?.207:.163,'pluck',n%1<.4?-.27:.28,n===0?-.043:0)
     note(t+k,d,w,.104,'edge',-.09)
    }else if(whisper||p===1)note(t+k,d,w,.19,whisper?'brass':'duo',-.12,accent?-.064:0)
    else reed(t+k,d,w,accent?.146:.13,accent)
    const chord=palette[names[k>=6?1:0]].slice(2)
    const below=Math.max(...chord.flatMap(v=>[v-12,v,v+12,v+24]).filter(n=>n<=m-3))
    if(full||len>=3&&!whisper){
     note(t+k+.035,d*.88,below,full?.102:.075,full?'brass':'duo',.22)
    }
    if(full&&accent)note(t+k,d*.88,m-12,.069,'pipe',-.27)
    if(whisper&&len>2)note(t+k+.33,d*.91,m,.084,'bell',.41)
   }
   // 每个答句尾端把脉冲短音交给左、中、右三个声道位置。
   if(j%2===1){
    const echoes=names[1]==='b'?[71,75,78]:names[1]==='G'?[71,74,79]:names[1]==='a'?[69,72,76]:[67,71,76]
    echoes.forEach((m,n)=>{
     const k=t+6+n*2
     note(k,1.3,m,.12,'pluck',(n-1)*.66,-.072)
     note(k+.12,1.15,m-12,.072,'edge',(n-1)*.39)
    })
   }
   for(let h=0;h<2;h++){
    const u=t+h*6,id=names[h],[root,fifth,...c]=palette[id],bass=h===0||names[0]!==names[1]?root:fifth
    note(u,whisper?3.58:2.22,bass,.269,'bass',0,.061)
    note(u,1.76,bass+12,.079,'deep',-.12,.041)
    if(!whisper)note(u+4,1.59,h===0?fifth:root,.185,'bass',0,.041)
    for(const k of [2,4]){
     for(const [n,m] of c.entries()){
      if(!full&&n===1)continue
      note(u+k+.026*n,1.18,m,full?.067:.074,whisper?'pluck':'bayan',k===2?-.31:.37)
     }
    }
    if((j%2||full)&&!whisper)for(let k=0;k<6;k++){
     note(u+k,.74,c[[0,1,2,1,0,2][k]]+(h?12:0),k%2?.069:.088,'pluck',.32)
    }
    if(h===0||!whisper)drum(u,'k',h===0?.91:.62)
    if(h===1)drum(u,'s',whisper?.43:.75)
    if(j===7&&h===1){
     for(let k=2;k<6;k++)drum(u+k,'sabd'[k-2],.67)
    }else{
     for(const k of [2,4])drum(u+k,(k===4&&h&&j%2)?'o':'h',whisper?.3:.46)
     if(!whisper&&j%2===0&&h===0)drum(u+5,'s',.29)
     if(full&&h===0)drum(u+3,'k',.62)
     if(full&&h===1)drum(u+3,'s',.28)
    }
   }
   if(!j&&!whisper)drum(t,'c',.5)
  }
 }
 hall()
 master('dragon12',main,duration,1.018,true)
}
dragon()
