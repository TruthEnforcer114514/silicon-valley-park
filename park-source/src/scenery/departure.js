// 终点世界坐标固定。镜头抬起给螺旋跳留空间，地面、车位、梁架和两个人一起进镜。
const exit20=(()=>{
 let active=false,attached=false
 const U=(id,tf='')=>'<use href="#'+id+'" transform="'+tf+'"/>'
 const art=(id,body)=>'<g id="'+id+'">'+body+'</g>'
 const mats=Object.entries(cell.playerCels).map(([name,s])=>art('pose'+name,s)).join('')+
 runs.map((s,i)=>art('dash'+i,s)).join('')
 const ceiling=g(0,0,1,b(-260,-349,1680,349,'#171a31')+
 n(10,i=>g(-291+i*181,-254,1,q('M-3 -36H181L124 213H-42Z',i%2?'#32354a':'#292e46',5,night)+L('M0 -32L-39 189','#525069',6)+L('M20 4L-8 161M154 -30L113 170','#1f243b',3)))+
 pipe('M-230 -102H482L533 -131H1146L1182 -97H1381','#873e3f',24,night)+L('M-230 -110H473L528 -139H1150','#df7d50',4)+
 n(3,i=>g(52+513*i,-112,1,pipe('M3 -130V-36M212 -123V-36','#4e596b',6)+box(-32,-72,302,36,'#1e283b',6)+b(-20,-61,277,18,'#a2c4bf')+b(-11,-58,258,13,'#ffe4b7')+p('M-14 -40H252L315 86H-79Z','#fff5bd0b'))) +
 q('M-230 -54H1301V2H-230Z','#283043',4,night)+n(15,j=>L('M'+(j*107-274)+' -48l51 46l52 -45','#45475c',9))+L('M-232 -51H1350','#6b6371',5)+L('M-232 -4H1320','#191f35',13))
 const marks20='<defs>'+flight20.defs20+mats+
 '<clipPath id="sink20">'+p('M-160 -400H1500V246H360V204H-160Z','white')+'</clipPath>'+
 '<clipPath id="seat21">'+p('M992 304H1144L1277 459L1262 637H997Z','white')+'</clipPath></defs>'
 const timing=[0,0,0,0,0,0,0,0,0,0,0,0,3,10,27,45,72,107,140,171,194,208,219,224,224,224,224,222,217,207,193,172,144,109,78,47,22,6,0]
 const idle=(x,y,a=0)=>g(x,y,1,u(a,use('j4','scale(.88 .88) translate(-152 -279) scale(.5)')))
 const dash=(x,y,f)=>g(x,y,.484,g(-250,-470,1,U('dash'+(Math.floor(f/2)%6))))
 const spark=(x,y,z,f)=>g(x,y,z,n(9,j=>u(j*40+7*f,p('M-4 -14L-2 -'+(j%2?63:87)+'L5 -17L0 -3Z',j%2?'#ffb343':'#fff4ba'))))
 const dust=(x,y,z,age,dir=1)=>{
 if(age<0||age>14)return ''
 return g(x,y,z,alpha(1-Math.pow(age/15,1.6),n(6,j=>{
 let v=(age+j%3)/16,r=(1-v*.8)*(j%2?12:19)
 return g(dir*(j*8+v*(45+j*18)),(j%2?-32:-16)*v*(1+Math.sin(v*3)),r*.067,
 p('M-23 2Q-23 -6 -14 -7Q-13 -19 0 -17Q12 -16 13 -8Q25 -9 23 2Z','#b0adad')+p('M-19 -2L-13 -8L-9 -6Q-4 -20 8 -12Q1 -11 -2 -4Z','#fff1c7'))
 })))
 }
 // 每一格只推进路程，不改变车头方向。取原画把手横坐标和轮胎接地点作缩放中心。
 const run21=[3,6,10,15,20,25,29,32,34,36,40,40,40,40,37,36,34,31,28,24,21,19,18,17,16,15,14,13,12,12,12,12,12,12,15,16,17,18,20,22,24,27,30,33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81]
 const motion=[{d:0,spin:0}]
 for(let v of run21){
 const last=motion.at(-1),d=last.d+v
 motion.push({d,spin:last.spin+Math.hypot(v,.307*v)/(33.6*(1+(d-v/2)*.00027))*180/Math.PI})
 }
 function route(f,sub=0){
 const old=motion[lim(f-44,0,motion.length-1)],next=motion[lim(f-43,0,motion.length-1)]
 const d=old.d+(next.d-old.d)*sub,spin=old.spin+(next.spin-old.spin)*sub
 const k=1+.00027*d,z=.342*k,roadY=347+.307*d
 const tx=333.048+d-1044*z,ty=roadY-245*k
 const ry=f>=38&&f<49?[20,20,6,-13,-13,-8,3,6,3,1,0][f-38]:f>=76&&f<=84?[6,8,12,1,-5,-3,2,1,0][f-76]:f>=45?[0,-3,0,3,1,0][f%6]:0
 const X=a=>tx+z*a,Y=a=>ty+z*(a+ry)
 return {d,spin,z,k,tx,ty,roadY,ry,X,Y}
 }
 function doorAt(f){
 return f===71?.92:f>=72&&f<=76?1:f===77?.57:0
 }
 // 把手和铰链用同一组基向量。把手坐标传给拳头和触碰那一帧的星芒。
 const knob=(f,t)=>{
 const v=doorAt(f)
 return [t.X(1044+(228*.57-26*.04)*v),t.Y(477+(228*.34+26*.018)*v)]
 }
 // 前滑沿用 Motion81 的脸和上身。后脚最后蹬地，前脚对准门槛，再将两条腿一起收入。
 const skate23=(()=>{
 const pale='#fffdf4',ink='#0c091e'
 const leg=(d,x,y,a)=>q(d,pale,10,ink)+g(x,y,1,u(a,U('pose鞋')))
 const cels=[
 [leg('M390 628Q332 647 252 745L304 771Q384 729 455 688Z',271,802,-11),
 leg('M529 654Q653 610 695 664L833 714L821 767L673 736L622 702L504 721Z',851,762,-29),-9,0,1.02],
 [leg('M421 645Q363 648 304 738L367 779Q437 761 472 715Z',335,802,19),
 leg('M519 659Q598 604 690 642L845 628L850 690L696 718L545 701Z',874,665,-45),-20,4,1.22],
 [leg('M414 632Q272 711 192 620L144 664Q212 809 459 711Z',160,665,51),
 leg('M537 644Q659 554 723 603Q745 624 781 681L724 710L664 666L588 714Z',773,722,-10),8,9,1.25],
 [leg('M413 638L351 704Q331 751 478 767L488 719L452 680L506 654Z',493,763,-13),
 leg('M522 622Q690 562 705 605L744 711L682 726L658 665L562 714Z',724,754,-13),5,12,1.18]
 ]
 return (i,x,y,z,angle)=>{
 const [heel,toe,tail,hair,stretch]=cels[i]
 const fin=g(374,588,1,u(tail,scale(stretch,1,g(-374,-588,1,U('pose鱼尾')))))
 const locks=u(hair,U('pose长发'),517,398)
 const body=fin+locks+heel+toe+U('pose前滑')
 return g(x,y,z*.591397,u(angle,g(-482,-811,1,body)))
 }
 })()
 const whip23=(j,x,y)=>{
 if(j<1)return ''
 if(j===1)return g(x,y,1,p('M-161 27Q-91 58 -36 15Q-61 62 -161 27Z','#73caff')+p('M-99 39Q-34 40 -10 4Q-30 45 -99 39Z','#efffff'))
 if(j===2)return g(x,y,1,
 p('M-204 15Q-100 106 2 15L-5 29Q26 10 23 -23Q52 10 9 45Q-69 105 -204 15Z','#2772d6')+
 p('M-193 23Q-77 99 17 19L11 32L28 14Q-13 97 -193 23Z','#87efff')+
 p('M-136 54Q-5 84 28 1Q12 78 -136 54Z M-181 31L-142 49L-169 41Z','#fff'))
 return g(x,y,1,p('M-201 71Q-95 106 -27 22L-43 49Q-98 99 -201 71Z M-106 95L-53 75L-77 90Z','#aff6ff'))
 }
 const guard23=q('M5 -12Q-7 -13 -20 -5Q-32 5 -22 17Q-13 24 13 14L23 3L16 -7Z','#233480',3,'#0c091e')+
 p('M-19 13Q-4 16 6 6L13 14Q-12 26 -19 13Z','#111540')+
 q('M5 -6L11 -12L19 -6L18 14L11 16L7 13L10 7Z','#fffdf4',2.6,'#0c091e')+
 q('M15 -6Q16 -13 24 -12Q30 -14 34 -9Q39 -9 38 -3Q41 1 38 4Q40 10 33 11Q26 15 17 10Q12 7 15 -6Z','#ffdbb7',2.9,'#0c091e')+
 L('M25 -6L34 -8M29 -2L37 -3M30 4H37','#995f59',1.5)
 function boardAt05(f,t){
  if(f<68){
   const y=Math.round(actorY)
   return [868,y+(596-y)*lim((f-12)/19)]
  }
  if(f<=71)return [[859,860,870,915][f-68],595]
  const i=f-72
  return [t.X([838,929,991,1046,1073][i]),t.Y([830,788,730,665,534][i]),
          [.48,.446,.397,.308][i],[0,-3,-7,-1][i]]
 }
 function girl(f,t){
 const pt=f<=76?boardAt05(f,t):[868,596]
 let [x,y,z,a]=pt,cel='',fx='',sh=1,trail=''
 const gap=596-Math.round(actorY)
 if(f<68){
 const approach=f>=13&&f<=31&&Math.abs(gap)>1
 if(departure16){
  const adjust=R.smooth((f-56)/12)
  const z=farewellScale16()*(1-adjust)+.481*adjust
  cel=g(x,y,1,u(f>=65?-5:0,farewellWhale16(25,f<56?-1:1,z)))
 }else cel=approach?dash(x,y,f-13):idle(x,y,f>=65?-5:0)
 }else if(f<=71){
 const j=f-68
 const [hx,hy]=knob(f,t)
 const ax=x-12*.481,ay=y-203*.481
 const [dx,dy]=j===0?[35,-8]:j===1?[91,-5]:[hx-ax,hy-ay]
 const ang=(Math.atan2(dy,dx)-Math.atan2(-131,285))*180/Math.PI
 const size=Math.hypot(dx,dy)/Math.hypot(285,131)
 cel=g(x,y,.481,g(-232,-472,1,U('pose右摆拳')))+
 (j===0?g(ax,ay,1,guard23):'<g id="grip21" data-hand="'+hx+' '+hy+'">'+g(ax,ay,size,u(ang,g(-220,-269,1,U('pose牵门'))))+'</g>')
 fx=whip23(j,hx,hy)
 if(j>=2)fx+=spark(hx,hy,j===2?.88:.41,j)
 }else if(f<=75){
 const i=f-72
 cel=skate23(i,x,y,z,a)
 sh=[1,.64,.21,0][i]
 if(i<3){
 trail=g(x,y,1,u(-5-i*5,
 p('M-236 -36L-91 -29L-53 -24L-137 -20Z M-293 -86L-101 -79L-54 -82L-137 -72Z M-237 -130L-95 -117L-88 -111Z','#65bfff')+
 p('M-159 -31L-53 -24L-107 -24Z M-233 -84L-97 -79L-65 -80L-96 -76Z M-147 -114L-42 -112L-67 -108Z','#e4ffff')))
 if(i<2)fx=g(x,y+1,1,p('M-142 -3L-9 -7L72 -1L-17 -3L-88 2Z','#dfffff'))
 }
 y=596
 }else {
 sh=0
 if(f===76){
 const hook=q('M5 -8Q-16 3 -34 -13Q-23 -26 -31 -32Q-34 -34 -41 -25Q-49 -35 -56 -30Q-60 -12 -45 -9Q-30 12 6 6Z','#283b8e',2.4,'#0c091e')+
 p('M-44 -9Q-26 4 -2 2L1 5Q-27 11 -44 -9Z','#99ccff')
 cel=g(x,y,1,u(-13,hook+L('M-67 -7q12 16 42 18','#c4eeff',2)))
 }
 }
 if(f>=72&&f<87)trail+=dust(866,596,1.13,f-72,-1)
 return {cel,fx,trail,shadow:o(x,y+1,73*sh,10*sh,'#10132c66')+o(x,y,42*sh,5*sh,'#0d173448')}
 }
 function sideCar(f,t){
 const home=f>=38,seat=f>=76
 const {tx,ty,z,ry,spin}=t
 const angle=f<38?0:f<47?[0,0,-3,-6,-4,1,3,1,0][f-38]:f<69?[0,-1,-1,0,1,1][Math.floor(f/2)%6]:f<76?1:f<80?0:-Math.min(4,Math.round((f-80)/4))
 const open=doorAt(f)
 const wheel=x=>g(x,621,1,scale(1,.92,art('wheel05_'+x,u(spin,use('ink04tire','translate(-130 -130)')))))
 const cab=home?use(f<49?'turn':'cab'):use('emptyCab')
 const passenger21=
 g(1102,f<78?411:403,.615,g(-404,-248,1,use('girl')))+
 q('M1043 459L1102 438L1155 454L1173 503L1213 555L1167 585L1078 555L1044 524Z','#263584',5,'#0c091e')+
 q('M1094 452L1119 463L1144 443L1150 463L1134 475L1152 511L1115 527L1097 499L1103 475Z','#f9f9ff',4,'#0c091e')+
 q('M1123 533L1183 515Q1200 505 1210 529L1223 574L1200 581L1183 548L1144 564Z','#fff6da',5,'#0c091e')+
 q('M1193 571Q1229 555 1240 579L1226 598L1200 596Z','#304690',5,'#0c091e')+
 q('M1055 464Q1070 452 1087 464L1118 489L1150 474L1156 506L1114 527Q1030 498 1055 464Z','#21326b',5,'#0c091e')+
 q('M1141 478L1151 465L1157 469Q1175 452 1182 477Q1194 490 1170 501L1153 501Z','#ffddb6',5,'#0c091e')+
 L('M1142 477L1153 501','#fffdf4',8)
 const seated=seat?'<g clip-path="url(#'+(open?'seat21':'pane')+')">'+passenger21+'</g>':''
 const shell=use(home?'ink04shell':'ink04emptyBody')
 const plate=open?'<g clip-path="url(#hole)">'+shell+'</g>':shell
 const hole=open?q('M992 439H1263V636L995 638Z','#171f3a',5)+p('M994 500L1080 546L1184 517L1263 555L1255 621H992Z','#344063')+L('M991 623L1130 615H1253','#63778c',7):''
 const panel20=p('M993 314L964 332L962 645L993 643Z','#424b67',night,6)+p('M993 443L1255 442L1256 635H993Z','#8c96a9',night,5)+'<g clip-path="url(#panel)">'+use('ink04emptyBody')+'</g>'+L('M995 636L992 309L1121 305Q1155 304 1170 325L1270 448',night,8)
 const flap=open?twist('translate(1272 451) matrix('+(1-.57*open)+' '+(-.34*open)+' '+(-.04*open)+' '+(1+.018*open)+' 0 0) translate(-1272 -451)',panel20):''
 const base=g(0,ry,1,cab)+use('base')+wheel(665)+wheel(1381)
 const vehicle=o(1080,710,821,53,'#12132e77')+o(1084,714,761,23,'#080e22a8')+n(2,j=>o([665,1381][j],716,117,13,'#0c1025'))+base+
 g(0,ry,1,u(angle,use('cargo'),600,451)+hole+seated+plate)
 const wrap=s=>g(tx,ty,z,s)
 return {van:'<g id="car21" data-road="'+t.d+'" data-gap="'+open+'">'+wrap(vehicle)+'</g>',flap:flap?art('flap05',wrap(g(0,ry,1,flap))):''}
 }
 const camera05=(f,a=0)=>{
 const base=timing[f]||0,lift=base+((timing[f+1]||0)-base)*a,hit=f>=38&&f<45?[8,-6,4,-2,1,0,0][f-38]:f===70?3:f===78?3:0
 const follow=R.smooth((f+a-46)/37),zoom=1-.155*lift/224+.135*follow
 set('view','translate('+(1280*.155*lift/224-360*follow)+' '+(lift*zoom+hit-96*follow)+') scale('+zoom+')')
 }
 const ticket05=f=>{
 if(f>=56){
 // 车经过时把地上的另一张票卷起来，停回原车位前。
 const v=lim((f-56)/59),a=Math.sin(v*Math.PI)
 const x03=29123+367*v-66*Math.sin(7*v)*a,y03=429+121*v-149*a+34*a*Math.sin(v*15)
 const unfold03=R.smooth(v/.13)
 set('pass16','translate('+x03+' '+y03+') rotate('+(-10+745*v)+') scale(.76 '+(.403+.357*unfold03)+')')
 by('pass16').style.opacity=by('movie').dataset.sceneReceipt==='issued'?1:0
 by('passShade03').style.opacity=(1-unfold03)*Number(by('pass16').style.opacity)
 }
 }
 const stage=f=>{
 camera05(f)
 const t=route(f),wh=girl(f,t),wf=flight20.render(f),car=sideCar(f,t)
 let surface='',road=''
 ticket05(f)
 for(let [s,amp] of [[46,1.16],[50,.85],[79,.89],[85,1.22],[90,.92]]){
 const k=route(s)
 if(f>=s&&f<s+15)road+=g(k.X(605),k.roadY,1,u(14,dust(0,0,amp,f-s,-1)))
 }
 if(f<38)surface+=o(482,373,94-(f>=14?29:0),11,'#101a3145')
 if(f>=14&&f<30)surface+=dust(476,371,1.2,f-14)+dust(484,371,1.1,f-14,-1)
 if(f>=38&&f<52)surface+=dust(180,347,.75,f-38,-1)+dust(449,347,.83,f-38)+g(410,174,1,alpha(1-lim((f-38)/6),n(10,i=>u(i*36,p('M-7 -59L0 -'+(i%2?125:145)+'L5 -60Z','#ffe592')))))
 if(f>=78&&f<=79)surface+=spark(t.X(1000),t.Y(466),f===78?.51:.28,f-78)
 const mask=f>31&&f<38?g(-24,102,.342,use('ink04emptyBody')):''
 put('drama20',road+car.van+surface+wf+mask+art('boardShade05',wh.shadow)+art('boardTrail05',wh.trail)+(f<73?car.flap:'')+art('boardPose05',wh.cel)+art('boardFX05',wh.fx)+(f>=73?car.flap:''))
 if(wh.cel)sunlight05.light30(by('boardPose05'),END)
 }
 function glide05(f,a){
  const place=(id,x,y,z=1)=>by(id).firstElementChild.setAttribute('transform','translate('+x+' '+y+') scale('+z+')')
  camera05(f,a);ticket05(f+a)
  if(f>=9&&f<=37){
   const [x,y,,z]=flight20.path05(f+a)
   place('jumpPath05',x,y,z)
  }
  const t=route(f,a)
  if(f>=44){
   place('car21',t.tx,t.ty,t.z)
   for(const n of [665,1381])by('wheel05_'+n).firstElementChild.setAttribute('transform','rotate('+t.spin+')')
   if(doorAt(f))place('flap05',t.tx,t.ty,t.z)
  }
  if(f<12||f>=31&&f<67||f>76)return
  const old=route(f),from=boardAt05(f,old)
  let dx=0,dy=0
  if(f>=69&&f<=71){
   const [hx,hy]=knob(f,t),[x,y]=knob(f,old)
   dx=hx-x;dy=hy-y
   move('boardFX05',dx,dy)
  }
  if(f>=70&&f<=71){
   // 击中后让手和把手保持接触，开门的冲击姿势到点再换。
   move('boardPose05',dx,dy)
   move('boardShade05',dx,dy)
  }else if(f>=72&&f<=75){
   const p=boardAt05(f,t),q=boardAt05(Math.min(f+1,75),t)
   const [x,y,z,angle]=p.map((v,i)=>v+(q[i]-v)*a)
   place('boardPose05',x,y,z*.591397)
   by('boardPose05').firstElementChild.firstElementChild.setAttribute('transform','rotate('+angle+')')
   move('boardShade05',x-from[0],0)
   // 速度线跟鞋，地上烟尘留在原处。
   if(f<75)place('boardTrail05',x,y)
   if(f<74)place('boardFX05',x,y+1)
  }else if(f===76){
   const [x,y]=boardAt05(f,t)
   place('boardPose05',x,y)
  }else{
   const q=boardAt05(f+1,t)
   dx=(q[0]-from[0])*a;dy=(q[1]-from[1])*a
   move('boardPose05',dx,dy)
   move('boardShade05',dx,dy)
  }
 }
 return (f,alpha=null)=>{
 if(alpha!==null){if(active)glide05(f,alpha);return}
 if(f<0&&!active)return
 if(!attached){
 by('rim16Holder').parentNode.insertAdjacentHTML('beforebegin','<g id="final20" stroke-linejoin="round" stroke-linecap="round">'+marks20+ceiling+art('drama20','')+'</g>')
 attached=true
 }
 if(active!==(f>=0)){
 active=f>=0
 for(let id of ['hero','waiting19','parked18'])on(id,!active)
 on('final20',active)
 if(!active){set('view','');by('rim16Holder').style.opacity='1'}
 }
 if(active){
 by('rim16Holder').style.opacity='1'
 stage(f)
 }
 }
})()

