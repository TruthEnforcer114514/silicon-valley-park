// 鲸鲸握住的是后领。每个剪影分别指定支点、支撑脚、弯肘、握点和被拎者的滞后姿态。
const swingArt15=(()=>{
 const holder=document.createElement('div')
 holder.innerHTML='<svg>'+A69['抓0']+'</svg>'
 const pieces=[...holder.firstElementChild.children]
 const cut=(n,i,j)=>g(pieces[n].getAttribute('transform'),[...pieces[n].children].slice(i,j).map(v=>v.outerHTML).join(''))
 const local=v=>g('scale(.451) translate(-228 -470)',v)
 const back=local(pieces[3].outerHTML),tail=local(pieces[2].outerHTML)
 const dress=local(cut(4,0,14)),face=local(cut(4,14,45)),guard=local(cut(4,45,54))
 const fist="<path fill=\"#fffdf4\" stroke=\"#0c091e\" stroke-width=\"2.80\" d=\"M236 163Q246 158 248 168Q254 169 250 176Q255 182 248 185Q248 193 236 192L231 175Z\"/><path fill=\"#0c091e\" d=\"M235 159C244 162 247 190 238 192Q212 196 212 182Q208 175 212 169Q212 157 235 159Z\"/><path fill=\"#ffdab4\" d=\"M234 162C241 165 243 188 237 189Q214 193 215 181Q211 174 215 170Q215 160 234 162Z\"/><path fill=\"#0c091e\" d=\"M213 166L226 167L213 170Z M213 178Q221 177 228 178L213 181Z\"/>"
 const shoeL=g('scale(.8) translate(-150 -278)',[...pieces[0].children].slice(3,7).map(v=>v.outerHTML).join(''))
 const shoeR=g('scale(.8) translate(-221 -278)',[...pieces[0].children].slice(7).map(v=>v.outerHTML).join(''))
 const ink='#0c091e',blue='#263584',white='#fffdf4',cyan='#aeefff',skin='#ffdab4'
 const line=limb13,flat=fill13
 const P=(d,fill,w=2.9)=>edge13(d,fill,ink,w)
 const rad=x=>Math.PI*x/180
 const about=(cx,cy,ang,v)=>turn12(cx,cy,ang,tr(-cx,-cy,v))
 const wrist=(x0,y0,tx,ty,s=1)=>turn12(x0,y0,Math.atan2(ty-y0,tx-x0)*180/Math.PI,g('scale('+(s*.8)+') translate(-226 -175)',fist))
 const openHand=P("M-12 -9C-14 -20 -10 -21 -4 -14L0 -12Q14 -18 19 -13Q21 -9 7 -6Q25 -9 24 -3Q24 1 9 2Q22 2 20 7Q17 11 5 9Q13 13 8 16Q-11 18 -13 8Z",skin,2.5)+line("M3 -5L9 -6M4 2L10 2M0 8L6 9",ink,1.65)
 const cuff=P('M-18 -11Q-15 -17 -11 -13Q-6 -12 -9 -5Q-7 3 -10 9Q-7 15 -14 14Q-18 17 -21 11Q-17 1 -18 -11Z',white,2.25)
 function foot([x1,y1,a,mx,my],s){
   const d=my===-66?'M16 -48 Q53 -72 60 -60 L'+x1+' '+(y1-9):'M'+(s*15)+' -47 Q'+mx+' '+my+' '+x1+' '+(y1-9)
   return line(d,ink,19.5)+line(d,white,14)+turn12(x1,y1,a,s<0?shoeL:shoeR)
 }
 function arm([ax,ay,mx,my,hx,hy],big=false,open=false){
   const ux=hx-mx,uy=hy-my,d=Math.hypot(ux,uy)||1,c=ux/d,s=uy/d,ex=hx-c*13,ey=hy-s*13
   const w=big?15:12,u=big?18:11
   const a=Math.atan2(uy,ux)*180/Math.PI
   const side=[-s,c],q=(x,y,i)=>[x+i*side[0],y+i*side[1]].map(v=>v.toFixed(2)).join(' ')
   const edge='M'+q(ax,ay,-w)+' Q'+q(mx,my,-w-5)+' '+q(ex,ey,-u)+' Q'+(hx-c*7)+' '+(hy-s*7)+' '+q(ex,ey,u)+' Q'+q(mx,my,w+6)+' '+q(ax,ay,w)+'Z'
   const center='M'+ax+' '+ay+' Q'+mx+' '+my+' '+ex+' '+ey
   const sleeve=line(center,ink,w*2+5)+line(center,blue,w*2-.5)
   const ends=big?P("M-9 -106Q1 -113 18 -104Q81 -87 127 -121Q143 -110 144 -94Q69 -57 0 -78Q-14 -82 -9 -106Z",blue,3.1)+flat("M4 -80Q50 -81 109 -89Q69 -72 4 -80M-4 -104Q11 -106 24 -99L-6 -100Z","#121544"):''
   return [big?ends:sleeve,open?turn12(hx,hy,a,g('scale('+(big?1.36:1)+')',cuff+openHand)):wrist(hx,hy,mx,my,big?1.16:1)]
 }
 // dir，躯干角，脚，尾鳍角，肘和掌心，被抓者朝向、肢体格、前后景。
 const cells={
 '-1':[1,-10,[-37,0,0,-32,-22],[37,-1,0,31,-23],13,[30,-103,86,-70,111,-112],-24,'held',0],
 0:[1,-12,[-47,-1,0,-40,-20],[29,-2,7,38,-30],21,[30,-99,86,-86,118,-116],-85,'stream',0],
 1:[1,5,[-29,0,0,-39,-28],[41,-9,18,25,-14],-12,[22,-104,59,-93,88,-74],-67,'tumble',1],
 2:[1,1,[-16,0,0,-23,-29],[29,-22,27,53,-19],-22,[24,-95,49,-66,5,-66],-39,'windNear',1],
 3:[-1,9,[-42,-6,-6,-34,-20],[29,0,0,39,-28],19,[-17,-106,-59,-90,-82,-67],5,'windNear',1],
 4:[-1,-11,[-44,0,0,-41,-27],[38,0,0,36,-22],15,[-25,-96,-86,-69,-119,-111],38,'stream',1],
 5:[-1,3,[-27,0,0,-29,-19],[56,-17,18,47,-14],-7,[-20,-100,-97,-112,-93,-168],66,'stream',0],
 6:[0,0,[-32,0,0,0,0],[29,0,0,0,0],0,[-21,-106,-76,-162,-4,-181],88,'windFar',-1],
 7:[1,-3,[-28,0,0,-36,-20],[53,-15,8,31,-10],-11,[22,-102,91,-123,92,-164],126,'tumble',-1],
 8:[1,-13,[-38,0,0,-31,-19],[64,-27,38,67,-66],25,[-21,-101,-85,-109,-108,-147],47,'tumble',1],
 9:[1,8,[-42,0,0,-24,-18],[64,-4,0,40,-38],-20,[-20,-94,-80,-163,13,-180],68,'windFar',1],
 10:[1,21,[-57,-7,22,-18,-19],[62,0,0,61,-38],-38,[0,-92,86,-68,147,-109],0,'',1],
 11:[1,30,[-61,-29,44,-30,-6],[56,0,0,56,-38],-52,[1,-87,87,-64,116,-47],0,'',1],
 12:[1,13,[-57,-3,14,-38,-12],[54,0,0,45,-34],-18,[-12,-87,39,-43,71,-61],0,'',1]
 }
 function heroCell(i){
   let [dir,lean,f0,f1,tw,A,r,pose,layer]=cells[i]
   const [sleeve,hand]=arm(A,i===10,i>=10)
   const view=v=>g('scale('+dir+' 1)',v)
   const torso=v=>view(about(0,-59,lean,v))
   let figure=''
   if(!dir)figure=local(A69['回身'])
   else{
    const head=torso(about(10,-106,lean*-.34,face))
    const rear=torso(about(10,-106,lean*-.34,back))
    const whale=torso(about(-24,-45,tw,tail))
    const offhand=i>=8?arm(i===8?[22,-101,59,-82,91,-97]:i===9?[24,-101,74,-98,88,-128]:i===10?[30,-106,55,-94,41,-70]:i===11?[30,-94,70,-74,37,-61]:[20,-97,61,-92,48,-79]):null
    const nearArm=offhand?offhand.join(''):torso(guard)
    const shoulder=oval13(A[0]+(i>7?4:0),A[1]-2,15.2,15.5,white,ink,2.7)
    figure=whale+view(foot(f0,-1)+foot(f1,1))+rear+(layer>0?(i>=8?nearArm:''):sleeve)+torso(dress)+(layer>0?shoulder:'')+head+(layer>0?((i<8?nearArm:'')+sleeve):nearArm)
   }
   return {i,figure,hand,open:arm(A,false,true)[1],sleeve,dir,pose,r,layer,xy:A.slice(4)}
 }
 // 逐格用被拎者的头、胸和双脚计算挥扫范围。纵深单独按近侧与远侧的弧线取值。
 function contact16(c,i){
   const [X,Y]=c.xy,[ch,h,lf,ln]=poses12[c.pose],co=Math.cos(rad(c.r)),si=Math.sin(rad(c.r))
   let L=Infinity,R=-Infinity,U=Infinity,D=-Infinity
   function add([u,v],r){
     const px=(u-11)*scale15,py=(v+105)*scale15
     const ax=X+px*co-py*si,ay=Y+py*co+px*si
     L=Math.min(L,ax-r);R=Math.max(R,ax+r);U=Math.min(U,ay-r);D=Math.max(D,ay+r)
   }
   add(h,35);add(ch,23);add(lf,10);add(ln,10)
   return [L,U,R,D,[0,34,48,34,0,-34,-48,-34][i]]
 }
 const drawings=Object.fromEntries(Object.keys(cells).map(k=>[k,heroCell(+k)]))

 // 小克和裙子按同一姿势一起替换，既不随鲸鲸的透视缩放，也不复制进玩家残像。
 function rider(q,c,zoom){
   if(!q||!c.pose)return ''
   const [X,Y]=c.xy
   const show=airCels03.wind(q,c.i)||agentView13(q,c.pose,windFace17(q))
   const size=scale15*.451/zoom
   return '<g data-held="'+q.id+'">'+turn12(X,Y,c.r,g('scale('+size+') translate(-11 105)',show))+'</g>'
 }
 function orbit(i,level){
   const turn=(i*45-14)*Math.PI/180
   let art=''
   for(let k=0;k<4;k++){
     const n=turn+k*.08,a=n-(1.3+.3*level)+k*.21,R=184+9*k,H=82+7*k
     const at=(b,w)=>((R+w)*Math.cos(b)).toFixed(2)+' '+(-122+(H+w)*Math.sin(b)).toFixed(2)
     const d='M'+at(a,0)+' A'+R+' '+H+' 0 0 1 '+at(n,0)+' Q'+at(n-.27,-2-k)+' '+at(n-.37,-2.3)+' A'+(R-3)+' '+(H-3)+' 0 0 0 '+at(a,0)+'Z'
     art+=flat(d,[ink,'#fffefa',blue,'#e9feff'][k])
   }
   return art
 }
 const pitchArc=flat('M-132 -130Q-101 -269 65 -216Q-89 -255 -132 -130 M-102 -159Q-43 -265 110 -188Q-42 -259 -102 -159 M-48 -209Q36 -238 115 -178Q25 -251 -48 -209',white)
 const throwLines=flat('M-84 -193Q34 -220 163 -127Q56 -227 -84 -193 M-41 -180Q79 -200 155 -119Q55 -193 -41 -180 M-109 -127L111 -136L8 -132Z M-79 -91L103 -102L-6 -91Z',white)+flat('M-86 -184Q34 -212 113 -154Q32 -217 -86 -184 M-19 -110L117 -120L85 -116Z',ink)
 const slam=flat('M55 -179Q168 -105 112 -30Q188 -104 55 -179 M87 -186Q175 -119 132 -56Q191 -111 87 -186M143 -48Q181 -110 132 -149Q177 -99 143 -48',white)
 const dust=flat('M-86 -3Q-109 -2 -111 -10Q-109 -15 -101 -11Q-109 -27 -94 -23Q-88 -19 -91 -15Q-82 -18 -77 -8L-66 -6Q-84 -5 -86 -3 M14 -2L62 -4L80 -14Q90 -14 77 -6Q94 -10 92 -5L75 -2Z',white)
 const spinLines=flat('M-80 -4Q-137 10 -7 9Q-114 10 -80 -4M-64 -3Q-91 3 -38 6Q-107 7 -64 -3 M52 6Q113 3 63 -5Q128 5 52 6Z',blue)
 function drawWind(i,q,zoom,lvl=0){
   let c=drawings[i],loading=i>=8&&i<10,whirl=i>=0&&i<8
   const passenger=rider(q,c,zoom)
   const sweep=whirl?orbit(i,lvl):i===9?pitchArc:i===10?throwLines:i===11?slam:''
   let marks=whirl?spinLines:i===10||i===11?dust:''
   if(whirl&&act69?.kind==='风车'&&act69.moving16){
     const trail=act69.moving16
     const streak=i%2?'M-109 -4L-38 -6L-67 -3Z M-78 1L-32 0L-59 2Z':'M-90 1L-28 -1L-57 2Z M-116 -6L-53 -5L-67 -3Z'
     marks=g('rotate('+trail.angle+')',flat(streak,white))+marks
   }
   if(i>=-1&&i<=12&&act69?.kind!=='脱手'){
     const turnB03=(i===5||i===7)&&act69?.kind==='风车'&&act69.t>=act69.edge-[83,68,57,51][lvl]*.5
     const name03='#whirl03-'+(i+1)+(turnB03?'b':''),under03='<g data-whirl03="'+i+'"><use href="'+name03+'"/></g>'
     const over03=passenger&&i<10&&(i<5||i>7)?'<use data-grip03="'+i+'" href="'+name03+'-f"/>':''
     const picture03=(i===5||c.layer<0)?passenger+under03:under03+passenger+over03
     return g('translate(228 470) scale('+(1/.451)+')',marks+sweep+picture03)
   }
   let figure=c.figure
   const hand=act69?.kind==='脱手'?c.open:c.hand
   if(c.layer<0)figure=(c.dir===0?c.sleeve:'')+passenger+hand+figure
   else if(i<10)figure+=(q&&airCels03.has(q)?passenger+hand:hand+passenger)
   else figure+=hand
   return g('translate(228 470) scale('+(1/.451)+')',marks+sweep+figure)
 }
 drawWind.anchor=i=>{
   const {xy:[X,Y],r,pose,layer}=drawings[i],zoom=(.46+(y-366)*.00045)/.451
   return {x0:x+facing*X*zoom,y0:y+Y*zoom,rot:r,pose,layer,mirror:facing}
 }
 window.windSheet03=(i,id,zoom=.481)=>drawWind(i,{id:1,id05:id},zoom)
 drawWind.contacts=Array.from({length:8},(_,i)=>contact16(drawings[i],i))
 return drawWind
})()


