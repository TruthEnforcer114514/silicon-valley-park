// 60 frames per breath. Start, head, hands, forelock angle, tail angle.
const breathing=[
 [0, 1.8, 2.6,-2,-5],
 [10,1,1.6,-2,-5],
 [14,0,0,-1,-3],
 [18,-1,-1.7,1,0],
 [22,-1.9,-2.7,2,3],
 [26,-1.9,-2.7,3,5],
 [34,-1,-1.6,2,5],
 [40,0,0,1,3],
 [46,1,1.6,0,0],
 [52,1.8,2.6,-1,-3]
];
function idlePose(ms,id,t=(ms-idleStart)%3000,dir=facing){
 const frame=Math.floor(t*24/1000+1e-8);
 const [start,cel]=sheets[id].findLast(([f])=>frame>=f)||[0,'rest'];
 const held=cel!=='rest';
 ms=Math.floor((held?ms-t+start*1000/24:ms)*12/1000+1e-8)*1000/12;
 const tick=(Math.round(ms*24/1000)%120+120)%120,P=pathInk;
 const [,rise,breath,lock,theta]=breathing.findLast(([f])=>tick%60>=f);
 const food=+(held&&id===1),bite=+(cel==='bite'),bit=cel!=='card';
 const chew=+(cel==='chew'),puff=+(cel==='puff'||chew);
 const tilt=+(cel==='up'),gaze=+(cel==='look'||tilt),drop=+(cel==='down');
 const yawn=+(cel==='yawn'),tear=+(cel==='tear'),cover=yawn+tear;
 const headY=rise+4*bite+chew*2-2*gaze-4*tilt+3*drop-5*yawn+3*tear;
 const shut=tick>=100&&tick<104&&!held;
 let eyes=shut?P('M189 125Q201 132 213 125M230 125Q237 131 244 125','none',2.6):cut(46,49);
 if(cel==='sleepy')eyes=tr(0,2,cut(46,48))+tr(0,4,cut(49));
 if(gaze>.12){
  const eye=(x,r)=>{
   const cx=x-dir*4*gaze,cy=124-5.6*gaze;
   return `<ellipse cx="${x}" cy="123" rx="${r}" ry="9" fill="white"/>`+dot39(cx,cy,6.7,'#0c091e')+dot39(cx,cy,5.5,'#21368e')+dot39(cx,cy+2,3.3,'#409bfd')+dot39(cx+2,cy-2,1.65,'white')+P('M'+(x-r)+' 121q'+r+' -14 '+(2*r)+' -3','none',2.7)
  };
  eyes=eye(204,12)+eye(235,9)
 }
 if(yawn>.19)eyes=P('M191 117L211 120L195 131M245 116L231 121L243 127','none',3.7);
 let mouth=cut(51);
 if(bite)mouth=P('M214 139Q216 130 226 134Q232 138 226 144H215Z','#873042',2);
 if(puff>.18)mouth=tr(0,chew,P('M217 135q5 4 0 8M218 139q5 2 8 -3M226 136l1 6','none',1.7));
 if(yawn>.06)mouth=g('translate(220 136) scale('+yawn+')',
 P('M-16 2C-16 -16 13 -21 15 -3Q18 15 0 15Q-14 15 -16 2Z','#772735',2.3)+
 P('M-15 3Q-8 -4 -2 1Q6 -3 11 8Q8 15 -2 14Q-12 14 -15 3Z','#f57a7d',1.4)+P('M4 -13L7 -7L10 -10Z',cream,1));
 if(dragonFaceOn05())[eyes,mouth]=dragonFace05()
 const jaw=6*yawn+3*puff+2*chew;
 const face=jaw?P(`M183 103L213 81L241 98Q${254+jaw} 121 ${245+jaw} 136Q237 ${151+jaw*1.75} 207 ${149+jaw}Q179 147 181 122Z`,skin,3):cut(44,45);
 const water=tear?g('translate(190 130) scale('+(tear*1.2)+')',P('M0 0Q7 -2 9 2Q2 12 -2 6Z','#79dbff',1)+dot39(2,3,1.8,'white')):'';
 const head=tr(-4*tilt-4*yawn,headY,rot(4*bite-15*tilt+4*drop-13*yawn+4*tear,204,146,
 rot(lock+4*tilt-3*drop+4*yawn,202,51,cut(31,32))+cut(33,43)+face+eyes+(dragonFaceOn05()?"":cut(50))+mouth+cut(52,61)+water));

 const tailArt=cut(0,2).replace(/([MLQC])([0-9 .-]+)/g,(_,cmd,numbers)=>{
 const pts=numbers.trim().split(/ +/).map(Number),out=[];
 for(let j=0;j<pts.length;j+=2){const a=pts[j],b=pts[j+1],f=clamp((151-a)/48,0,1),ang=theta*f*Math.PI/180;
 out.push((148+(a-148)*Math.cos(ang)-(b-207)*Math.sin(ang)).toFixed(2),(207+(a-148)*Math.sin(ang)+(b-207)*Math.cos(ang)).toFixed(2))}
 return cmd+out.join(' ')});
 const dress=tr(0,rise*.44,cut(17,20))+cut(21,30);

 const near=tr(-food+4*drop,breath+14*drop-2*yawn,rot(9*drop,161,164,cut(62,70)));
 let far=tr(-2*drop,breath*.75+14*drop,cut(71,74));
 if(cover){
  const X=-5*cover-3*tear,Y=-24*cover-2*tear-2*yawn;
  far=P(`M230 153Q251 148 256 174Q258 193 238 191L${227+X} ${179+Y}L${240+X} ${162+Y}Z`)+
  tr(X,Y,rot(49*cover,227,176,cut(71,74)))
 }
 if(food){
  const X=226+34*food-35*bite,Y=174-29*food+1*bite+breath+chew;
  const sleeve=P('M227 154Q255 141 263 174Q266 198 239 196L222 183Z')+tr(5-15*bite,10-6*bite,cut(71));
  far=sleeve+g(`translate(${X} ${Y}) rotate(${18*food+7*bite}) scale(${food})`,chip39(bit));
  if(bite){
   const u=.38;
   for(let i=0;i<3;i++)far+=tr(239+(28+11*i)*u,149-(85-26*i)*u+79*u*u,rot(270*u,0,0,g('scale('+(1-u*u)+')',P('M0 -3L4 1L0 4L-3 1Z','#ffcf63',1.5))))
  }
 }
 return bodySpace(tailArt+tr(0,rise,cut(3,5))+dress+head+near+far)
}
const slideCels=__json("art/hero/slide.json");
let slip=null,requestStep=null,turnAt=-Infinity,guard=1;
function evading(){return !!slip&&slip.t<110}
let reserve23=null
 const early23=96
 function cooldown23(k){
   if(stiff>0)return k==='j'?0:Math.max(stiff,k==='k'?stepUntil19-clock:0)
   if(k==='k'){
     const noCut=act69?.kind==='家传'||act69?.kind==='抛箱'
     return Math.max(0,stepUntil19-clock,noCut?act69.d-act69.t:0,slip?210-slip.t:0)
   }
   if(held69||duel?.defy||flight69)return 0
   if(slip)return k==='j'?0:Math.max(0,210-slip.t)
   if(!act69)return 0
   if(k==='l'&&['挑升','下拍'].includes(act69.kind))return 0
   if(k==='u'&&act69.kind==='家传'&&duel?.i===5&&duel.knocked)return 0
   const tail=['挑升','下拍','回旋','冲旋'].includes(act69.kind)?durations69.回身:0
   return Math.max(0,act69.d-act69.t+tail)
 }
 function storeKey23(k){
   reserve23=null
   if(!['j','u','l','k'].includes(k)||keys.has(k)||duel?.cage||session.phase!=='fight')return false
   const left=cooldown23(k)
   if(!(left>0&&left<=early23))return false
   const u=+keys.has('d')-keys.has('a'),v=+keys.has('s')-keys.has('w')
   const dir=u&&performance.now()-turnAt<=120?guard:facing
   reserve23={k,u:!u&&!v?-dir:u,v,dir,held:true,ms:early23+25}
   return true
 }
 function readKey23(dt){
   const o=reserve23
   if(!o)return
   if(session.phase!=='fight'||duel?.cage||duel?.hope09){reserve23=null;return}
   if(cooldown23(o.k)>0){
     o.ms-=dt
     if(o.ms<=0)reserve23=null
     return
   }
   reserve23=null
   if(o.k==='k'){
     if(held69)release12()
     act69=pending69=null;cel69=''
     requestStep={u:o.u,v:o.v,dir:o.dir}
     if(!beat||beat.tried)beginStep()
     if(o.held)keys.add('k')
   }else{
     press(o.k)
     if(!o.held)release(o.k)
   }
 }
function askStep(now){
 if(slip||requestStep||clock<stepUntil19)return
 let u=+keys.has('d')-keys.has('a'),v=+keys.has('s')-keys.has('w');
 const dir=u&&now-turnAt<=120?guard:facing;
 if(!u&&!v)u=-dir;
 requestStep={u,v,dir};
 if(!beat||beat.tried)beginStep()
}
function beginStep(){stepUntil19=clock+300;playSfx23('skid',x/1080)
 const {u,v,dir}=requestStep;
 requestStep=null;clearSprint();restartIdle();
 facing=dir;beat=null;running=false;ox=oy=phase=stride=0;
 dx=u;dy=v;turnAt=-Infinity;
 slip={t:0,u,v,cel:u*dir<0?1:0};
}
function walkBounded(X,Y){
 const mul=speed12();X*=mul;Y*=mul;let nx=clamp(x+X,32,1048),ny=clamp(y+Y,264,424);
 if(!slip&&!spin73(act69?.kind)&&act69?.kind!=="肘击"&&act69?.kind!=="风车")nx=block12(nx,ny)
 if(held69){const pad=held69===1?188:161;nx=clamp(nx,facing<0?Math.min(x,pad):32,facing>0?Math.max(x,1080-pad):1048)}x=nx;y=ny
}
function advanceStep(dt){
 const s=slip;
 const end=(keys.has('j')||queued||latched)?150:210;
 const t=Math.max(s.t,Math.min(end,s.t+dt));
 // Front-load momentum and settle on the same spot with or without a punch.
 const travel=t=>1-Math.max(0,1-t/150)**2;
 const d=140*(travel(t)-travel(s.t))/Math.hypot(s.u,s.v);
 const n=Math.ceil(d/3);
 for(let i=0;i<n;i++)walkBounded(s.u*d/n,s.v*d*.5/n);
 s.t=t;time+=dt;
 if(t>=end){
 slip=null;dx=dy=0;
 if(end===150)startPunch();else chain=0
 }
 paint()
}
