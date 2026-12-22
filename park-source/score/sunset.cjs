'use strict'
// 《日落之前》  狂扁小模型 · 硅谷乐园
// 《日落之前》主声部，延长领奏音符。 全部振荡器、锣鼓、音色及编曲由本文件生成。
// 保留副声部计算来维持鼓组随机序列，最终的副声部单独由 layer.cjs 导出。
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),assert=require('node:assert/strict')
if(!process.argv[2])throw Error('请使用 node tools/music.mjs')
const out=path.resolve(process.argv[2])
fs.mkdirSync(out,{recursive:true})
const hz=48000,step=hz/8,pre=30,loops=12,duration=(pre+loops*64)*step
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
  const v=low?(j%2?(j%4===1?1:-1)*1/(j**1.88):j===2?.23:j===4?.1:0):
   sin(Math.PI*duty*j)/(j**(type==='bell'?1.55:1.14))*(1-(j/cap)**2)*(.95+.05*cos(j))
  for(let i=0;i<w.length;i++)w[i]+=v*(low?sin:cos)(tau*j*i/2048)
 }
 for(let a of w)sum+=a*a
 const c=.53/Math.sqrt(sum/w.length)
 for(let j=0;j<w.length;j++)w[j]*=c
 table.set(id,w);return w
}
function note(t,len,m,level,type,pan=0,bend=0,mix=main){
 const start=Math.round((t+pre)*step),count=Math.round(len*step),w=wave(type,m),freq=hzOf(m)/hz*2048,att=type==='bass'?72:100,rel=min(count*.4,450)
 const L=level*Math.sqrt(1-pan),R=level*Math.sqrt(1+pan)
 const vib=type==='lead'||type==='duo',pl=type==='arp'||type==='bell'||type==='echo'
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
// 第 1 轮用键盘主题的八分音符，第 3 轮的上行与级进回落取原曲分解动机；其余为本场变奏。
const theme=[
 [74,75,72,70,75,75,74,75],[72,77,75,77,74,74,72,74],
 [70,74,69,70,72,72,70,72],[69,74,69,74,70,69,67,null]]
const runs=[[70,74,79,77,75,74,72,70],[69,72,77,75,74,72,70,69],[67,70,75,74,72,70,69,67],[66,69,74,72,70,69,67,62]]
// 切分问答、长线条、双声部、错位重复。数字按 MIDI，格长直接给出。
const lines=[
 [[74,4],[79,2],[81,1],[82,3],[79,2],[75,2],[72,2]],
 [[77,3],[76,1],[77,2],[81,2],[82,5],[77,1],[74,2]],
 [[75,3],[74,1],[75,2],[79,2],[81,2],[79,1],[78,1],[75,2],[72,2]],
 [[74,2],[69,1],[72,3],[69,2],[67,5],[58,1],[62,1],[67,1]]]
const cantus=[
 [[67,6],[74,2],[72,5],[70,1],[72,2]],
 [[69,4],[65,2],[69,2],[70,6],[74,2]],
 [[79,6],[77,1],[75,1],[72,3],[75,1],[79,2],[75,2]],
 [[78,4],[74,2],[72,2],[70,4],[69,2],[67,2]]]
const ramp=[
 [[67,2],[62,1],[67,3],[70,2],[72,2],[67,1],[72,3],[75,2]],
 [[77,2],[72,1],[77,3],[81,2],[82,2],[77,1],[74,3],[70,2]],
 [[75,2],[70,1],[75,3],[79,2],[81,2],[75,1],[72,3],[69,2]],
 [[66,2],[69,1],[72,3],[74,2],[79,3],[77,1],[74,2],[70,2]]]
const answer=[
 [[79,3],[74,1],[70,2],[74,2],[75,1],[77,1],[79,4],[75,2]],
 [[77,3],[72,1],[69,2],[72,2],[74,1],[75,1],[77,4],[74,2]],
 [[75,3],[70,1],[67,2],[70,2],[72,1],[74,1],[75,4],[72,2]],
 [[74,2],[72,1],[69,1],[66,2],[62,2],[67,6],[74,2]]]
const form=['theme','runway','runs','answer','cantus','ramp','break','theme','answer','ascend','runway','finish']
const groove=['k...s..kk.k.s...','k.k.s..k..k.s.k.','k...s.k..kk.s..k','k..ks...k.k.s...']
function melody(t,m,d,part,vol,voice,attack){
 if(m==null)return
 const cell=floor(t/8)%8
 // 只调领奏门限。原回声、八度铃和副轨仍按原谱的时值进入，避免延长一个音又多触发一颗铃。
 const j=Math.floor((t%16+.5)/2)
 let hold=d
 if(part===6)hold=(j===2||j===6)?1.80:1.48
 else if(part===0||part===2||part===7||part===11){
  const off=part===7||part===11
  if(off&&j===2)hold=1.43
  else if(off&&j===3)hold=2.29
  else if(d===1.54)hold=part===2?1.71:1.75
 }
 note(t,hold,m,vol,voice,-.09,attack?-.103:0)
 note(t+1.5,d*.9,m,.175*vol,'echo',.51)
 if(d>1.8)note(t+3,d*.48,m-12,.13*vol,'bell',-.48)
 const cs=chords[cell].flatMap(n=>[n,n+12,n+24])
 const b=Math.max(...cs.filter(n=>n<=m-3))
 // 极晚景追加另一条独立的脉冲声部，跟随主旋律下方的和声音，不重启循环。
 if(b>48&&t%2===0)note(t,Math.min(3.75,d),b,.097,'edge',.29,0,storm)
}
for(let p=0;p<loops;p++){
 const part=form[p],soft=p===4||p===6,hot=p===5||p>=8,one=p*64
 for(let i=0;i<8;i++){
  const t=one+i*8,b=roots[i],c=chords[i],end=i===7
  const riff=soft?[[0,0,3.5],[4,12,1.2],[6,7,1.55]]:hot?
   [[0,0,1.62],[2,12,.80],[3,0,.8],[4,0,1.42],[6,12,.74],[7,7,.7]]:
   [[0,0,1.72],[2,0,1.3],[4,12,.9],[5,0,.8],[6,0,1.61]]
  for(const [a,v,d] of riff){
   if(end&&a>=4&&p%2)continue
   note(t+a,d,b+(i===5&&v===7?6:v),.285*(v===0?1:.74)*(a===0?1:.86),'bass',0,a===0?.065:0)
  }
  if(end&&p%2)for(let j=0;j<4;j++)note(t+4+j,.91,[31,34,36,38][j],.27,'bass')
  // 内声部时而给出快速和弦，时而让给旋律和拳音。
  const arp=p===4?[0,2,1,2,3,2,1,2]:p===6?[0,1,2,3,2,1,0,1]:i%2?[1,2,3,2,0,1,2,1]:[0,2,1,2,3,2,1,2]
  for(let j=0;j<8;j++){
   if(end&&j>=4&&p%2)continue
   if([0,1,3,8,10].includes(p)&&[0,1,4,5].includes(j)){
    if(j===0||j===4)note(t+j,1.6,c[1],.073,'duo',.26)
    continue
   }
   const rise=(p===2||p===5||p===9)&&j>3?12:0
   note(t+j,.82,c[arp[j]]+rise,soft?.125:j%2?.072:.098,p===4?'bell':'arp',.29)
  }
  for(const a of [0,3,6])note(t+a,a===0?1.81:1.12,b+12,.073,'deep',-.19,0,storm)
  if(!end||p%2===0)for(const a of [2,6])note(t+a,1.38,c[a===2?1:2]+12,.058,'bell',-.48,0,storm)
 }
 // 主题的最后一个八分休止保留。内声部轻带一个 D，原鼓花照常落下。
 if([0,6,7,11].includes(p))note(one+62,1.93,62,.096,'duo',.22)
 for(let bar=0;bar<4;bar++){
  const t=one+bar*16
  const line=({runway:lines,cantus,ramp,answer})[part]?.[bar]
  if(line){
   let pos=0
   for(const [m,d] of line){
    melody(t+pos,m,d-(d>2?.22:.12),p,.187,p===4||p===8?'duo':'lead',pos===0)
    pos+=d
   }
   assert.equal(pos,16)
  }else{
   for(let j=0;j<8;j++){
    let m=(part==='runs'||part==='ascend'?runs:theme)[bar][j]
    if(m==null)continue
    if(p===6)m-=12
    let gate=p===6?1.12:j===0||j===4?1.88:1.54
    const off=(p===7||p===11)&&j===3?-.5:0
    if(part==='ascend'){
     const n=chords[bar*2+(j>>2)][(j%2)?0:1]+12
     melody(t+j*2,m,.87,p,.163,'lead',false)
     note(t+j*2+1,.77,n,.128,'duo',-.22)
    }else{
     melody(t+j*2+off,m,gate,p,p===6?.156:.192,p===2||p===7?'duo':'lead',j===0)
     if((p===7||p===11)&&j!==3)note(t+j*2,.93,m-12,.076,'deep',.12)
    }
   }
  }
  const beat=groove[(bar+p%2)%4]
  for(let j=0;j<16;j++){
   const fill=bar===3&&j>=12&&p%2===1
   if(!fill&&beat[j]!=='.'&&(!soft||j%4===0&&p!==6))drum(t+j,beat[j],beat[j]==='k'?.88:.78)
   if(fill)drum(t+j,['s','a','b','d'][j-12],.76)
   if(j%2===0&&!fill)drum(t+j,j===14&&bar%2===0?'o':'h',(j%4?.48:.29)*(soft?.67:1))
   if(!soft&&j===15&&!fill&&bar%2===1)drum(t+j,'s',.25)
   if(j%2===1)drum(t+j,'h',.36,storm)
   if(j===3||j===10&&beat[j]==='.')drum(t+j,'k',.66,storm)
   if(soft&&j%8===4)drum(t+j,'s',p===6?.76:.28,storm)
  }
  if(!bar&&!soft)drum(t,'c',.59)
  if(!bar&&soft)drum(t,'c',.55,storm)
 }
}
// 引子 3.75 秒只奏一次。前三个音留一点间隙，低音照常断奏。
for(const [j,m,d] of [[0,43,3],[4,43,2],[8,50,2],[12,51,2],[14,50,3],[18,38,2],[21,38,2],[24,38,2],[27,38,2]]){
 note(j-pre,d-.09,m,.255,'bass');drum(j-pre,j===4?'s':'k',.72)
}
for(const [j,m,d] of [[0,67,3],[4,74,2],[7,79,4],[12,75,2],[14,74,4],[18,69,2],[20,72,2],[22,74,2],[24,78,2],[26,81,1],[27,78,1],[28,74,1],[29,69,1]])note(j-pre,j<12?d+.64:d-.14,m,.176,'lead',-.1,-.06)
for(let j=0;j<30;j++){
 note(j-pre,.78,chords[j<12?0:j<14?4:6][j%4],.092,'arp',.31)
 if(j%2===0)drum(j-pre,'h',.44)
 if(j>=26)drum(j-pre,['s','a','b','d'][j-26],.82)
}
// 双声道信号限幅前的短延时已按乐段长度回卷。两条 Opus 共用同一采样时钟。
function render(){
 const res=Buffer.alloc(duration*8)
 for(let ch=0;ch<2;ch++){
  let low=0,prev=0,hp=0
  for(let j=0;j<duration;j++){
   const v=main[ch][j]
   hp=hp*.996+v-prev;prev=v
   low+=.71*(hp-low)
   res.writeFloatLE(Math.tanh(1.09*low)*.85,j*8+ch*4)
  }
 }
 const dest=path.join(out,'parkStem06.ogg')
 const args=['-loglevel','error','-n','-f','f32le','-ar',String(hz),'-ac','2','-i','pipe:0','-c:a','libopus','-b:a','144k','-vbr','on','-frame_duration','20','-fflags','+bitexact',dest]
 const run=spawnSync('ffmpeg',args,{input:res,windowsHide:true})
 if(run.status!==0)throw Error(run.stderr?.toString()||String(run.error))
 console.log(path.basename(dest),fs.statSync(dest).size,'字节',duration/hz,'秒')
}
render()
