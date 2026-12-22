window.parkFight={showLetter30,lifeMax21,grounded30,pluckFist30,examine30,saluteCel16,streetPose16,
 get life21(){return life30.hp},get healLeft30(){return life30.wait},
 restoreLife30:life30.reset,roadMend30:life30.step,
  road25:{
   impactTerminal30,
   duration,dilation,spectrum,imprint,cue,zenWindow19,second25,familyPose25,zenMs:durations69.家传,
   cel29,link29,times29:durations69,fastCycle22,
   art29(n){
     const raw=n[0]==='空'?lift04(A69.抓0,1,+n[1]):A69[n]
     const art=raw.replace(A69.目标,'').replace(/(id="|url\(#)([^")]+)/g,'$1road29-$2')
     return g('translate(-228 -470)',art)
   },
   pose(kind,n){
    if(kind==='家传'){
     const k='家'+n
     return g('translate(-228 -470)',A69[k]+(n===7||n===8?A69.rays[k]:''))
    }
    return streetPose16(-1,false,1,n)
   },
   ring(ms){return ring05(0,0,ms,false)},
   needle(ms){return ms<56?'':syringe09({s:{cy:0,flipped:true},ms,change:56,cx:366,hero:'',enemy:'',startX:145,startY:-129,headY:128,reach:0,miss25:true}).fx},
   prize(angle,swing,glow){return syringe09({s:{},prize26:{angle,swing,glow}})},
   charge(){tone12(490,1220,.11)}
  },
 fall21(){return g('translate(-228 -470)',slideCels[1])},
 learn20:(function build([face,ears,mouth]){
 const ink='#0c091e',gold='#ffbd46',light='#fff4b0'
 const colors=['#ff6593','#ae8aff','#43dcff','#72ffbf']
 const group=(attr,s)=>'<g '+attr+'>'+s+'</g>'
 const path=(d,c,w=0)=>'<path d="'+d+'" '+(w?'fill="none" stroke="'+c+'" stroke-width="'+w+'"':'fill="'+c+'"')+'/>'
 const fade=(a,s)=>a<=0?'':a>=1?s:group('opacity="'+a.toFixed(3)+'"',s)
 const rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const at=(x,y,s,z=1,r=0)=>g('translate('+x+' '+y+') rotate('+r+') scale('+z+')',s)
 const line=d=>path(d,ink,15)+path(d,gold,8)+path(d,light,2.5)
 const star=(x,y,z)=>at(x,y,path('M0 -36Q3 -4 24 0Q3 3 0 36Q-3 3 -24 0Q-3 -4 0 -36','#fffde3'),z)
 const rim=path(face,ink,16)+path(face,gold,9)+path(face,light,5)+path(face,ink,3)
 const cat=(i,on)=>group('data-cat20="'+i+'"',path(face,on?colors[i]:'#ffd78c')+rim+
  path(ears,on?'#60508a':'#d77445')+'<ellipse cx="-13" rx="4.5" ry="7" fill="'+ink+'"/><ellipse cx="13" rx="4.5" ry="7" fill="'+ink+'"/>'+path(mouth,ink,3.2)+path('M-32 -2Q-34 15 -17 22',light,3))
 const cache=new Map()
 // 只给复制到前景的原画局部 id 加前缀，尤其是旋身和肘击的裁切路径。
 function art(key,ghost=false){
  const k=(ghost?'g':'p')+key
  if(cache.has(k))return cache.get(k)
  let s
  if(typeof key==='number'){
   if(key===24){
    const [b,f]=bodies.L[2],[a,h]=moves[4][1]
    s=stepStill[0]+b+a+f+h
   }else s=g('scale(2.1978022) translate(38 0)',whaleClip05('punch',key))
  }else if(key[0]==='跑')s=g('translate(-75 -2)',sprintCels[+key[1]])
  else if(key[0]==='闪')s=slideCels[+key[1]]
  else s=A69[key]
  if(!s)throw Error('缺动作 '+key)
  if(typeof key!=='number'||key===24)s=g('translate(-228 -470)',s)
  if(ghost)s=s.replace(/#[a-f\d]{6}/gi,c=>['#0c091e','#121544','#263584'].includes(c.toLowerCase())?'#0d203b':c.toLowerCase()==='#fffdf4'?'#dfffff':'currentColor')
  cache.set(k,s)
  return s
 }
 // 每拍 10 格，6 小节。手、脚、脸均为原格，只有位移和吊坠的摆动单独采样。
 function pose(f){
  const between=(a,b,x,y)=>x+(y-x)*ease((f-a)/(b-a))
  let x=475,y=544,z=.79,key=0
  if(f<64)key=f<7?16:f<10?17:f<13?18:24
  else if(f<70)key=f<67?19:0
  else if(f<78){key='闪1';x=between(70,77,475,288)}
  else if(f<108){
   const u=(f-78)%5
   key=Math.floor((f-78)/5)*4+[0,1,2,2,3][u]
   x=288+(f-78)*9
  }else if(f<121){
   x=between(108,119,558,912)
   key=f<114?'跑'+(f-108):f<119?'左肘':'刹停'
  }else if(f<145){
   x=between(121,127,912,676)
   key=f<124?'转身':f<128?'铲入':f<133?'挑升':f<136?'翻鳍':f<140?'下拉':'拍地'
  }else if(f<159){
   x=between(145,158,676,367)
   key=f<157?'回旋'+((f-145)%3):'回身'
  }else if(f<173){
   x=367+(f-159)*9
   key='抓'+[0,1,2,2,3,4,5,5,6,7,8,8,9,0][f-159]
  }else if(f<180){
   x=between(173,179,493,404);key=f<177?'闪1':'刹停'
  }else if(f<210){
   x=404
   key='家'+(f<183?0:f<186?1:f<189?2:f<192?3:f<195?4:f<198?5:f<200?6:f===200?7:f===201?8:9)
  }else if(f<217){
   x=between(210,216,404,475)
   key=f<214?'刹停':0
  }else key=f<218?16:f<220?17:f<222?18:f<233?24:f<236?19:0
  return {x,y,z,key}
 }
 function figure(f,i=-1){
  const {key,x,y,z}=pose(f)
  const prefix='learn20_'+(i<0?'main':i)+'_'
  let src=art(key,i>=0)
  if(src.includes(' id="'))src=src.replace(/( id="|url\(#|href="#)([\w\u4e00-\u9fff-]+)/g,'$1'+prefix+'$2')
  const body=at(x,y,src,z)
  return group(i<0?'data-hero20="'+key+'"':'data-echo20="'+i+'" color="'+colors[i]+'"',body)
 }
 function charms(f){
  if(f<10||f>=233||f>=70&&f<210)return ['','']
  const last=f>=210,age=last?f-220:f-10
  const cx=475+330*.79,cy=544-416*.79
  let back='',front=''
  const separate=last?1-ease((f-210)/10):ease((f-55)/13)
  const angle=last?9*Math.sin(age*.33):(-48*Math.cos(age*.31)*Math.exp(-age/13)+6*Math.sin(age*.25))
  const a=angle*Math.PI/180
  const px=cx+68,py=cy+31
  const clip='M-34 -4C-94 -90 58 -111 69 -32C77 15 61 35 40 42'
  if(separate<1&&(!last||f>=220)){
   back+=at(cx,cy,fade(1-separate,line(clip)))
   front+=at(cx,cy,fade(1-separate,line('M-21 -4Q38 25 58 7Q71 -3 69 -32')+line('M55 8Q81 12 68 38')))
  }
  let lx=px,ly=py
  for(let i=0;i<4;i++){
   const j=i+1,h=78*j-12,on=last||f>=40+i*4
   const x0=px-Math.sin(a*(1+i*.085))*h,y0=py+Math.cos(a*(1+i*.085))*h
   const theta=(i*90-135+(separate-1)*12)*Math.PI/180
   const arc=Math.sin(separate*Math.PI)
   const x=x0+(640+490*Math.cos(theta)-x0)*separate
   const y=y0+(337+237*Math.sin(theta)-y0)*separate+[-110,-22,30,90][i]*arc
   const pop=Math.max(0,1-Math.abs(f-(40+i*4))/4)
   back+=fade(1-separate*5,line('M'+lx+' '+ly+'L'+x+' '+y))
   const size=(.79+pop*.19)*(last||f<64?1:1-ease((f-64)/6))
   front+=at(x,y,cat(i,on),size,angle*(.65+i*.12))
   if(pop>0||last&&i===((f-220)>>1))front+=star(x+27,y-23,last?.75:pop)
   lx=x;ly=y
  }
  return [back,front]
 }
 const field='<defs><radialGradient id="learn20wash" cy=".52" r=".65"><stop stop-color="#145079" stop-opacity=".29"/><stop offset="1" stop-color="#061133" stop-opacity=".86"/></radialGradient></defs><rect width="1280" height="720" fill="url(#learn20wash)"/>'
 const bursts=rep(45,i=>at(635,352,path('M380 0L900 -'+(7+i%3*19)+'L900 21Z',i%3?'#399ac6':'#4b63c6'),.95+i%7*.12,i*8))
 function frame(f){
  let back=fade(f<40?.72:1,field)
  const live=f>=54&&f<=215
  const [ring,cats]=charms(f)
  if(live){
   back+=fade(.18,g('rotate('+(f*.28)+' 635 352)',bursts))
   back+=rep(20,i=>{
    const x=((i*431-f*(40+i%5*15))%1730+1730)%1730-300,y=20+(i*313)%655
    return at(x,y,path('M0 0L'+(185+i%7*29)+' -3L'+(264+i%7*29)+' 0Z',colors[i%4]),i%2?.8:1.4)
   })
  }
  const {x,y}=pose(f)
  const beat=1-(f%10)/10
  back+=at(x,y-1,'<ellipse rx="147" ry="19" fill="#0b1035" opacity=".44"/>')
  if(live)back+=at(x,y,g('scale(1 .125)',fade(.6*beat,'<circle r="'+(310-174*beat)+'" fill="none" stroke="#acffff" stroke-width="11"/>')))
  if(f>=61&&f<181){
   for(let i=0;i<4;i++){
    const n=f-2*(4-i)
    back+=fade(.22+i*.115,figure(n,i))
   }
  }
  if(f===200||f===201)back='<rect width="1280" height="720" fill="'+(f===200?'#000':'#fff')+'"/>'
  if(f>=54&&f<64)back+=fade((64-f)/10,at(780,225,'<circle r="'+((f-53)*95)+'" fill="none" stroke="#cbffff" stroke-width="15"/>'))
  return group('data-learn20="'+f+'" stroke-linejoin="round" stroke-linecap="round"',back+ring+figure(f)+cats)
 }
 let last=-1,s=''
 return t=>{
  const f=Math.floor(t*24+1e-6)
  if(f<0||f>=240)return ''
  if(f!==last){s=frame(f);last=f}
  return fade(Math.min(1,(f+1)/5,(240-f)/5),s)
 }
})(["M-35 -2L-39 -41L-15 -26Q0 -30 15 -26L40 -43L35 3Q34 29 0 31Q-35 30 -35 -2Z","M-31 -29L-28 -15L-18 -21Z M31 -29L29 -15L20 -20Z","M-9 10Q-5 16 0 10Q6 16 10 9"]),
 runIn23(k){if(['w','a','s','d'].includes(k)&&keys.has(k)){fastKey=k;tap=''}},
 shake23(v){if(v!=null&&Number.isFinite(v))levels[1]=Math.max(0,Math.min(100,v));return levels[1]},
 rush29(){
   if(locked27()){this.down('l');return}
   if(session.phase!=='fight'||held69||act69||duel?.cage)return
   keys.add('l');start69('冲旋');cel69='回旋0';paint()
 },
 elbow23(){if(bout27){bout27.first='elbow27';bout27.press.add('j');return}if(session.phase!=='fight'||held69||act69||duel?.cage)return
   keys.add('j');lock69=false;start69('肘击');cel69='左肘';paint()
 },
 stepPose23(i){return g('translate(-228 -470)',slideCels[i])},
 punchCycle18:cycle,punchCel18:ms=>fistCel08(ms/cycle),swing18:()=>sound(-1),laugh02:laughSound02,pair08,groundBook09,stumble09,hopeApricot09,cashFloor09,propPose,ink36(z,k,look=-1,air30=false){return apricotDraw05({id:116,id05:36,outfit:'apricot',look,air30,ink36:k},z==='sync'?'speed':z,k,0)},dragonStart(f,look,part='idle'){return typeof dragonIntro05==='function'?dragonIntro05(f,look,part):street05(21,f,look)},dragonDown:dragonDown05,dragonTwitch:dragonTwitch05,whaleClip:whaleClip05,hookCel07(ms){const peak=.31*cycle;return ms>=peak&&ms<peak+1000?18:16+fistCel08(ms<peak?ms/cycle:.64+(ms-peak-1000)/cycle)},street:street05,sample:sample05,skillInfo:action05,
 note:tone12,track06,foley23:playSfx23,foot23,levels23:updateEffects23,
 mixRead23:()=>({fx:effects23,cache:bus23?.bank.size()||0}),
 soundOn(on){parkMuted=!on;track06.mute(!on);updateEffects23()},
 eggArt16(id,pose,look){return parkView13({id:id+1600,id05:id,outfit:'p'+id,role:'punch',look,eggJoy16:true,state:'ready',hp:50,t:0,age:800,lift:0,pace:0,y:346,z:346},pose,0)},
 portrait(id,role,outfit,pose,look=-1,expression=0){
  const q={role,look,outfit,id05:id,id:id+80,state:'ready',hp:50,age:800,lift:0,pace:0,y:346,z:346,t:0,box:role==='shield'}
  if(airCels03.has(q))return agentView13(q,pose,expression)
  const prop=pose.replace(/Up$/,'')
  if(propHands[prop]){
   const skin=wardrobe13[outfit],one=prop==='sign'||prop==='ball'
   const raw=body12(q,pose,0,{...skin,palm:({side})=>one&&side===1?oval13(0,0,8.1,8.2,skin.hand,skin.line,2.6):''})
   return '<g data-outfit="'+outfit+'" data-cel="'+pose+'">'+raw+'</g>'
  }
  return (typeof parkView13==='function'?parkView13:agentView13)(q,pose,expression)
 },
 start({idle27=[],roadMs25=0,wave23,power19=60,banDemo=false,spar=false,entry=[],ids=[],infect=false,px,py,list,skins,left=49,top=168,zoom=1.095,slow,group,unlock}){
  resetBout27()
  if(duel?.cage){duel.cage.blur();hideBan09()}
  castIds05=ids;duel=null;parkSkins=skins;houseLook13=skins[0]||'apricot'
  rooms12[0]={px,list,name:'运动会',hint:''}
  const stage=$('field')
  stage.style.cssText=`position:absolute;pointer-events:none;overflow:visible;display:block;left:${left/12.8}%;top:${top/7.2}%;width:${1080*zoom/12.8}%;height:${450*zoom/7.2}%`
  reset();hunger69=power19;tap='';y=py;session.phase='fight';facing=list[0][1]<x?-1:1
  learnedFast24=!!slow;$('slot72').selectedIndex=0
  resetDuel({group,unlock,infect});if(spar&&group===13)duel.spar=true
  if(group===15)duel.bounds09={lo:(18-left)/zoom,hi:(1262-left)/zoom}
  if(wave23?.line?.length)queue27(wave23.line.slice(ids.includes(0)?1:0),x<540?1:-1,585)
  for(const [j,q] of team.entries()){
   q.idle27=idle27[j]||null
   if(wave23){
    if(q.role==='call')q.called=true
    if(!q.id05&&wave23.line?.length)enlist27(q,wave23.line[0])
   }
   const pos=entry[j]
   if(group===13&&!spar){
    if(!j){q.walk=false;duel.stroll07=true;duel.arrive07=Math.abs(q.x-x);q.entry04=null}
    else if(pos?.id)q.perch07=pos
   }else if(group===1&&pos?.swing16)loadSwing16(q,pos)
   else if(pos&&!spar&&group!==15&&!(group===5&&!j)){
     const lead=j===(group===5?1:0)
     const [sx,sy]=pos
     q.x=sx;q.y=q.z=sy;q.look=side12(q);q.first26=lead
     const offset=sx-x,sgn=Math.sign(offset)||facing
     const tx=clamp(lead&&Math.abs(offset)<93?x+sgn*93:sx,88,992)
     const tz=clamp(lead&&Math.abs(sy-y)<100?y:sy,274,411)
     if(Math.hypot(sx-tx,sy-tz)>.05)q.place26={tx,tz}
     if(lead)facing=sgn
   }
   else if(pos) q.entry04={dx:pos[0]-q.x,dy:pos[1]-q.y,ms:j?263:151}
  }
  if(group===5){
   const q=team[0]
   duel.dropDone20=team.length===1
   if(!duel.dropDone20){
    const [sx,sy]=entry[0]
    q.entry04=null
    q.perch07={roof20:true,wait:Infinity,ms:1,sx,sy,scale:.635/zoom}
    state12(q,'roof20')
    facing=team[1].x<x?-1:1
   }
  }
  if(banDemo&&group===15){
   hunger69=100
   beginBan09(duel)
  }
  if(roadMs25>0&&learnedFast24&&!banDemo){
    remaining=Math.min(duration,roadMs25);born=clock-(duration-remaining);exitAt=-999;nextPrint=clock
  }
  if(group===14&&!wave23&&!spar)ticketPair30()
  if(!spar&&!banDemo&&(group===13||group===15||group===5&&duel.dropDone20))startBout27(group)
  paint()
 },
 wave23(){
  const line=team.filter(q=>q.backup27&&q.hp>0).map(q=>({...q.backup27,hp:q.hp})).concat(reserve27)
   return line.length||team.some(q=>q.role==='call'&&q.called)?{art:line[0]?.art||0,line}:null
 },
 floor16(){
  return team.filter(q=>q.id05!==21&&q.id05!==36&&q.landed19).map(q=>{
   if(q.landed19){
    drawFloor19(q)
    return {id:q.id05,x:q.x,z:q.z,flat:true,svg:q.floorNode19.innerHTML}
   }
   const art=agentView13({...q,state:'ready'},'gasp',0)
   return {id:q.id05,x:q.x,z:q.z,flat:false,svg:oval12(q.x,q.z+1,40*scale15,6,'#18345830')+tr(q.x,q.z,g('scale('+(-q.look*scale15)+' '+scale15+')',art))}
  })
 },
 positions(){return team.map(q=>{
  if(duel?.cage&&duel.q===q)return [duel.cage.cx,duel.cage.cy]
  if(duel?.hope09&&duel.q===q)return [q.x,q.z]
  if(q===carried)return [x+facing*115,y-70]
  const l=layout12(q);return [l.X,l.Y]
 })},
 tick(dt){
  if(!pause&&!stopped12()){
   collect30=dt>1000/60+1e-6&&!duel?.cage&&!bout27
   for(let n=duel?.cage?dt:Math.min(80,dt);n>1e-6&&!stopped12();n-=1000/60){
    if(collect30&&(duel?.cage||bout27))commit30()
    if(bout27){renderBout27(Math.min(1000/60,n));continue}
    if(!duel?.cage){advance(Math.min(1000/60,n));collapse26(duel);continue}
    const c=duel.cage
    c.step(n);syncBan09(duel);paint();break
   }
   if(collect30)commit30()
  }
   if(newFloor30||duel?.i===13&&duel.q.hp<=0||session.phase==='won'){
    newFloor30=false
    window.framesInUse30.flush()
   }
  return this.status()
 },
 status(){
  const cage=duel?.cage
  const ok=!locked27()&&session.phase==='fight'&&!(duel?.i===15&&!duel.q.hp)&&!pause
  const second=zenWindow19()
  const zen=ok&&!cage&&!stiff&&(act69?.kind==='家传'?second&&hunger69>=60:!held69&&!slip&&!flight69&&hunger69>=40)
  const speed=ok&&learnedFast24&&(cage?hunger69>=100&&cage.read().canFast:(duel?.i===15&&remaining>0||!stiff)&&act69?.kind!=='家传'&&(remaining>0||hunger69>=100))
  const infect=ok&&trial05&&hunger69>=100&&!cast09&&!duel?.bookSide09&&(cage?cage.read().canPollute:!!aimInjection09())
  const ready21={zen,speed,infect}
  const state=cage?'CAGE':stiff?'HIT':act69?'SKILL':beat?'ATTACK':slip?'DODGE':running?'MOVING':'READY'
  const command=cage?'':stiff?'recover()':act69?({风车:'windmill()',抓举:'grab()',抛箱:'throw.box()',家传:'shockwave()'}[act69.kind]||act69.kind+'()'):beat?['jab','straight','hook','swing','upper','upper'][beat.m]+'()':slip?'dash()':held69?'hold()':running?'move '+(facing>0?'right':'left'):'await input'
const t23=clash23()
  return {opening27:bout27?.i,scene27:locked27(),duet23:t23?{...t23,art:undefined}:undefined,pending23:reserve23?.k,slide23:slip?.t,stiff23:stiff,waitK23:Math.max(0,stepUntil19-clock),actAge23:act69?.t,actEnd23:act69?.d,counter19:pulse19&&clock<pulse19.until?pulse19:null,kReady19:clock>=stepUntil19&&!slip&&!stiff&&act69?.kind!=='家传'&&act69?.kind!=='抛箱',zen19:typeof zenWindow19==='function'&&zenWindow19(),state,command,clock,world,strikeCount,gripCount,trial:trial05,ready21,ultimate:slot09?'pollute':$('slot72').selectedIndex===1?'sandevistan':'zen',pollution:pollutionState09(),armed:armed05,opp:team.map(q=>[q.id05,q.state,q.kind,Math.round(q.t),q.hp]),cel:cel69,grip:carried?.outfit,hp:carried?.hp,kind:act69?.kind,frame:act69?.t,ghosts:history51.length,blink:!!stiff||clock%4800>4640,duel:fightDuel09(),x:cage?.x??x,y:cage?.y??y,facing:cage?.side??facing,phase:session.phase,impact30:session.impact30,life21:life30.hp,maxLife21:lifeMax21,loss:session.loss,kills:session.kills,power19:hunger69,hunger:hunger69,combo,left:team.filter(q=>q.hp>0).length,held:held69,remaining,dilation,pending27:reserve27.length,arrivals27:team.filter(q=>q.backup27).map(q=>[q.id,q.backup27.n,q.art02,q.edge,q.landed19||false]),call:session.calls,cancel:session.cancel,stolen:session.steals,spin:session.turns15,slow:$('slot72').selectedIndex===1}
 },
 select21(i){
  if(stopped12()||i===1&&!learnedFast24||i===2&&!trial05)return
  if(i!==2)$('slot72').selectedIndex=i
  slot09=i===2
 },
 down(k){
  if(stopped12()||duel?.fell26||duel?.i===15&&!duel.q.hp)return
  if(locked27()){
    if(bout27&&bout27.ms===0&&!bout27.first&&['j','l','u',' '].includes(k))bout27.first=k
    if(['a','s','d','w','j'].includes(k))keys.add(k)
    if(bout27)bout27.press.add(k)
    return
  }
  if(k==='r'||k==='q'||k==='e'||k==='pollute')return
  if(k===' ')reserve23=null
  if(k===' '&&slot09){fireInjection09();paint();return}
  if(duel?.cage){
   if(k!==' '||$('slot72').selectedIndex===1&&hunger69>=100)duel.cage.down(k)
   syncBan09(duel);paint();return
  }

  control12(k)
 },
 up(k){if(bout27)bout27.press.delete(k);if(duel?.cage){duel.cage.up(k);return}release(k)},
 unfocus(){if(bout27){bout27.press.clear();bout27.first=''}reserve23=requestStep=pending69=null;if(duel?.cage)duel.cage.blur();for(const k of [...keys])release(k);queued=false;clearSprint()},
 close(){impactTerminal30(0);resetBout27();this.unfocus();$('cash09')?.remove();$('book09')?.remove();if(duel?.cage){hideBan09();duel.cage=null}dragonSpeech09(null);$('field').style.display='none';releaseBattle30()}
}
