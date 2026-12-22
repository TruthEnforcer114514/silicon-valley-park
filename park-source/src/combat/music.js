function soundtrack06(){
 const pickup=3.75,period=96,parkLen=80,hit=119/24,title=32,screen=252/24
 let phase=0,shade=0,battle=false,blocked=false,group=null
 let button=false,cursor=0,level=42,save=42,muted=false,offline=false,serial=0,failed=''
 const buffers=Array(12).fill(null)
 let riverLevel30=1
 let exitBank27
 function primeExit30(){
   if(!exitBank27)exitBank27=[[57,0,__base64("audio/effects/exit57.pcm")],[66,0,__base64("audio/effects/exit66.pcm")],[78,0.17,__base64("audio/effects/exit78.pcm")],[119,0.1,__base64("audio/effects/exit119.pcm")]].map(([frame,lead,b64])=>{
     const s=atob(b64),clip=ac.createBuffer(1,s.length/2,48000),data=clip.getChannelData(0)
     for(let j=0;j<data.length;j++)data[j]=(((s.charCodeAt(2*j+1)<<24)>>16)|s.charCodeAt(2*j))/32768
     return {clip,frame,from:frame/24-hit-lead}
   })
 }
 function exitCues27(now,fx,sources){
   primeExit30()
   for(const {clip,from} of exitBank27){
     const delay=from-cursor
     if(-delay>=clip.duration)continue
     const node=ac.createBufferSource()
     node.buffer=clip;node.connect(fx)
     node.start(now+Math.max(0,delay),Math.max(0,-delay))
     sources.push(node)
   }
 }
function bakeRide30(ctx,bank,speed){
 const rate=48000,step=rate/24,start=9,len=(107-start)*step
 const clip=ctx.createBuffer(2,len,rate),l=clip.getChannelData(0),r=clip.getChannelData(1)
 const tau=2*Math.PI,s=Math.sin,cap=x=>Math.max(0,Math.min(1,x))
 const smooth=x=>{x=cap(x);return x*x*(3-2*x)}
 let seed=316
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1)
 function put(i,v,pan){l[i]+=v*Math.sqrt(1-pan);r[i]+=v*Math.sqrt(1+pan)}
 function replay(frame,f,level,pan,pitch=1){
  const src=bank.find(b=>b.frame===frame),a=src.clip.getChannelData(0)
  // 原车门有 170 ms 门扇前摇，卡住锁舌主峰，不能把整段起点落在第 78 格。
  const at=Math.round((f-start)*step+rate*(src.from+(119-frame)/24)/pitch)
  for(let i=at,j=0;i<len&&j<a.length-1;i++,j+=pitch){
   const k=j|0
   put(i,level*(a[k]+(a[k+1]-a[k])*(j-k)),pan)
  }
 }
 function knock(f,pan,vol,ms,hz,tail,noise){
  const at=Math.round((f-start)*step),n=ms*48
  let phase=0,lo=0
  for(let j=0;j<n&&at+j<len;j++){
   const a=j/n
   phase+=tau*(tail+(hz-tail)*(1-a)**4)/rate
   lo=.61*lo+.39*rand()
   put(at+j,vol*(s(phase)+noise*lo)*Math.min(1,j/64)*Math.exp(-5*a)*(1-a**6),pan)
  }
 }
 function air(f,to,pan,vol,cut,grit=0){
  const at=Math.round((f-start)*step),n=Math.round((to-f)*step)
  let lo=0,body=0
  for(let j=0;j<n&&at+j<len;j++){
   const a=j/n,z=rand()
   lo+=cut*(z-lo);body+=cut*.22*(lo-body)
   put(at+j,vol*(lo-body+grit*(z-lo))*s(a*Math.PI)**2,pan)
  }
 }
 // 爸爸蹬地、翻身入座。用底盘晃动接住落座那一拍。
 replay(66,14,.82,-.25,1.12)
 air(13,21,-.25,.16,.08)
 air(27,38.6,-.34,.185,.105)
 replay(66,38,1.12,-.35,.82)
 knock(38,-.34,.27,270,156,50,.54)
 knock(38.45,-.35,.096,95,510,149,.72)
 knock(41.4,-.32,.087,195,126,72,.32)
 // 跟同一份轮速。第一段近身，第二段关门后驶出画面，避免复用混有撞击声的开场成品。
 let distance=0,phase=0,wind=0,road=0
 for(let i=(38-start)*step;i<len;i++){
  const f=i/step+start,k=Math.floor(f),t=i/rate
  const a=speed[k-45]??(k<45?0:speed.at(-1)),v=a+(f-k)*((speed[k-44]??a)-a)
  distance+=v/step
  const pan=-.36+1.16*smooth(distance/1550)
  const up=smooth((f-39)/7),go=smooth((f-77)/9),out=smooth((f-91)/15)
  const rev=39+13*up+v*1.53+13*go-49*out-14*smooth((f-86)/2)
  phase+=tau*(rev+1.3*s(t*28))/rate
  const z=rand()
  wind=.91*wind+.09*z;road=.72*road+.28*z
  const pass=smooth((f-38)/4)*(1-out)
  const gas=.047+.030*up+.048*cap(v/40)+.016*go-.056*smooth((f-58)/10)*(1-go)
  const motor=s(phase)+.54*s(phase*2)+.26*s(phase*3)+.13*s(phase*5)+wind*1.8
  put(i,pass*(gas*motor+.074*cap(v/54)*(road-wind)),pan)
 }
 air(44.5,53,-.26,.128,.23,.04)
 air(49,57,-.19,.074,.16)
 // 第 70 格抓门把，71 开门，72–75 滑入，76 落座，78 扣门，79 再提速。
 air(67,70.25,.14,.21,.2)
 replay(57,70,1.65,.13)
 knock(70,.12,.115,111,1710,922,.47)
 knock(70.48,.13,.09,108,826,380,.41)
 knock(71.14,.14,.081,84,444,203,.52)
 air(71.35,75.7,.15,.189,.15,.038)
 replay(66,76,.94,.19,.94)
 knock(76,.19,.112,123,146,58,.28)
 replay(78,78,.94,.22)
 knock(78.26,.22,.053,84,720,356,.67)
 air(79,86,.26,.094,.20,.02)
 air(83,94,.38,.103,.25,.03)
 return clip
}
function rideSync30(){
 let bed=null,live=null
 function stop(){
  if(!live)return
  const {src,g}=live,now=src.context.currentTime
  g.gain.cancelScheduledValues(now)
  g.gain.setTargetAtTime(0,now,.003)
  src.stop(now+.021)
  live=null
 }
 function follow(part,f,hold){
  if(!part||hold||offline||document.hidden||!ac||ac.state!=='running'||f>=107){
   stop();return
  }
  if(live&&live.part!==part)stop()
  if(live)return
  if(!bed){
   primeExit30()
   bed=bakeRide30(ac,exitBank27,roadSpeed30)
  }
  if(f<5)return
  const now=ac.currentTime,offset=(f-9)/24
  const src=ac.createBufferSource(),g=ac.createGain()
  src.buffer=bed;src.connect(g);g.connect(mix23().sfx)
  if(offset>0){g.gain.value=0;g.gain.setTargetAtTime(1,now,.002)}
  src.onended=()=>{src.disconnect();g.disconnect()}
  src.start(now+Math.max(0,-offset),Math.max(0,offset))
  live={part,src,g}
 }
 return {follow,stop}
}
 const roadSpeed30=[3,6,10,15,20,25,29,32,34,36,40,40,40,40,37,36,34,31,28,24,21,19,18,17,16,15,14,13,12,12,12,12,12,12,15,16,17,18,20,22,24,27,30,33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81],ride30=rideSync30()
 let reward12=false
 const roads=p=>p===2||p===10
 const boss=p=>p===5||p===6||p===7||p===11
 const bookmark={2:0,10:0}
 const loops={
  2:{song:'park',index:6,len:parkLen},
  6:{song:'twinCat',index:7,len:48},7:{song:'dragon',index:8,len:56},
  10:{song:'river',index:9,len:102.4},11:{song:'locked',index:10,len:60}
 }
 const wrap=n=>phase===3||phase===8?n:loops[phase]?n%loops[phase].len:phase===5?(n<pickup+period?n:pickup+(n-pickup)%period):n%parkLen
 const song=()=>phase===8?'learn':loops[phase]?loops[phase].song:!phase?'off':phase===3?(at()>=screen?'title':'intro'):phase===5?'sunset':phase===4?'motor':'park'
 const at=()=>group?wrap(cursor+Math.max(0,ac.currentTime-group.at)):cursor
 function stop(reset=false,blend=false,passing=false){
  if(group){
   cursor=at()
   const {gain,sources}=group,now=ac.currentTime
   group.fx.gain.setTargetAtTime(0,now,.003)
   gain.gain.cancelScheduledValues(now)
   gain.gain.setTargetAtTime(0,now,passing?.076:blend?.014:.002)
   for(const s of sources){
    s.onended=()=>s.disconnect()
    s.stop(now+(passing?.45:blend?.085:.04))
   }
   group=null
  }
  if(reset)cursor=0
 }
 function levels(fresh=false){
  if(!group)return
  const t=ac.currentTime
  group.gain.gain.setTargetAtTime(muted?0:level*.01*(phase===10?riverLevel30:1)*(phase===8?.85:phase===5?.82:boss(phase)?.90:battle?.77:1),t,fresh?.004:muted?.012:phase===10&&riverLevel30<1?.023:.067)
  group.fx.gain.setTargetAtTime(muted?0:1,t,.004)
  group.add.gain.setTargetAtTime(shade,t,.35)
 }
 function begin(){
  const bank=buffers
  if(!ac||ac.state!=='running'||!phase||blocked||offline)return
  if(group){if(group.road30&&bank[6])group.road30();return}
  if(!music30.playable())return
  let road30=null
  const now=ac.currentTime+.008,gain=ac.createGain(),add=ac.createGain(),fx=ac.createGain(),sources=[]
  gain.gain.value=0;add.gain.value=shade;gain.connect(mix23().score);add.connect(gain)
  fx.gain.value=muted?0:1;fx.connect(mix23().sfx)
  function play(i,dest,t,offset,a,b,duration){
    if(!bank[i])return
   const s=ac.createBufferSource()
   s.buffer=bank[i]
   if(b){s.loop=true;s.loopStart=a;s.loopEnd=b}
   s.connect(dest)
   if(duration!==undefined)s.start(t,Math.max(0,offset),duration)
   else s.start(t,Math.max(0,offset))
   sources.push(s)
  }
  function sound(i,vol,t,offset,duration){
   const filter=ac.createGain()
   filter.gain.value=vol;filter.connect(fx)
   play(i,filter,t,offset,0,0,duration)
  }
  if(phase===3){
   // 原动作声只覆盖云端和剪彩，合屏自带的鼓点和闪光声留给《嘘》。
   const wait=Math.max(0,screen-cursor)
   if(wait>0)sound(3,.32,now,cursor,wait)
   play(2,gain,now+wait,Math.max(0,cursor-screen)%title,0,title)
  }else if(phase===8){
   play(11,gain,now,cursor)
  }else if(loops[phase]){
   const {index,len}=loops[phase]
   play(index,gain,now,cursor,0,len)
  }else if(phase===5){
   play(0,gain,now,cursor,pickup,pickup+period)
   play(1,add,now,cursor,pickup,pickup+period)
  }else{
   // 只有按下 START 才有半秒按键转场。直达和 R 重开直接发车。
   const tap=cursor+hit+.5,car=cursor+hit
   if(button&&tap<.37)sound(4,.57,now,tap)
   if(cursor<0)sound(5,.76,now+Math.max(0,-car),car)
   if(phase===4||phase===1)exitCues27(now,fx,sources)
   // 双拳接触的闪光是唯一入拍点。车段不挂任何音乐。
   const time=now+Math.max(0,-cursor),offset=Math.max(0,cursor)
   if(bank[6])play(6,gain,time,offset,0,parkLen)
   else road30=()=>{
    const t=Math.max(time,ac.currentTime+.008)
    play(6,gain,t,(offset+t-time)%parkLen,0,parkLen)
    group.road30=null
   }
  }
  group={sources,at:now,gain,add,fx,road30};serial++;levels(true)
 }







   const stems=[['parkStem06',99.75],['sunStem06',99.75],['titleStem08',title],['foley09',14],['start09',.37],['motor09',hit],['park13',parkLen],['shutter12',48],['dragon12',56],['river13',102.4],['locked13',60],['fastLearn20',10]]
   const decode=async i=>{
    const [id,len]=stems[i]
    const base=document.getElementById(id).textContent.trim()
    let bytes
    if(typeof Uint8Array.fromBase64==='function')bytes=Uint8Array.fromBase64(base)
    else{
     const bin=atob(base)
     bytes=new Uint8Array(bin.length)
     for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i)
    }
    const b=await ac.decodeAudioData(bytes.buffer)
    if(Math.abs(b.duration-len)>.015)throw Error(id+' 配乐长度不符')
    return b
   }
function musicWindow30(){
 // 顺序就是预热优先级。标题保留 START、引擎、碰拳需要的音源。
 // 双子猫 战预留习得短曲，白龙战预留终战的两条声部；未持针绕行只需要白龙和 小克 常态。
 const title30=[3,2,4,5,6],start30=[4,5,6],ride=[5,6],road=[6]
 const photo=[6,7,11],twinCat=[7,11,6],learn=[11,9],river=[9],late=[9,8]
 const alley=[8,10],ticket=[10,8],dragon=[8,0,1],pin=[0,1,10],letter=[10,0,1],sunset=[0,1],none=[]
 const needed={1:road,2:road,3:[3,2],4:[4,5],5:sunset,6:[7],7:[8],8:[11],10:river,11:[10]}
 const pending=new Set(),errors=new Uint8Array(stems.length)
 let wanted=none,hooked=false,scheduled=false,stats=null,again=0
 function choose(play,scene,hasPin,final){
  if(final||play===5)return sunset
  if(play===3||!play&&window.intro08?.on)return title30
  if(play===4)return phase===3||phase===4&&button?start30:ride
  if(play===1)return road
  if(play===2)return scene>=2?photo:road
  if(play===6)return twinCat
  if(play===8)return learn
  if(play===10)return scene>=8?late:river
  if(play===7)return dragon
  if(play===11)return hasPin?letter:ticket
  if(hasPin)return pin
  if(scene>=9)return scene>=10?ticket:alley
  if(scene===3)return river
  return none
 }
 function select(play,scene,hasPin,final){
  const next=choose(play,scene,hasPin,final)
  if(wanted===next)return
  wanted=next
  // 正在淡出的声源持有自己的引用，原 stop() 仍会在淡出结束时逐个 disconnect。
  for(let i=0;i<buffers.length;i++)if(!wanted.includes(i)){
   buffers[i]=null
   errors[i]=0
  }
  if(!wanted.some(i=>errors[i]>=2))failed=''
  stats=null
  queue()
 }
 const settled=i=>!!buffers[i]||errors[i]>=2
 function queue(){
  if(!hooked||offline||scheduled||pending.size>=2||!wanted.length)return
  scheduled=true
  // 跳转入口的一次同步调用可能路过好几处坐标，只响应最后一处。
  queueMicrotask(()=>{
   scheduled=false
   if(offline)return
   for(const i of wanted){
    if(pending.size>=2)break
    if(!settled(i)&&!pending.has(i))load(i)
   }
  })
 }
 async function load(i){
  pending.add(i)
  stats=null
  try{
   const buffer=await decode(i)
   if(wanted.includes(i)){buffers[i]=buffer;errors[i]=0}
  }catch(e){
   // 解码不支持中途取消，离幕后弃掉结果。仍在本幕的轨道立即重试一次。
   if(wanted.includes(i)&&++errors[i]===2){
    failed='本段声音读取失败 '+stems[i][0]
    again=performance.now()+5000
    console.warn(failed,e)
   }
  }finally{
   pending.delete(i)
   stats=null
   queue()
  }
  begin()
 }
 function warm(){
  if(!ac||offline)return
  if(!hooked){
   if(document.readyState==='loading'&&!document.getElementById('locked13')){
    document.addEventListener('DOMContentLoaded',warm,{once:true})
    return
   }
   hooked=true
   ac.addEventListener('statechange',warm)
   if(!wanted.length&&window.intro08?.on)select(3)
  }
  // 后台唤醒或玩家下次操作可恢复临时错误，不因一个坏轨道阻塞整局。
  if(failed&&performance.now()>=again){
   for(const i of wanted)if(errors[i]>=2)errors[i]=0
   failed=''
  }
  queue()
  begin()
 }
 function playable(){
  const list=phase===4&&!button?[5]:needed[phase]
  return list&&list.every(settled)&&(list.some(i=>buffers[i])||phase===4&&!!buffers[6])
 }
 function read(){
  if(!stats){
   const ready=[]
   let bytes=0
   buffers.forEach((b,i)=>{if(b){ready.push(i);bytes+=b.length*b.numberOfChannels*4}})
   stats=Object.freeze({ready:Object.freeze(ready),pending:Object.freeze([...pending]),mib:+(bytes/1048576).toFixed(2)})
  }
  return stats
 }
 // 习得演示只等自己的短曲，沿河配乐可在演示期间继续准备。
 return {select,warm,playable,read,ready:()=>hooked&&(phase===8?settled(11):wanted.every(settled))}
}
 const music30=musicWindow30(),warm=music30.warm



















 function sync(play,hold,duel,tone,frame,scene29,alley28=false,river=1,hasPin30=false,final30=false){
  const before=phase,mix=duel!==battle||tone!==shade||riverLevel30!==river
  riverLevel30=river
  if((!play||play===4||play===3)&&play!==before)bookmark[2]=bookmark[10]=0
  if(reward12&&(play!==2||duel))reward12=false
  // 只有通过相馆进入下一幕才改用沿河音乐。摊位、喝茶和清场不再影响配乐。
  if(play===2)play=reward12?8:scene29>=4?10:2
  music30.select(play,scene29,hasPin30,final30)
  const opening=play===1||play===4
  if(play===before&&hold===blocked&&!mix){
   if(opening&&!group&&!hold)cursor=(frame-119)/24
   return
  }
  blocked=hold;shade=tone;battle=duel
  // 4 → 1 → 2 原本就是同一个定时声源。跳过发车以及直接移动到其他站点需重新对齐。
  const continuous=before===4&&play===1&&Math.abs(at()-(frame-119)/24)<=.15||before===1&&play===2
  if(!play||play!==before&&!continuous){
   const passing=roads(before)&&(roads(play)||alley28&&!play)
   if((roads(before)||before===1)&&(roads(play)||boss(play)||play===8)){
    bookmark[before===1?2:before]=Math.max(0,at())
   }
   stop(true,boss(play)||boss(before)||play===8||before===8,passing)
   cursor=roads(play)?bookmark[play]:opening?(frame-119)/24:0
   button=play===4&&before===3&&frame<0
  }
  phase=play
  if(!phase)return
  if(hold||offline){stop();return}
  if(!ac&&window.AudioContext){
   audio()
  }
  if(mix)levels()
  warm()
 }
 const hide=()=>{offline=true;ride30.stop();stop()},show=()=>{offline=document.hidden;if(!offline)warm()}
 addEventListener('pagehide',hide);addEventListener('pageshow',show)
 addEventListener('blur',hide);addEventListener('focus',show)
 document.addEventListener('visibilitychange',()=>document.hidden?hide():show())
 return {
  touch30(offset){
   if(!ac||ac.state!=='running'||offline||document.hidden||parkMuted||muted||!effects23)return
   primeExit30()
   const {clip,from}=exitBank27.find(c=>c.frame===119)
   const node=ac.createBufferSource();node.buffer=clip;node.connect(mix23().sfx)
   node.onended=()=>node.disconnect()
   node.start(ac.currentTime,Math.max(0,offset-from))
  },
  sync,warm,ride30,show20:show,
  opening24(dt){
    if(phase!==3||blocked||document.hidden)return at()
    if(group&&ac?.state!=='running')stop()
    if(!group)cursor+=Math.max(0,dt)*.001
    return at()
  },
  award12(){reward12=true},
  endAward20(){reward12=false},
  retry11(){if(boss(phase))stop(true)},
  skip(){
   // 在剪彩中过场跳到标题时，取消排好的旧入点。合屏已经开始则保留当前进度。
   if(phase!==3||at()>=screen)return
   stop(true);cursor=screen;begin()
  },
  mute(v){muted=v;levels()},
  change(v){
   if(level)save=level
   level=v==null?(level?0:save):v;levels();return level
  },
  read:()=>({phase,song:song(),ready:music30.ready(),bank30:music30.read(),playing:!!group,serial,level,muted,pos:phase===3?(at()-screen)%title:at(),secondsFromStart:phase===3?at():null,shade,battle,blocked,offline,failed,context:ac?.state,seconds:buffers?.map(b=>b?.duration??0)})
 }
}
const track06=soundtrack06()

