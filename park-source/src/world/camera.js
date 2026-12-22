const takeHero=(x,y,cel,tea,done,frame,follow=false)=>{
 const time=frame/24
 cam=follow&&!carry?pans[frame-first]:camAt(x);actorX=x;actorY=y
 track05(cam)
 drawStreet18(cel,tea,frame,follow)
 matchBody16(x,y)
 move('hero',sub05(x),sub05(y));sunlight05.hero(x,y)
 if(!drink21?.tea21||tea<0)teaWorld(tea,done)
 scenery(time)
}
const walkers23=new Map()
function walkCel23(key,frame){
 const node=by('hero')
 if(!key||!walkers23.has(key)){
   node.innerHTML=frame
   if(key)walkers23.set(key,Array.from(node.childNodes))
 }else{
   node.replaceChildren(...walkers23.get(key))
 }
}
function drawStreet18(cel,tea,frame,follow=false){
 const cf=shoe20&&shoe20.at>=0&&frame>=shoe20.at&&frame<shoe20.at+10?frame-shoe20.at:-1
 const kickBeat05=canKick05&&frame>=canKick05.at&&frame-canKick05.at<10?frame-canKick05.at:-1
 const k=cel<0?-1:Math.floor(cel/2)%6,sprint=k>=0&&!follow&&input16.run
 const hand=jab16&&mode==='walk'?window.parkFight.punchCel18(jab16.ms):-1
 const hit=hand<0?-1:jab16.side*4+hand
 const key=[k,dir,tea,cf,kickBeat05,+sprint,hit,jab16?.reach,step23?.cel,move25?.kind,move25?.cel].join('.')
 if(key!==poseKey){
  let sprite
  if(tea>0&&tea<74)sprite=drink21?.tea21?drinkPose21(tea):teaPose(tea)
  else if(cf>=0)sprite=coneCel20(cf)
  else if(kickBeat05>=0)sprite=drawKick05(shoeParts05,kickBeat05,canKick05.reach)
  else {
   const advance=hit<0?0:jab16.reach*[0,.30,1,.42][hand]
   const raw=move25?.melee29?window.parkFight.road25.art29(move25.cel):move25?window.parkFight.road25.pose(move25.kind,move25.cel):step23?window.parkFight.stepPose23(step23.cel):window.parkFight.streetPose16(k,sprint,dir,hit)
   sprite='<g data-stride16="'+(move25?.melee29?move25.kind:move25?move25.kind==='家传'?'zen':'throw':step23?'slide':hit>=0?'punch':k<0?'idle':sprint?'sprint':'move')+'"'+(hit<0?'':' data-fist18="'+hit+'"')+' transform="translate('+advance+' 0)"><g id="groundPose16">'+raw+'</g></g>'
  }
  walkCel23(tea<0&&cf<0&&kickBeat05<0&&hit<0&&!jab16&&!move25?key:null,O(4,0,71,8,'#20234036')+'<g id="lightBody05" stroke-linejoin="round" stroke-linecap="round" transform="scale('+(tea>=0?1:dir)+' 1)">'+sprite+'</g>')
  poseKey=key
 }
}
function timeOfDay06(x){
 const samples=[
 // 位置   天顶    低空    地平线    远山反光  浓度   地面背光
 [ 3200,'#95d9ed','#95d9ed','#bce9e9','#ffefa6',0,0],
 [ 8500,'#87cce4','#a1d9e6','#e5efd3','#ffe5a0',.034,.01],
 [13300,'#80bddb','#afd7da','#fff0bb','#ffcd80',.078,.027],
 [16900,'#7caccd','#c7cfc4','#ffe3a0','#ffb761',.15,.046],
 [20050,'#8d9ebd','#dec2af','#ffcf80','#ffab62',.23,.078],
 [22250,'#a496ae','#f1b295','#ffda86','#ff9954',.32,.113],
 [23800,'#b0869d','#ffa17b','#ffd074','#ff9454',.40,.13],
 [25700,'#975a80','#f37e65','#ffb061','#ff8449',.46,.171],
 [27650,'#713b72','#e85c59','#ffad4c','#f67144',.51,.205]]
 const px=Math.max(3200,Math.min(27650,Math.round(x/12)*12))
 if(timeOfDay06.last===px)return
 timeOfDay06.last=px
 let i=1
 while(samples[i][0]<px)i++
 const low=samples[i-1],high=samples[i],t=(px-low[0])/(high[0]-low[0])
 const lerp=(a,b)=>a+(b-a)*t
 const blend=j=>'#'+[1,3,5].map(k=>Math.round(lerp(parseInt(low[j].slice(k,k+2),16),parseInt(high[j].slice(k,k+2),16))).toString(16).padStart(2,'0')).join('')
 for(const [n,stop] of ['noon06','low06','gold06'].entries())by(stop).setAttribute('stop-color',blend(n+1))
 const air=by('air06'),shade=by('shade06')
 air.setAttribute('fill',blend(4));air.setAttribute('opacity',lerp(low[5],high[5]).toFixed(3))
 shade.setAttribute('opacity',lerp(low[6],high[6]).toFixed(3))
}
function scenery(time){
 timeOfDay06(actorX)
 paint16.paint(cam,time);block14(time*1000)
 by('fr14').style.opacity=1-R.smooth((actorY-592)/96)*.9
}
function routePoint05(frame,branch,aim){
 if(departure16&&frame<finalCue)return arrivePoint16(frame)
 const [x,cel,tea]=film[frame-first]
 let target=R.tourY(x)+35.57*R.smooth((x-END+580)/580)
 if(frame>=finalCue){aim=0;if(frame>=garageCut+36)branch=null}
 if(branch&&x>=28600){
  target=R.fit(x,branch.y);aim=Math.max(0,aim-12)
 }else if(branch){
  const lanes=R.lanes(x)
  if(lanes.length===2&&R.lanes(branch.x).length===2)target=R.at(x,branch.y<lanes[0][1]+20?.20:.8)
  const y=R.fit(x,branch.y+R.cap(target-branch.y,-10,10))
  branch={y,x};target=y;aim=Math.max(0,aim-12)
  if(aim===0&&Math.abs(y-R.tourY(x))<.5)branch=null
 }
 return {x,y:target,cel,tea,branch,aim}
}
function tourSlide05(a){
 if(playhead<first||playhead>=finalCue){ends05(playhead,a);return}
 if(departure16){
  const {x,y,c}=arrivePoint16(playhead+a)
  place05(x,y,c);return
 }
 const next=routePoint05(playhead+1,carry,look)
 const c=next.branch?camAt(next.x,next.aim):pans[playhead+1-first]
 if(next.x!==actorX||next.y!==actorY||c!==cam)
  place05(actorX+a*(next.x-actorX),actorY+a*(next.y-actorY),cam+a*(c-cam))
}
function output16(frame){
 playhead=R.cap(Math.round(frame),0,total-1);clock=departure16?departure16.clock+playhead-departure16.start:playhead
 if(playhead<finalCue)paint16.exit20(-1)
 for(let i of [5,6,10])kicks[i]=effectAt[i]*1000/HZ
 if(playhead<first){
 if(ready16||!playhead)restart16()
 if(!playhead){by('floorSun05')?.remove();walkers23.clear();poseKey=''}
 let sec=playhead/24;loopTurn(sec)
 by("hud").style.opacity=1-R.smooth((playhead-144)/11);by("skid").style.opacity=1-R.smooth((playhead-122)/33)
 cam=135*ease((sec-112/24)/1.12)-1500*(1-clamp(sec/1.95))**1.65
 actorX=HOME;actorY=580;teaWorld(-1,false);scenery(sec)
 }else{
 street16();dir=1
 const pt=routePoint05(playhead,carry,look)
 carry=pt.branch;look=pt.aim
 takeHero(pt.x,pt.y,pt.cel,pt.tea,stopCup,playhead,true)
 if(departurePart16()==='nod'){
  const age=playhead-departure16.stop
  const body=by('lightBody05')
  walkers23.delete(poseKey)
  body.setAttribute('transform','scale(1)')
  body.innerHTML=farewellWhale16(age,-1,farewellScale16())
 }
 if(playhead>=finalCue)paint16.exit20(playhead-garageCut)
 }
 bar()
}
function freeze16(v){if(v)releaseChain18();held=v;by('hold').textContent=v?'继续':'暂停'}
function bar(){
 park.paint();
 by('time').textContent=mode==='tour'?Math.floor(playhead/1440)+':'+S(Math.floor(playhead/24)%60)+' / '+Math.floor(total/1440)+':'+S(Math.floor(total/24)%60):Math.round(actorX)+' px'
 by('seek').value=playhead;by('jump').value=mode==='tour'&&playhead>=garageCut-34?marks.length-1:marks.findLastIndex(a=>a[1]<=actorX&&(playhead>=first||a[1]===0))
 by('free').textContent=mode==='tour'?'自由跑':'自动跑'
}
by('seek').max=total-1;by('jump').innerHTML=marks.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')
function seek16(f){clearStep23();resetPass21();shoe20=null;resetTea21();jab16=null;mode='tour';look=0;carry=null;output16(f);freeze16(false)}
function freeMode(){
 if(mode==='walk'){freeze16(false);return}
 if(playhead>=finalCue){paint16.exit20(-1);output16(garageCut)}
 if(playhead<first)output16(first)
 carry=null;street16();mode='walk';freeCup=-1;freeAuto=false;freeze16(false);bar()
}
function resume16(){
 if(shoe20)return
 jab16=null
 let pos=film.findIndex(row=>row[0]>=actorX-.4)
 // 松手续播时保持当前支路，回到单道后再收回预演位置。
 if(freeAuto||freeCup>=0)return
 carry={y:actorY,x:actorX}
 if(actorX>=28600)keys.clear()
 mode='tour';output16(pos<0?total-1:first+pos);freeze16(false)
}
function doIt(){return park.interact()}
