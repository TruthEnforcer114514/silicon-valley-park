const laughSound02=(function player(raw){
 let source=null,context=null,hidden=false,cache=Object.create(null)
 function off() {
   if(!source)return
   const {node,gainNode}=source
   source=null
   const now=context.currentTime
   gainNode.gain.cancelScheduledValues(now)
   gainNode.gain.setValueAtTime(gainNode.gain.value,now)
   gainNode.gain.linearRampToValueAtTime(0,now+.008)
   try{node.stop(now+.01)}catch{}
 }
 function buffer(part){
   if(cache[part])return cache[part]
   const s=atob(raw[part]),b=context.createBuffer(2,s.length/4,24000)
   const channels=[b.getChannelData(0),b.getChannelData(1)]
   for(let i=0;i<s.length;i+=2) channels[(i>>1)&1][i>>2]=((s.charCodeAt(i)<<16 | s.charCodeAt(i+1)<<24)>>16)/32768
   return cache[part]=b
 }
 function room21(node,bus,far){
   const ctx=node.context,lp=ctx.createBiquadFilter(),pan=ctx.createStereoPanner()
   lp.type='lowpass';lp.Q.value=-2
   const dry=ctx.createGain()
   const reflections=[[.109,.294],[.223,.138]].map(([time,weight])=>{
     const tap=ctx.createDelay(.25),wet=ctx.createGain()
     tap.delayTime.value=time
     lp.connect(tap).connect(wet).connect(pan)
     return {tap,wet,weight}
   })
   node.connect(dry).connect(pan)
   node.connect(lp);pan.connect(bus)
   let last=-1
   function mix(d){
     if(last===d)return
     const set=(p,v)=>last<0?p.value=v:p.setTargetAtTime(v,ctx.currentTime,.033)
     set(dry.gain,(1-d)*(1-.32*d))
     set(pan.pan,-.50*d)
     set(lp.frequency,6400-4320*d)
     for(const {wet,weight} of reflections)set(wet.gain,weight*d)
     set(muffled.gain,.236*d)
     last=d
   }
   const muffled=ctx.createGain()
   lp.connect(muffled).connect(pan)
   mix(far)
   return {mix,close(){for(const {tap,wet} of reflections){tap.disconnect();wet.disconnect()}
     lp.disconnect();dry.disconnect();muffled.disconnect();pan.disconnect()}}
 }
 function tick(part,f,allow,far=0,volume=1){
   if(!allow||hidden||document.hidden||!Object.prototype.hasOwnProperty.call(raw,part)||!Number.isFinite(f)||f<0)return off()
   const ctx=typeof ac!=='undefined'&&ac
   if(!ctx||ctx.state!=='running'||typeof ctx.createBuffer!=='function'||typeof parkMuted!=='undefined'&&parkMuted)return off()
   const amp=volume*(typeof gain==='function'?gain(3):1)
   if(!(amp>0))return off()
   if(ctx!==context){off();cache=Object.create(null);context=ctx}
   let b
   try{b=buffer(part)}catch{return off()}
   const t=ctx.currentTime,s=f/60
   if(s>=b.duration)return off()
   if(source&&part===source.part){
     const err=t-source.started-s
     const drift=part==='loop'?Math.abs(err-Math.round(err/b.duration)*b.duration):Math.abs(err)
     if(drift<.102){
       source.room?.mix(far)
       if(amp!==source.amp){source.gainNode.gain.setTargetAtTime(amp,t,.012);source.amp=amp}
       return
     }
   }
   off()
   try{
     const node=context.createBufferSource(),gainNode=context.createGain()
     node.buffer=b;node.loop=part==='loop'
     const room=node.loop?room21(node,gainNode,far):null
     if(!room)node.connect(gainNode)
     gainNode.connect(mix23().sfx)
     gainNode.gain.setValueAtTime(0,t)
     gainNode.gain.linearRampToValueAtTime(amp,t+.005)
     node.onended=()=>{node.disconnect();room?.close();gainNode.disconnect();if(source&&source.node===node)source=null}
     node.start(0,s)
     source={node,gainNode,started:t-s,part,amp,room}
   }catch{off()}
 }
 const hide=()=>{hidden=true;off()},show=()=>{hidden=document.hidden}
 addEventListener('pagehide',hide);addEventListener('pageshow',show)
 addEventListener('blur',hide);addEventListener('focus',show)
 document.addEventListener('visibilitychange',()=>document.hidden?hide():show())
 return tick
})({"loop":__base64("audio/effects/loop.pcm"),"jump":__base64("audio/effects/jump.pcm"),"stop":__base64("audio/effects/stop.pcm")});


