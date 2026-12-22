function whaleClip05(phase,f,h=null){
 let v=''
 if(phase==='punch'){
  const m=Math.floor(f/4),j=f%4,side=m%2
  let art=still[0]
  if(j===3)art=still[1][side]+(h?reach09(h,moves[m][2]):moves[m][2])
  else if(j){
   const [body,front]=bodies[side?'R':'L'][j],[arm,hand,glint]=moves[m][j-1]
   art=pairArm09(h,body,arm,front,hand,glint,(m===3&&j===2&&typeof whaleKnuckle08==='function'?whaleKnuckle08():''))
  }
  v=stepStill[j===1||j===2?side:2]+(h?ringFace09(art,false):art)
 }else if(phase==='zen'){
  v=A69['家'+f]
 }else v=A69[['转身','铲入','挑升','翻鳍','下拉','拍地','回旋1','回身'][f]]
 return g(phase==='zen'?'translate(-68 0) scale(.385) translate(-228 -470)':'translate(-38 0) scale(.455) translate(-228 -470)',v)
}

// 24 fps。掌先弹起，腕与尾尖迟两格。下一次只动指尖，错开间距。
function dragonTwitch05(ms){
 const k=Math.max(0,Math.floor(ms*24/1000))
 if(k<16)return 0
 const t=(k-16)%183
 for(const [start,finger] of [[0,false],[61,true],[115,false]]){
  const d=t-start
  if(d<0||d>=6)continue
  return finger?(d<2?3:0):d<2?1:2
 }
 return 0
}
function dragonDown05(ms,look=-1,peek09="doze",gaze09=look){
 const p=cast05.get(21),q={id:101,id05:21,look,peek09,gaze09,outfit:p.outfit,hp:0,state:'out',landed19:true}
 return draw05(q,p,'down',peek09==='doze'?dragonTwitch05(ms):0,-1)||agentView13(q,'flat',-1)
}
// 两人共用同一拍。白龙先说两个词，鲸鲸从第一个「哈希」起跟念。
const chant09=['冒烟…','基线…','哈希…']
function dragonBeat05(){
 const t=world/790,k=Math.floor(t),u=t-k
 return {k,u,echo:k>=2&&k<=duel?.chorusEnd09,word:u<.91?chant09[k%3]:'',lip:[2,3,1,0][Math.floor(u*4)]}
}
function dragonFaceOn05(){
 return duel?.i===13&&duel.q.hp>0&&dragonBeat05().echo&&!stiff&&!held69&&!act69&&!slip&&!running
}
// 画面左眼、右眼、嘴。相对 v1 基准的 X、Y 偏移和百分比，嘴和口水共用一个锚点。
// 鲸鲸-跟念参数-171138.png。沿用 v1 原始坐标，避免多轮调参叠乘。
const echoTune09=[[-2.7,-0.1,134],[3.1,0,142],[0.2,1.9,96]]
const echoCenters09=[[203.2,126.7],[233.1,126.1],[221,138.5]]
function echoPart09(i,art){
 const [x,y,s]=echoTune09[i],[cx,cy]=echoCenters09[i]
 const transform=x||y||s!==100?' transform="translate('+(cx+x)+' '+(cy+y)+') scale('+(s/100)+') translate('+(-cx)+' '+(-cy)+')"':''
 return '<g data-echo-part="'+i+'"'+transform+'>'+art+'</g>'
}
// 两眼的近远透视和上眼皮沿用呆滞眼 22。口型按字拍变化，不跟出拳频率闪。
function dragonFace05(){
 const {lip}=dragonBeat05()
 const eye=fill13('M-39 -6Q-34 -5 -29 -9C-23 -15 -10 -17 2 -17C21 -17 34 -12 34 1C34 13 22 17 3 17C-14 17 -29 14 -32 4Q-33 -2 -39 -6Z','#20192e')+
  fill13('M-25 2C-25 -6 -13 -8.5 3 -8.5C18 -8.5 28 -6 28 2C28 11 17 12.5 3 12.5C-12 12.5 -25 11 -25 2Z','#fff')
 const eyes=fill13('M195 111Q201 105 208 110Q202 109 195 111 M230 111Q236 106 242 113Q236 109 230 111','#936474')+
  echoPart09(0,g('translate(203.2 126.7) rotate(-6) scale(.272 .312)',eye))+
  echoPart09(1,g('translate(233.1 126.1) rotate(6) scale(-.191 .29)',eye))
 const lipArt=[
  'M212 139Q211 136 217 137L224 137Q230 135 230 138Q230 141 226 141Q220 140 216 141Q212 142 212 139Z',
  'M214 138Q213 134 219 134Q222 135 225 134Q229 134 228 140Q228 144 224 143Q220 142 217 143Q213 143 214 138Z',
  'M211.8 138Q211.1 132.5 217.8 134Q221 134.7 224.2 133.5Q230.3 132.1 230 138Q230.5 143.4 225.8 142.1Q221 140.6 216 142.5Q211.7 144 211.8 138Z',
  'M212 138Q211 134 218 135Q221 136 225 134.5Q230 134 230 138.5Q230 142 225 141.8Q221 140 216 142Q212 143 212 138Z'
 ][lip]
 const mouth=edge13(lipArt,'#ff97ae','#4c213f',1.24)+
  edge13('M220.1 140.3Q221.1 144.8 220 149.7C218.6 156.8 227.3 156 226 150L225.3 139.9Q223.3 139 220.1 140.3Z','#bae9ff','#316485',.96)+limb13('M222.2 147l.1 3.1','#fff',1.1)
 return ['<g data-dragon-echo="1">'+eyes+'</g>','<g data-chant-mouth="'+lip+'">'+echoPart09(2,mouth)+'</g>']
}
// 只换球馆对拳上身里的六条五官路径。保留原画遮挡、呼吸、扭腰和抓举特写。
const ringFeatures09=cut(46,51)
const ringBlue09=fill13('M192 105Q200 101.5 210 104L208 105.5Z M230 104Q238 102.6 243 106L231 105.6Z','#0c091e')+
 edge13('M196 119.4L213 119.4Q215 135 205 135Q196 135 196 119.4Z M230.2 119.4L241.6 119.4Q242.6 135 235.9 135Q229.3 135 230.2 119.4Z','#212f93','#0c091e',1.35)+
 fill13('M197.3 129Q205 123.5 212 129Q205 139.1 197.3 129Z M231.2 129Q236 124.5 240.6 129Q236 138.8 231.2 129Z','#46cdff')+
 fill13('M205 123a1.48 1.48 0 1 0 2.96 0a1.48 1.48 0 1 0-2.96 0Z M236 123a1.17 1.17 0 1 0 2.34 0a1.17 1.17 0 1 0-2.34 0Z','#fff')+
 fill13('M184 117.7Q196 115.6 215.6 116.6L215.6 122Q199 121 185 122Z M228.6 116.6Q242 115.6 248 117.7L247 122L228.6 121Z','#0c091e')+
 fill13('M219.4 138.7h4.7v1.9h-4.7Z','#a05149')
function ringFace09(art,sing){
 return art.replace(ringFeatures09,sing?dragonFace05().join(''):ringBlue09)
}
function dragonStateArt05(q,p){
 q.depth09=q.z
 const b=duel,a=act69?.kind==='家传'?act69:null
 const {echo,lip}=dragonBeat05()
 q.mouth05=lip
 const age=clock-b.parry
 const h=syncPair08(q)
 if(h)return defend08(q,p,h,true)
 // 鲸鲸在末尾已回到抱架格。连打时白龙同步抱架，避免空出两格忽然变回背手闲站。
 if(beat?.block08===q&&beat.t>=cycle*.85&&!b.open){
  const a={...q,guard05:'拳',walk:false,punch05:beat.m,chant09:true,short09:clamp((209-Math.abs(q.x-x))/116,0,1)}
  return draw05(a,p,'guard',0,0).replace('data-guard08=', 'data-reset09=')
 }
 if(age<178&&b.last!=='拳')return draw05(q,p,'guard',grid05(age,178),0)
 if(a?.second&&a.t>=1140&&a.t<1359&&dragonAligned05(q))return draw05(q,p,'raise',grid05(a.t-1140,219),0)
 if(b.open&&clock-b.stamp<230)return draw05(q,p,'break',grid05(clock-b.stamp,230),0)
 if(q.state==='hit')return ''
 if(q.walk&&duel.stroll07&&Math.abs(q.x-x)<=duel.arrive07+1&&Math.abs(q.z-y)<1)q={...q,walk:false}
 const f=q.walk?Math.floor(q.pace/16)%4:Math.floor(world/224)%4
 return draw05(q,p,!q.walk&&echo?'sync':'pace',f,0)
}

// 对话有自己的层，跟随站位与台词时钟。手臂残影、接点火花及瞬间回震不重建气泡。
function dragonSpeech09(q){
 let layer=$('duetVoices09')
 if(!q){
  if(layer)layer.remove()
  return
 }
 if(!layer){
  layer=document.createElementNS('http://www.w3.org/2000/svg','g')
  layer.id='duetVoices09'
  $('scene').appendChild(layer)
 }
 const {echo,word}=dragonBeat05()
 const right=q.x>=x
 function line(who,word,cx,ground,dir){
  let tag=layer.querySelector('[data-voice="'+who+'"]')
  if(!word){
   if(tag)tag.remove()
   return
  }
  if(!tag){
   tag=document.createElementNS(layer.namespaceURI,'g')
   tag.setAttribute('data-voice',who)
   const tint=who==='whale'?'#ebfaff':'#fff9e2'
   tag.innerHTML=edge13('M-44 1Q-44 -19 -3 -19Q45 -19 45 0Q45 20 -8 17Q-25 17 -32 13L-50 24L-39 8Z',tint,'#17132d',2.6)+
    '<text y="6" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" fill="#231e3c" font-size="17" font-weight="900"></text>'
   layer.appendChild(tag)
  }
  const label=tag.lastElementChild
  if(label.textContent!==word)label.textContent=word
  // 两侧各自朝外。用脚底定位，避免转身、压膝、举拳或对手起招使台词上下弹跳。
  const X=clamp(cx+(dir?88:-88),54,1026),Y=Math.max(30,ground-243*zoomAt09(ground)/.46)
  if(tag._dir!==dir){
   tag.firstElementChild.setAttribute('transform',dir?'scale(1 1)':'scale(-1 1)')
   tag._dir=dir
  }
  const pos='translate('+X+' '+Y+')'
  if(tag.getAttribute('transform')!==pos)tag.setAttribute('transform',pos)
 }
 line('dragon',word,q.x,q.z,right)
 line('whale',echo?word:'',x,y,!right)
}
function dragonSignals05(q){
 const h=syncPair08(q)
 if(h)return h.f===2?tr(h.hitX??(x+h.dir*h.u),h.hitY??(y+h.v),g('scale('+h.dir+' 1)',glint08(h.j,h.age??Math.max(0,beat.t-cycle*.31),h.palm))):''
 let v=''
 if(duel.last!=='拳'&&clock-duel.parry<90&&q.guard05!=='霸拳'&&!['震禅','霸拳'].includes(duel.last)){
  const pos=({挑升:[75,-50],下拍:[52,-140],回旋:[70,-85],冲旋:[73,-65]})[q.guard05]||[72,-79]
  v+=tr(q.x+q.look*pos[0],q.y+pos[1],g('scale('+(-q.look)+' 1)',fxPath05('M-8 -8L-26 -17L-13 -3M6 -11L1 -24L-2 -12M-10 8L-24 14L-7 13','#ffe981','#31274d',1.7)))
 }
 return v
}
function dragonFocus05(q){
 return q.state==="wind"||q.state==="live"||!!syncPair08(q)||(q.entry04&&q.state==="ready"&&q.t<175)||clock-duel.contact<198||act69?.kind==='家传'&&act69.second&&act69.t>=1140&&act69.t<1359&&dragonAligned05(q)
}
function dragonFlash05(){
 const q=duel.q
 if(!q.hp||clock-duel.contact>=108)return ''
 const c=cel69==='家7'?'#fffdfa':'#ffb52f'
 return tr(q.x+q.look*104,q.y-78,g('scale('+(-q.look*.72)+' .8)',
  fxPath05('M-15 -11L-35 -73L-8 -37L-12 -86L3 -22L22 -49L13 -6L33 13L9 7L21 49L-4 16L-12 37L-11 12L-28 7Z',c,'#18102f',2.8)+
  fxPath05('M-3 -27L4 -10L17 -22L9 -2L18 1L3 4L6 18L-8 6L-15 3L-6 -5Z','#ffe995')))
}

;
// 手持道具的人物有各自的腕点。手指在道具正面落笔，原掌不再垫第二层。
const propHands={
 tray:[[-38,-52,-36,-68],[30,-52,33,-69]],
 bib:[[-34,-54,-37,-65],[26,-54,35,-65]],
 parcel:[[-36,-55,-41,-68],[28,-55,38,-67]],
 award:[[-32,-57,-36,-70],[24,-57,35,-65]],
 sign:[[-55,-74,-44,-75],[28,-47,31,-63]],
 ball:[[-48,-66,-36,-79],[32,-52,36,-74]]
}
for(const [name,hands] of Object.entries(propHands)){
 const short=['sign','ball'].includes(name)
 poses12[name]=[...poses12.rest.slice(0,4),...hands]
 poses12[name+'Up']=[[-2,-98,-2],[-9,-137,short?3:17],[-26,-6,-4],[26,-6,6],hands[0].map((v,i)=>i%2?v-8:v),hands[1].map((v,i)=>i%2&&!short?v-8:v)]
}
function propPose(id,pose,pulse,clock){
 let name=({11:'sign',13:'tray',14:'tray',15:'tray',16:'tray',21:'ball',24:'parcel',3:'award'})[id]
 if([32,33,34].includes(id)&&!pose.startsWith('park'))name='bib'
 if(id>=26&&id<=31&&(clock+300-(id-26)*13)%100<34)name='parcel'
 if(!name)return pose
 return name+((id===21?Math.floor(clock/3)%6===0:pulse<28)?'Up':'')
}


// 零血后先垂手走三步。所有位移都以书脱手前的位置为原点，鞋与书按同一把尺绘制。
function landHope09(q){
 const b=duel,{lo,hi}=b.bounds09
 const same=Math.abs(y-q.z)<120
 let best=null
 for(const look of [q.look||-1,-q.look||1]){
  const reach=(stumble09.travel+221)*scale15,back=113*scale15
  const x0=clamp(q.x,lo+(look<0?reach:back),hi-(look>0?reach:back))
  const sign=x<x0?-1:1,gap=sign===look?reach+66:back+56
  const px=same?clamp(sign<0?Math.min(x,x0-gap):Math.max(x,x0+gap),90,985):x
  const overlap=same?Math.max(0,gap-Math.abs(px-x0)):0
  const cost=4*Math.abs(q.x-x0)+Math.abs(px-x)*.3+(look!==q.look?106:0)+overlap*6
  if(!best||cost<best.cost)best={look,cost,x0,px}
 }
 q.look=best.look
 const last=beat?.tried?{...beat}:null,marks=fx
 b.hope09={at:clock,look:q.look,start:q.x,origin:best.x0,fromHero:x,toHero:best.px,last,ms:-1}
 clearBanInputs09()
 beat=last;fx=marks
}
