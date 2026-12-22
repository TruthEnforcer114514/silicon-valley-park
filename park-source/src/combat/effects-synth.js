 const makeFoley23=function foleyBank23(ctx,dest,score){
 const b=(lo,hi,len,v=1,at=0,r=1,d=.24)=>[0,lo,hi,len,v,at,r,d]
 const n=(lo,hi,len,v=1,at=0,r=1,d=.26)=>[1,lo,hi,len,v,at,r,d]
 const p=(lo,hi,len,v=1,at=0,r=2,d=.40)=>[2,lo,hi,len,v,at,r,d]
 const ch=(f,a,v,t)=>b(f,f*.989,t,v,a,.7,.19)
 const ring=(f,a=0,v=1,t=210)=>[ch(f,a,v,t),ch(f*1.496,a+1,v*.35,t*.71),ch(f*2.68,a+1.6,v*.28,t*.4)]
 const slap=(strength=1)=>[n(890,4560,28,.86*strength,.25,.38,.15),n(276,2280,34,.72*strength,5.3,.52),b(481,188,32,.36*strength,2.7,.33)]
 const clamp=x=>Math.max(0,Math.min(1,x))
 // [峰值，同类间的最小间隔，声层数组，音乐避让量]
 const bank={
  rushInk30:[.19,170,[n(168,1160,203,1.36,0,142,.20),n(850,4250,114,.57,80,64,.20),b(86,156,147,.27,0,126,.17)]],
  ink30:[.48,300,[b(148,50,718,1.35,0,2,.172),b(111,51,972,.54,2,14,.254),n(62,504,453,2.47,0,4,.211),n(700,2150,213,.91,5,3,.22),n(78,362,937,.64,74,48,.29),ch(195.99,22,.24,830),ch(292.81,6,.18,1122),ch(586.6,21,.061,780),ch(116,84,.09,862)]],
  air:[.119,33,[n(346,2230,59,1,0,21,.27),n(141,670,72,1.2,14,17,.21),b(356,104,52,.115,7,24)]],
  swipe:[.176,48,[n(205,1472,148,.88,0,67,.19),n(660,1880,79,.63,42,23),b(218,70,154,.13,8,54)]],
  jab:[.386,33,[...slap(.84),b(276,114,79,.94,1.3),b(192,74,98,.70,.8,2,.18),n(144,750,97,1.05,7,1.8)]],
  hook:[.433,32,[...slap(1.17),b(232,91,103,1),b(179,63,122,.98,1.3,2,.22),n(123,831,167,1.5,7,1.6),n(630,1612,68,.63,13)]],
  heavy:[.519,42,[...slap(1.54),b(270,72,112,1.08,.6,.3),b(149,51,183,1.3,3,2,.26),b(437,151,39,.46,10,.6),n(73,996,186,2.4,7,3,.23),n(755,3622,48,.61,15)],.16],
  ko:[.583,74,[...slap(1.56),b(292,74,154,1.05,.5,.6),b(153,48,248,1.4,5,1.5,.23),n(84,786,236,2.7,7,1.4),n(540,2680,74,.72,14),b(328,615,117,.27,26,2,.29),n(1400,3820,48,.26,54)],.255],
  chip:[.264,39,[b(285,110,105,1),n(924,2460,52,.98),n(125,748,95,1.7,5.5)]],
  catch:[.295,46,[n(246,1150,66,1,0,6),n(721,4770,43,.58,9),b(161,242,54,.56,3),b(225,142,59,.6,27)]],
  toss:[.286,65,[b(148,394,113,.41,3,5),n(217,899,194,1.6,0,28),n(654,2204,114,.75,9,33),n(130,710,112,.86,62,32)]],
  floor:[.272,78,[b(173,67,110,1.3),n(76,927,133,2.47,1,.45),n(288,2552,45,.72,8),n(232,960,51,.64,55),b(158,98,56,.45,59,1.3)]],
  skid:[.202,78,[n(403,1783,166,1,0,11),n(1033,3404,105,.31,4,19),b(298,121,111,.18,13,26),n(213,635,66,.74,124,4)]],
  slip:[.33,102,[n(241,2519,76,.8,0,8),p(417,1028,103,.48,4,4),ch(1318.51,36,.48,154),ch(1975.53,49,.20,116),b(141,56,137,.88,9)],.16],
  shoe:[.071,114,[n(202,941,89,1.47,0,1),b(188,96,59,.57,2),n(480,2144,36,.65,11,1)]],
  turf:[.065,114,[n(351,2090,78,.83,0,2),n(780,4100,66,.4,5,1),n(100,669,74,1.87,5,6),b(121,86,68,.24,4)]],
  wood:[.077,108,[b(239,143,73,.91),ch(348,3,.44,73),n(275,1864,45,1.36,.4,.4),n(197,721,118,1.6,11,3)]],
  guard:[.413,51,[...slap(.85),b(316,128,92,1),n(300,1594,80,1.04,2.4),...ring(697,2,.70,124),ch(1559,4,.34,97)],.07],
  switch:[.428,88,[...slap(.74),b(244,82,116,.83),ch(873,1,.5,43),ch(598,22,.4,66),n(998,3671,85,.89,9),n(299,1771,102,1.27,6)]],
  pain:[.473,90,[...slap(.65),b(226,69,128,.83),n(181,1140,102,1.4,2),p(279,137,148,.7,2,2,.33),p(130,61,133,.57,25,2,.46)],.12],
  drum:[.391,100,[b(117,59,248,1),ch(196,2,.39,276),n(160,923,133,1.08,0,1.7),ch(400,6,.16,337),n(413,1391,129,.6,10)]],
  surge:[.273,192,[n(221,3224,353,1.87,0,238,.14),b(84,190,243,.94,0,155,.12),p(249,621,258,.22,0,156,.16),b(307,114,180,.37,178,35)]],
  quake:[.507,158,[b(231,56,208,1),b(143,46,383,.99,2,3,.31),n(80,711,430,2.5,2,2,.20),n(1040,3190,143,.58,6),...ring(659,5,.53,438)],.20],
  tiger:[.7,235,[...slap(1.34),b(245,66,136,1.15),b(141,43,390,1.28,2,3,.29),p(348,78,116,.44,1),...ring(587,5,.52,166),n(144,1740,261,2.4,1,1,.23),n(97,853,496,2.78,36,7),n(438,3768,114,.79,40,.6),ch(1046.5,36,.28,294),n(1107,2210,194,.54,116,13),b(137,52,208,.52,150,2)],.46],
  fast:[.34,138,[p(211,882,192,.44,0,7,.39),b(216,51,220,1.1,0,3),n(542,2796,167,.91,1,19),ch(1318,64,.20,130)]],
  blink:[.266,62,[n(820,2984,60,1.13),b(405,181,77,.47,0,4),p(747,275,73,.33,10),n(248,973,106,1.4,4,15)]],
  cut:[.23,71,[n(201,2637,59,.52),b(363,98,136,.71),p(954,318,139,.29,3),b(159,97,53,.28,107)]],
  clear:[.255,283,[p(587.33,587.33,69,.45),p(880,880,114,.58,58),b(293.66,293.66,132,.75,57),n(305,1311,44,.96,59),ch(1760,63,.13,99)]],
  key:[.104,34,[n(427,3539,26,1.67,0,.4),b(534,412,33,.75,.5,.4),ch(905,6,.43,24)]],
  open:[.151,44,[b(327,654,39,.6),p(484,728,52,.44,18),n(460,1511,46,.66)]],
  ok:[.211,58,[ch(659,0,.56,89),ch(988,44,.72,145),ch(1318,45,.16,99),n(222,1545,42,.40,44)]],
  back:[.13,46,[b(494,293,76,1),n(340,960,66,1)]],
  shutter:[.264,142,[n(673,4661,33,.87,0,.38),b(414,182,38,.75,2),n(1481,5022,36,.70,48,.4),b(247,150,46,.63,50),ch(1564,2,.23,57),n(190,2011,109,.4,37,2)]],
  print:[.15,163,Array.from({length:11},(_,i)=>[p(179+i*3,146+i*2,25,.7,i*25),n(633,1321,22,1.23,i*25)]).flat()],
  bell:[.233,148,[...ring(988,0,.74,433),ch(1519,1,.25,328),ch(1978,2,.12,300),n(778,3076,64,1.12,0,1)]],
  clink:[.267,68,[b(533,225,83,.71),n(1002,4421,43,1.02,2),...ring(736,4,.68,199),ch(1137,32,.3,88)]],
  tin:[.271,64,[n(1000,4592,104,.89,2),b(298,144,77,.91),...ring(510,2,.86,192),ch(847,5,.46,172),ch(1282,8,.49,178),n(920,2632,91,.62,34)]],
  rim:[.29,64,[b(390,233,76,.52),ch(649,0,.89,194),ch(405,3,.5,174),n(770,4310,38,1.59,0,.48),n(230,1581,108,.81,11)]],
  ball:[.258,78,[b(193,122,118,1.02),b(329,193,58,.55),n(85,1234,99,1.43),n(423,1977,33,.88,9)]],
  net:[.227,99,[n(531,2674,180,1,1,21),n(1276,4099,80,.42,30),n(154,794,197,1.54,6,32),b(408,136,93,.13,25,19)]],
  bottom:[.213,398,[n(372,3013,146,.5,0,4),b(221,591,91,.71,0,3,.45),b(449,181,113,.46,79,4,.5),b(335,632,53,.39,184,1,.44),b(195,437,91,.69,222,3,.51),b(301,122,133,.71,309,5,.6),n(224,1570,110,.34,318,3)]],
  gulp:[.208,112,[b(303,521,69,.64,0,2,.44),b(292,164,115,.92,43,7,.35),n(242,987,184,.76,4,25),b(380,510,48,.33,107,3,.52)]],
  straw:[.153,113,[n(427,1532,225,1,2,47,.35),n(1551,3944,198,.29,3,37),b(226,307,233,.15,5,84,.43),b(343,252,106,.19,94,41)]],
  pop:[.24,73,[b(241,651,64,1.22,0,2,.45),ch(831,39,.17,75),n(139,1519,49,1.52),b(352,271,59,.57,48,3)]],
  spring:[.207,146,[b(166,617,143,.98,1,4,.46),b(443,113,238,.5,117,18),n(334,1681,98,.55,12,23),ch(659,80,.18,131)]],
  coupon:[.185,86,[n(1462,3792,120,1,0,15),n(340,1999,69,.77,11),n(745,2740,48,.86,66),b(398,164,61,.36,47)]],
  stamps:[.216,110,[b(188,114,73,.98,0,2),ch(393,0,.36,91),n(306,2074,66,2.13),n(1175,3265,39,.7,8)]]
 }
 const rate=Math.min(ctx.sampleRate,32000),cache=new Map(),history=new Map()
 const twopi=Math.PI*2
 function synth(key){
  const mix=bank[key][2],size=Math.ceil(rate*Math.max(...mix.map(q=>q[3]+q[5]))*.001)
  const out=ctx.createBuffer(1,size,rate),data=out.getChannelData(0)
  let seed=1979
  for(const ch of key)seed=(seed*131+ch.charCodeAt(0))>>>0
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1)
  for(const [kind,lo,hi,len,vol,at,r,d] of mix){
   const start=(at*rate*.001)|0,count=(len*rate*.001)|0
   let low=0,high=0,phase=0
   const a=1-Math.exp(-twopi*lo/rate),z=1-Math.exp(-twopi*hi/rate)
   for(let j=0;j<count;j++){
     const t=j*1000/rate,u=t/len
     const env=vol*clamp(t/r)*Math.exp(-Math.max(0,t-r)/(len*d))*clamp((len-t)/5)
     if(kind===1){
       const v=noise()
       low+=a*(v-low);high+=z*(v-high)
       data[start+j]+=(high-low)*env
     }else{
       const f=lo*Math.pow(hi/lo,1-(1-u)**(kind===2?1.35:3.6))
       phase+=twopi*f/rate
       const s=Math.sin(phase)
       const tone=kind===2?Math.asin(s)*.63662:s+.145*Math.sin(2*phase)+.086*Math.sin(3*phase)
       data[start+j]+=tone*env
     }
   }
  }
  let peak=.001
  for(let i=0;i<size;i++){data[i]=Math.tanh(.877*data[i]);peak=Math.max(peak,Math.abs(data[i]))}
  for(let i=0;i<size;i++)data[i]/=peak
  cache.set(key,out);return out
 }
 let serial=0,duck=0
 function play(key,x=.5,amp=1,tune=1){
   const voice=bank[key],time=ctx.currentTime
   if(!voice||ctx.state!=='running')return
   const [v,gap,,dip]=voice
   const old=history.get(key)??-100
   if((time-old)*1000+1<gap)return
   history.set(key,time)
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   const shift=(key==='clear'||key==='ok'||key==='key'||key==='bell')?1:1+.028*Math.sin(2.271*++serial)
   src.buffer=cache.get(key)||synth(key)
   src.playbackRate.value=shift*tune
   gain.gain.value=v*amp
   const pan=ctx.createStereoPanner?ctx.createStereoPanner():null
   src.connect(gain)
   if(pan){pan.pan.value=(clamp(x)-.5)*.94;gain.connect(pan);pan.connect(dest)}
   else gain.connect(dest)
   src.onended=()=>{src.disconnect();gain.disconnect();pan?.disconnect()}
   if(dip&&(time>=duck||dip>.4)){
     const t=ctx.currentTime
     score.gain.cancelScheduledValues(t)
     score.gain.setTargetAtTime(1-dip,t,.004)
     score.gain.setTargetAtTime(1,t+(dip>.3?.12:.038),dip>.3?.087:.058)
     duck=t+(dip>.3?.20:.066)
   }
   src.start()
 }
 return {play,size:()=>cache.size,keys:()=>Object.keys(bank)}
}
 let effects23=70,bus23=null
 function mix23(){
   if(!ac)return null
   if(bus23?.ctx===ac)return bus23
   const score=ac.createGain(),sfx=ac.createGain(),main=ac.createGain(),sink=ac.createWaveShaper()
   const c=new Float32Array(8193)
   // 前段维持线性。信号衰减一半再进入整形器，以容纳几次同时命中的叠加。
   for(let j=0;j<c.length;j++){
     const x=(j/4096-1)*2,a=Math.abs(x)
     c[j]=Math.sign(x)*(a<.64?a:.64+.245*Math.tanh((a-.64)/.245))
   }
   main.gain.value=.5
   sink.curve=c
   sfx.gain.value=parkMuted?0:effects23/70
   sfx.connect(main);score.connect(main);main.connect(sink);sink.connect(ac.destination)
   bus23={ctx:ac,sfx,score,main,sink,bank:makeFoley23(ac,sfx,score)}
   return bus23
 }
 function updateEffects23(v){
   if(v!=null&&Number.isFinite(+v))effects23=Math.round(Math.min(100,Math.max(0,v)))
   if(bus23)bus23.sfx.gain.setTargetAtTime(parkMuted?0:effects23/70,ac.currentTime,.009)
   return effects23
 }
 function playSfx23(key,side=.5,vol=1,speed=1){
   if(!ac||parkMuted||mute||!gain(3)||!effects23||document.hidden||ac.state!=='running')return
   mix23().bank.play(key,side,vol*gain(3)/.52,speed)
 }
 function foot23(surf,offset=.5,dash=false,alt=0,quiet=false){
   playSfx23(surf,offset,(dash?1:.72)*(quiet?.65:1),alt?1.05:.97)
 }
 function impact23(k,side=.5,v=1){
   playSfx23(k<0?'air':k===0?'jab':k===1?'hook':k===3?'chip':'heavy',side,v)
 }
