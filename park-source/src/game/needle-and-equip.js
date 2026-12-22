 let pickupRest30=0,alignAt30=0
 let quietAct26=-1,sunset26=false
 let learnClock20=-1,learnCel20=-1
 let prize26=null
 

 function clearPrize26(){
   if(prize26){
     ui('gear21','');prize26=null;poseKey=''
     drawStreet18(-1,-1,clock);matchBody16(actorX,actorY);sunlight05.hero(actorX,actorY)
   }
 }
 function receive26(){
   clearStride16();keys.clear();jab16=null;timer=0;walkTime=0
   prize26={ms:0,cel:-1,got:false}
 }
function palmNeedle30(f){
 // 肘、腕和针尖共用同一格。握住以后针筒一直夹在掌后与指尖之间。
 // 每行记录掌心、手腕角、针筒角、吊坠角、手掌倍率与屈肘高度。
 const up=[
  [114,-89,-12,-28,-22,1.2,-80],[111,-98,-15,-33,-27,1.1,-79],
  [105,-103,-18,-38,-18,1.03,-79],[100,-106,-17,-42,-8,1,-82],
  [94,-105,-12,-47,5,1,-81],[89,-102,-8,-48,18,1,-80],
  [92,-101,-5,-48,24,1,-80],[92,-102,-4,-48,19,1,-80]
 ]
 const away=[
  [84,-97,-5,-48,-4,1,-81],[79,-93,-6,-51,-6,1,-80],
  [70,-82,-6,-60,-8,.98,-78],[55,-80,-3,-65,-10,.96,-77],
  [42,-80,0,-74,-12,.94,-76],[37,-83,0,-76,-6,.91,-78]
 ]
 const t=f-21
 const check=R.smooth((t-1)/5)*(1-R.smooth((t-14)/5))
 const swing=18*Math.cos(.48*t+.25)*Math.exp(-.15*t)
 const [hx,hy,wrist,angle,pend,size,ey]=f<21?up[f-13]:f>=40?away[f-40]:
    [92-4*check,-102+6*check,-4+5*check,-48-4*check,swing,1,-80]
 const z=1.98,ox=33,wx=hx-22*size-ox,wy=hy+1
 const row=[hx-ox,hy,wx,wy,0,wrist,size,wx*.56-7,ey,0,0,0,'graze']
 const [palm,tips]=fingers03(row)
 const tilt=R.smooth((f-20)/6)*(1-R.smooth((f-36)/8))
 const art=fx25.prize(angle,pend,Math.max(0,1-Math.abs(f-24)/2))
 const grip=G(ox+wx,wy,.79,G(-wx,-wy,1,palm))+G(hx,hy,.81*(1-R.smooth((f-42)/4)),art)+G(ox,0,1,tips)
 return G(ox*z,0,z,sleeve03(row))+arena.examine30(tilt,[21,22,40].includes(f),f===13,Math.sin(Math.PI*R.cap((f-11)/8)))+
   '<g data-prize-grip30="'+f+'">'+G(0,0,z,grip)+'</g>'
}
function pluckPose30(d,f){
 if(f<2||f>=46)return arena.streetPose16(-1,false,d.face,-1)
 if(f<5)return G(-228,-470,1,arena.saluteCel16(6,.6,false))
 if(f>=13)return palmNeedle30(f)
 const angle=f<7?[-6,d.angle*.44][f-5]:d.angle+[ -6,2,2,0,-8,-18 ][f-7]
 const scale=f===11?.82:f===12?.57:1
 let grip=''
 if(f===11||f===12){
   const rad=angle*Math.PI/180,u=102+118*scale,v=14+24*scale
   // 这里仍在摆拳的 (228,470) 足底坐标系中，下一格才回到站姿手腕的局部坐标。
   const x=263+u*Math.cos(rad)+v*Math.sin(rad),y=264+u*Math.sin(rad)-v*Math.cos(rad)
   grip='<g data-plucked30="'+f+'">'+G(x,y,1.58,fx25.prize(f===11?-12:-22,-18,0))+'</g>'
 }
 return '<g data-pluck30="'+f+'" data-arm30="'+angle.toFixed(2)+'">'+
   arena.pluckFist30(f<7?1:2,angle,f<9,grip,scale)+'</g>'
}
function planPrize30(d){
 const q=dragonRest
 const ax=actorX,ay=actorY,face=Math.sign(q.x-ax)||dir||1
 // 同一侧就近落脚，按实际倒地位置调拳路。贴版边也不把白龙拉回屏中。
 const lower=floor27(act21(ax)),upper=edges21[act21(ax)+1]-2
 const room=face>0?q.x-lower:upper-q.x
 const side=room>=245?face:-face
 const gx=R.cap(q.x-side*(q.look===side?169:138),lower,upper)
 const gy=R.fit(gx,q.y+13)
 // 抽手时退开，把针筒从白发前带到空地。落脚不能与前排倒地同伴挤在同一排。
 const hx=R.cap(q.x-side*259,lower,upper)
 const depth=rest30.filter(r=>Math.abs(r.x-(hx+side*66))<148)
 const rank=y=>Math.abs(y-gy)+depth.reduce((sum,r)=>sum+Math.max(0,108-Math.abs(r.y-y))*1.4,0)
 const hy=[gy,gy-18,gy-38,gy+24].map(y=>R.fit(hx,y)).sort((a,b)=>rank(a)-rank(b))[0]
 const size=foot16(gx,gy).size
 // 摆拳从 (263,264) 转往拳心 (465,239)。用拳头靠前的指节贴到白龙肩侧。
 const angle=R.cap(7+Math.asin(R.cap((206+(q.y-48-gy)/size)/203,-.8,.8))*180/Math.PI,7,62)
 const dist=Math.hypot(gx-ax,(gy-ay)*1.14)
 // 镜头只收回临近画边的空地，并且在收尾时仍使用正常的跟随参数。
 const c0=cam,mid=(gx+q.x)/2
 const want=R.cap(c0,mid-855,mid-425)
 let lo=0,hi=465
 for(let i=0;i<13;i++){
   const u=(lo+hi)/2
   if(camAt(hx,u)>want)lo=u
   else hi=u
 }
 const aim=(lo+hi)/2,c1=camAt(hx,aim)
 const walk=Math.ceil(Math.max(dist<6?0:Math.max(4,dist/362*HZ),Math.min(16,Math.abs(c1-c0)/15)))
 Object.assign(d,{ax,ay,gx,gy,hx,hy,angle,at:clock,dist,walk,face:side,aim,c0,c1,cel:-walk-1})
 dir=side;poseKey=''
}
const alignSteps30={"get":26,"open":42,"choose":56,"confirm":78,"close":94,"end":96}
function alignFoot30(){
 const f=prize26.cel,t=alignSteps30
 const held=f<t.confirm
 const key=(ch,on)=>'<b'+(on?' class="keyPin30"':'')+'>'+ch+'</b>'
 return key('I',held)+' 终端　'+key('J',false)+' '+key('K',false)+' '+key('L',held&&f>=t.choose)+' 选择'
}
function prizeHud26(){
 const f=prize26.cel,t=alignSteps30
 ui('parkPanel','');ui('parkSlip','');ui('parkGuide','');keys05('')
 if(f<t.get){monitor.hidden=true;return}
 const name=slots21[2][1],prefix='/equip '
 const looking=f<t.open,selected=f>=t.choose,ok=f>=t.confirm
 const typing=selected?prefix+name.slice(0,Math.floor((f-t.choose)/3)):prefix.slice(0,1+Math.floor((f-t.open)*.58))
 const blink=(selected&&f<t.choose+2)||(ok&&f<t.confirm+2)
 watch(looking?'GET':ok?'READY':'EQUIP',looking?name:ok?'已装备 '+name:typing,power19,blink)
 if(looking||f>=t.close){ui('gear21','');return}
 drawSlots21(selected?2:nowSlot21(),true,ok)
}
function alignPress30(prior,f){
 const t=alignSteps30
 if(prior<t.open&&f>=t.open)arena.foley23('open',.36,.70)
 if(prior<t.choose&&f>=t.choose)arena.foley23('key',.36,.72,1.10)
 if(prior<t.confirm&&f>=t.confirm){
   setSlot21(2)
   arena.foley23('ok',.36,.68)
 }
}
function framePrize26(){
 const d=prize26
 if(!d.face)planPrize30(d)
 const frame=d.ms*HZ/1000
 const f=Math.min(alignSteps30.end-1,Math.floor(frame+1e-6)-d.walk),prior=d.cel
 const k=d.walk?Math.min(1,frame/d.walk):1
 const u=k<.8?k/.9:1-(1-k)*(1-k)/.36
 const retreat=R.smooth((frame-d.walk-10.5)/8.4)
 actorX=d.ax+(d.gx-d.ax)*u+(d.hx-d.gx)*retreat
 actorY=d.ay+(d.gy-d.ay)*u+(d.hy-d.gy)*retreat
 cam=d.c0+(d.c1-d.c0)*R.smooth(k);look=d.aim
 if(f!==prior){
   const next=d.at+f+d.walk
   elapsed+=next-clock;sceneClock=clock=next
   d.cel=f
   if(f<0&&d.dist>=12){
     const back=(d.gx-d.ax)*dir<0
     const n=Math.floor(d.dist*u/12)%12
     drawStreet18(back?11-n:n,-1,clock,true)
   }else if(f<=46||prior<46){
     const raw=pluckPose30(d,Math.min(f,46))
     const scale=foot16(actorX,actorY).size
     walkCel23(null,O(4,0,71,8,'#20234036')+
      '<g id="lightBody05" data-prize26="'+f+'" stroke-linejoin="round" stroke-linecap="round" transform="scale('+dir+' 1)"><g id="groundPose16" transform="scale('+scale+')">'+raw+'</g></g>')
     poseKey='pluck30.'+f
   }
   const pan=R.cap((d.gx-cam)/1280,.08,.92)
   if(f<0&&d.dist>52&&(f+d.walk)%6===2)arena.foley23('shoe',pan,.38,.98)
   if(prior<5&&f>=5)arena.foley23('swipe',pan,.76,.87)
   if(prior<8&&f>=8)arena.foley23('catch',pan,.84,.87)
   if(prior<14&&f>=14)arena.foley23('clink',pan,.45,1.09)
   if(prior<19&&f>=19)arena.foley23('shoe',pan,.49,.91)
   if(prior<24&&f>=24)d.got=true
   alignPress30(prior,f)
   scenery(clock/HZ);render(clock/HZ)
   prizeHud26()
 }
 place05(actorX,actorY,cam)
 const air=R.cap((frame-d.walk-10.5)/8.4)
 const rise=12*4*air*(1-air)
 const layer=by('lightBody05')
 if(layer&&(rise>0||f===19||f===20))layer.setAttribute('transform','translate(0 '+(-rise)+') scale('+dir+' 1)')
 sunlight05.hero(actorX,actorY)
}
