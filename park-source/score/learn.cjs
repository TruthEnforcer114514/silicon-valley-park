'use strict'
// 《这招我会了！》小调短版，保留起势、主题与完整终止。
// 144 BPM，6 小节，10 秒，按每拍 10 格匹配鲸鲸的 240 格演示。
const {spawnSync}=require('node:child_process'),assert=require('node:assert/strict')
const hz=48000,step=5000,pre=0,duration=96*step
const tau=2*Math.PI,{sin,cos,abs,max,min,pow,exp,floor}=Math
const buf=()=>[new Float32Array(duration),new Float32Array(duration)],main=buf()
const index=n=>n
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
 for(let i=0;i<count&&i+start<duration;i++){
  const tm=i/hz
  const env=min(1,i/att,(count-i)/rel)*(pl?.24+.76*exp(-tm*17):.74+.26*exp(-tm*20))*(vib?1-.038*floor(tm*7):1)
  phase+=freq*(1+(bend?bend*exp(-tm*80):0)+(vib&&tm>.135?.0046*sin(40*tm)*min((tm-.135)*11,1):0))
  const value=env*w[floor(phase)&2047],j=index(start+i)
  mix[0][j]+=L*value;mix[1][j]+=R*value
 }
}
let seed=29247
const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>10)/2097152-1
function drum(t,k,v=1,mix=main){
 const start=Math.round(step*(t+pre)),len=Math.round(hz*({k:.19,s:.21,h:.054,o:.20,c:.65,a:.18,b:.21,d:.22}[k]))
 let mem=0,lo=0,n=0,old=0
 const pan={c:-.23,h:.19,o:.15,a:-.28,b:.1,d:.27}[k]||0
 for(let i=0;i<len&&i+start<duration;i++){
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
  const j=index(start+i);mix[0][j]+=z*(1-pan);mix[1][j]+=z*(1+pan)
 }
}
// 主旋律用 G 自然小调，第二次回答和收尾在 D7 上用升 F，引回 G。
// 每个音依次记十六分格位置、主音高、时值、第二脉冲音高。
const hook=[[0,75,2.72,67],[3,74,.83,65],[4,75,1.78,67],[6,70,1.66,63],[8,74,4.38,67],[13,72,.84,63],[14,70,1.58,62]]
const answer=[[0,69,2.73,62],[3,74,.85,65],[4,75,1.54,67],[6,77,3.48,69],[10,81,1.62,74],[12,79,.83,70],[13,77,.84,69],[14,75,1.74,67]]
const lines=[
 hook,answer,
 [[0,74,3.48,65],[4,70,1.62,62],[6,65,1.74,58],[8,69,1.64,62],[10,70,2.65,65],[13,74,1.54,69],[15,77,.85,74]],
 [[0,79,5.49,70],[6,75,1.57,67],[8,74,2.57,66],[11,70,.82,62],[12,67,1.69,58],[14,74,1.62,66]],
 [[0,75,2.7,67],[3,74,.83,65],[4,75,1.7,67],[6,79,1.7,70],[8,82,3.71,75],[12,81,1.55,74],[14,79,1.76,72]],
 [[0,78,2.61,69],[3,74,.82,66],[4,75,1.73,67],[6,78,3.59,69],[10,81,1.57,74],[12,79,.83,70],[13,78,.83,69],[14,74,1.74,66]],
 [[0,70,1.62,62],[2,74,1.61,65],[4,79,3.49,70],[8,77,1.6,69],[10,79,2.55,70],[13,82,1.61,74],[15,81,.81,72]],
 [[0,79,2.62,72],[3,75,.82,69],[4,72,1.59,67],[6,69,1.61,63],[8,74,3.58,66],[12,69,1.55,62],[14,74,1.69,66]],
 [[0,75,2.65,67],[3,74,.79,65],[4,75,1.54,67],[6,70,1.57,63],[8,74,3.7,67],[12,75,1.55,70],[14,79,1.61,74]],
 [[0,77,2.56,69],[3,75,.8,67],[4,77,1.61,69],[6,81,1.62,72],[8,84,1.68,78],[10,81,.84,72],[11,78,.84,69]]
]
function call(t,m,d,lower,weight,voice='lead',echo=true){
 const strike=(t%16===0||t%16===6)
 note(t,d,m,weight,voice,-.125,strike?-.089:0)
 if(lower)note(t+.023,d*.936,lower,weight*.55,'duo',.275,strike?-.036:0)
 if(echo){
  note(t+1.53,d*.76,m,weight*.184,'echo',.52)
  if(d>2.5)note(t+3.05,d*.52,m-12,weight*.133,'bell',-.62)
 }
}
const spark=(t,seq,gap,strength,pan=.55)=>{
 for(let j=0;j<seq.length;j++){
  const a=seq[j]
  note(t+gap*j,gap*1.26,a,j%2?strength*.82:strength,'bell',pan*(j%2?1:-1),-.032)
 }
}
// 第一小节，双击、拾取音向上扫，短停之后进入主题。
for(const [t,m,n] of [[0,67,62],[1.5,74,67],[3,79,70]]){
 drum(t,'k',.86);drum(t,'s',.51)
 note(t,1.07,43,.287,'bass',0,.148)
 call(t,m,1,n,.212,'lead',false)
}
drum(0,'c',.62)
spark(4.5,[55,58,62,67,70,74,79,82],.44,.172)
note(4.5,3.23,31,.2,'bass',0,-.09)
drum(8,'k',.91);drum(8,'c',.51)
call(8,86,2.70,79,.153,'duo')
note(8,3,43,.265,'bass')
for(const [i,m] of [67,69,70,74].entries()){
 drum(12+i,['s','a','b','d'][i],.71)
 note(12+i,.87,m,.177,'edge',-.1,-.028)
}
const harmony={
 Cm:[36,55,58,63,67],Dm:[38,53,57,60,65],Bb:[34,53,57,62,65],Eb:[39,55,58,62,67],
 F:[41,53,57,60,67],D7:[38,54,57,60,62],DoverFs:[42,54,57,60,62],
 Gm:[31,55,58,62,67],Ahalf:[33,55,60,63,67]
}
const chart=[['Cm','Cm'],['Dm','F'],['Bb','Bb'],['Eb','DoverFs'],['Cm','Cm'],['D7','D7'],['Gm','Eb'],['Ahalf','D7'],['Eb','Eb'],['F','D7']]
const beat=['k..ks..kk.k.s...','k.k.s..k..k.s.k.','k...s.k.k..ks..k','k..ks...k.ks....']
for(const [bar,j] of [0,1,8,9].entries()){
 const t=16*(bar+1),hot=j>=4&&j<8,last=j===9,turn=j>=8
 for(const [k,m,d,q] of lines[j]){
  const pair=hot||turn||k===0||k===6||d>3.4
  call(t+k,m,d,pair?q:null,m>=81?.162:.187,turn?'duo':'lead',!last||k<8)
  if((hot||turn)&&d>2.48)note(t+k+.07,d*.77,m-12,.059,'brass',-.38)
 }
 for(let h=0;h<2;h++){
  const p=t+h*8,[root,...c]=harmony[chart[j][h]]
  const riff=turn?[[0,0,2.55],[3,12,.79],[4,0,2.62],[7,7,.76]]:
   h===0?[[0,0,1.8],[2,12,.78],[3,0,.73],[4,7,1.5],[6,12,1.69]]:
   [[0,0,1.79],[2,7,1.69],[4,12,1.62],[6,0,.74],[7,7,.74]]
  for(const [k,add,d] of riff){
   if(last&&h===1&&k>=4)continue
   const n=root+(add===7?(chart[j][h]==='DoverFs'?8:chart[j][h]==='Ahalf'?6:7):add)
   note(p+k,d,n,add===0?.276:.218,'bass',-.01,.064)
   if(!k&&hot)note(p+k,1.69,n+12,.062,'deep',-.25)
  }
  for(let k=0;k<8;k++){
   if(last&&h&&k>=4)continue
   if(turn){
    if(k%4===0)for(const n of [c[0],c[2]])note(p+k,3.43,n,.076,'pipe',.27)
    if(k%2===1)note(p+k,.74,c[k>>1]+12,.083,'bell',-.36)
   }else{
    const o=[0,2,1,2,3,2,1,2][k]
    if(k===0&&!hot)continue
    note(p+k,.8,c[o]+(hot&&h===1&&k>=4?12:0),k%2?.073:.093,'arp',.32)
   }
  }
 }
 if([0,4,8].includes(j))drum(t,'c',.53)
 for(let k=0;k<16;k++){
  if(last&&k>=12)continue
  if(k>=12&&(j===3||j===7)){
   drum(t+k,'sabd'[k-12],.69);continue
  }
  if(turn){
   if([0,3,8].includes(k))drum(t+k,'k',.87)
   if(k===4||k===10){drum(t+k,'s',.75);drum(t+k,'d',.42)}
  }else{
   const a=beat[j%4][k]
   if(a!=='.')drum(t+k,a,a==='k'?.89:.72)
   if(hot&&k%4===3)drum(t+k,'h',.27)
  }
  if(k%2===0)drum(t+k,k===14?'o':'h',k%4?.47:.27)
 }
}
// 最后一拍抽空，留给鲸鲸抬手。最后一小节落到 G 小调，顶声部定住。
const end=80
drum(end,'k',1);drum(end,'s',.70);drum(end,'c',.74)
note(end,9.6,31,.27,'bass',0,.102)
note(end,8.8,43,.125,'brass',-.22)
for(const [k,m] of [55,58,62,67].entries())note(end+.035*k,9.4-.38*k,m,.081,'pipe',k%2?-.38:.32)
call(end,79,7.95,70,.196,'lead',false)
// 延音先收，错开主声部和低音的释音，让八度尾响自然浮出来。
for(const a of main)for(let j=(end+4)*step;j<duration;j++)a[j]*=exp(-.39*((j/step-end)-4))
note(end+6.8,5.75,79,.115,'bell',-.31)
note(end+7.8,5.9,70,.085,'bell',.34)
spark(end+1,[67,70,74,79,82,86,91],.78,.101,.66)
note(end+7.5,4.45,91,.085,'bell',.35)
note(end+9.25,3.81,91,.033,'bell',-.45)

// 短立体声反射和尾音。在最后的留白前收住。
const pcm=Buffer.alloc(duration*8)
let peak=0,energy=0
for(let side=0;side<2;side++){
 let last=0,hp=0,lp=0
 const a=main[side],b=main[1-side]
 for(let j=0;j<duration;j++){
  const fade=min(1,(duration-j)/(hz*.12))
  const v=a[j]+.072*(b[j-2980-252*side]||0)+.049*(a[j-5839]||0)+.025*(b[j-8820]||0)
  hp=hp*.9965+v-last;last=v;lp+=.71*(hp-lp)
  const z=.905*Math.tanh(lp*1.049)*fade
  peak=max(peak,abs(z));energy+=z*z
  pcm.writeFloatLE(z,8*j+side*4)
 }
}
assert(peak<.92&&Number.isFinite(energy))
console.log('时长',duration/hz,'峰值',peak.toFixed(3),'RMS',Math.sqrt(energy/duration/2).toFixed(4))
const enc=spawnSync('ffmpeg',['-v','error','-ar','48000','-ac','2','-f','f32le','-i','pipe:0','-map_metadata','-1','-c:a','libopus','-b:a','192k','-fflags','+bitexact','-flags:a','+bitexact','-f','ogg','pipe:1'],{input:pcm,windowsHide:true})
if(enc.status!==0)throw Error(enc.stderr.toString())
module.exports=enc.stdout
if(require.main===module)require('node:fs').writeFileSync(process.argv[2],enc.stdout,{flag:'wx'})
