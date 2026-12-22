// 只用场地左右边界。发射后请求随世界计时，脱离信号员的状态。
const maxLive27=10,followUp27=5
 const helpers27={
  20:[20,17,19,18,20],
  31:[26,28,27,26,28],
  37:[38,37,38,37,38]
 }
 let reserve27=[],next27=0
 function pack27(q){
   const art=helpers27[q.id05]||helpers27[20]
   return Array.from({length:followUp27},(_,n)=>{
     const role=({17:'leg',19:'dive',27:'leg',28:'dive'})[art[n]]||'punch'
     return {art:art[n],n,role,hp:role==='leg'?74:role==='dive'?84:78}
   })
 }
 function enlist27(q,spec){
   q.backup27=spec;q.art02=spec.art;q.role=spec.role;q.hp=spec.hp
   q.max=spec.role==='leg'?74:spec.role==='dive'?84:78
   q.outfit=cast05.get(q.art02)?.outfit||'sailor'
   q.box=false;q.called=true
 }
 function stepRoster27(dt){
   if(!reserve27.length)return
   next27=Math.max(0,next27-dt)
   if(next27>0||team.reduce((n,o)=>n+Number(!o.landed19),0)>=maxLive27)return
   const spec=reserve27.shift(),i=spec.n
   const edge=spec.edge,tx=edge===1?1166:-86
   const q=spawn12(spec.role,tx,[306,387,352,280,410][i],285)
   enlist27(q,spec);state12(q,'enter');q.look=-edge;q.edge=edge
   q.runFrom27=tx;q.runMs27=[856,675,935,785,600][i]
   next27=spec.duo30===1?142:spec.duo30===2?428:[425,490,415,495,420][i]
 }
 function queue27(roster,side,delay){
   reserve27=roster.map(s=>({...s,edge:s.duo30?s.edge:s.n%2===0?side:-side}))
   next27=delay
 }
let flare12=null
function ticketPair30(){
  // 看到鲸鲸同一拍就拔销。画面里举手、发光、升空仍按原四张绘稿顺序过。
  // 已脱手的双信号不再依赖信号员受击状态。仅这次拔销用实时时钟，增援仍受减速影响。
  const pair=[38,37].map(id=>team.find(q=>q.id05===id))
  if(pair.some(q=>!q))return
  const side=x<540?1:-1
  const rockets=pair.map((q,i)=>{
    q.called=q.ticket30=true
    q.idle27=q.place26=null
    warn12(q,'call')
    const [hx,hy]=lightTip03(q,3)
    const start=q.x-q.look*hx*scale15
    const outward=i?52:-52
    return {start,top:q.z+(hy-30)*scale15,drift:clamp(start+outward,54,1026)-start}
  })
  const a=pack27(pair[1]),b=pack27(pair[1])
  reserve27=a.flatMap((spec,i)=>[
    {...spec,edge:side,duo30:1},
    {...b[(i+2)%followUp27],edge:-side,duo30:2}
  ])
  next27=Infinity
  session.calls+=2
  flare12={pull30:0,duet30:rockets,pending:true,t:0}
}
function liftSignals30(f,real){
  f.pull30=Math.min(232,f.pull30+real)
  const v=f.pull30/232
  for(const q of team){
    if(!q.ticket30||q.state!=='wind'||q.kind!=='call')continue
    if(v<1)q.t=v*action05(q,'call').wind
    else state12(q,'live')
  }
  if(v===1){
    next27=1240
    tone12(135,58,.16);tone12(390,1950,.39);tone12(328,1560,.32)
  }
}
function launchFlare12(q){
 const side=x<540?1:-1
 const [hx,hy]=lightTip03(q,3)||poses12.flareUp[5],start=q.x-q.look*hx*scale15
 flare12={art02:({20:20,31:26,37:38})[q.id05],start,top:q.z+(hy-30)*scale15,side,z:clamp(y+(y>350?-30:30),279,407),t:0,pending:true,drift:start>770?-65:start<310?65:side*55}
 queue27(pack27(q),side,1240)
 session.calls++
 tone12(135,58,.16);tone12(390,1950,.39)
}
function stepFlare12(dt,real){
 const f=flare12
 if(!f)return
 if(f.duet30&&f.pull30<232){liftSignals30(f,real);return}
 f.t+=dt
 if(f.t>=310&&f.t-dt<310){tone12(620,295,.24);tone12(448,214,.22)}
 if(f.t>=720&&f.t-dt<720)tone12(460,230,.21)
 if(f.t>=1240&&f.pending){
   f.pending=false
   notify12('增援抵达',850)
 }
 if(f.t>2010)flare12=null
}
function runIn12(q,dt){
 q.t+=dt
 q.x=(q.runFrom27??(540+q.edge*621))-q.edge*Math.min(q.t,q.runMs27??840)*.399
 if(q.t>=(q.runMs27??840)||(q.t>=380&&q.edge*(q.x-x)<=113)){
   state12(q,'ready');q.look=side12(q)
 }
}
const flareDefs12=''
function glow12(X,Y,R,t){
 let sh=''
 const a=Math.floor(t/73)
 for(let j=0;j<7;j++){
   let r=(a*31+j*119)%35
   sh+=g('rotate('+(j*45+r*.5-135)+')',solid12('M-1 -'+(14+r*.36)+'l1 -'+(4+r*.36)+'l1 7Z',j%2?'#ffdda0':'#ff5451'))
 }
 return tr(X,Y,g('scale('+R+')',oval12(0,0,33,33,'#fa3b4e')+oval12(0,0,21,21,'#ffb64b')+solid12('M-23 0Q0 0 0 -26Q0 0 21 0Q0 0 0 24Q0 0 -23 0','#fff7c9')+oval12(0,0,4,4,'white')+sh))
}
function flareHand12(q,l){
 if(q.state!=='wind'||q.kind!=='call'||q.t<340)return ''
 const [hx,hy]=lightTip03(q,grid05(q.t,action05(q,q.kind).wind))||poses12[l.pose][5]
 return glow12(l.X-q.look*hx*scale15,l.Y+(hy-30)*scale15,(lightTip03(q,0)?(q.t<1470?.31:.54):(q.t<1470?.69:1.03))+Math.sin(q.t*.031)*.055,q.t)
}
function flareSky12(behind30=false){
 const f=flare12
 if(!f||f.duet30&&!behind30)return flareDefs12
 if(f.duet30){
   if(f.pull30<232)return ''
   return f.duet30.map((r,i)=>'<g data-smoke30="'+i+'">'+skyOne30({...r,t:f.t,rocket30:true})+'</g>').join('')
 }
 return skyOne30(f)
}
function skyOne30(f){
 let s=flareDefs12
 const u=Math.min(1,f.t/336),dx=f.drift,dy=48-f.top
 const point=p=>[f.start+dx*p,f.top+dy*(p*(1.4-.4*p))]
 let [X,Y]=point(u)
 let trail=''
 for(let i=0;i<13;i++){
   let t=f.t-i*26
   if(t<0||t>1550)continue
   let [a,b]=point(i/13)
   trail+=oval12(a+Math.sin(i*7)*t*.012,b-t*.037,3+t*.015,7+t*.011,'rgba(255,69,80,'+(.69*(1-t/1550))+')')
 }
 const fade=clamp(1-(f.t-330)/400,0,1)
 if(f.t<970){
   const a=clamp((970-f.t)/670,0,1)
   for(let i=0;i<10;i++){
     const k=i*.1, b=point(Math.max(0,u-k*.72))
     if(u<k*.72)continue
     const offset=Math.sin(i*22.4)*7
     trail+=oval12(b[0]+offset,b[1]+(1-a)*i*1.9,1.45,3,i%2?'rgba(255,225,183,'+a+')':'rgba(240,36,41,'+a+')')
   }
 }
 s+=trail+g('translate('+X+' '+Y+')','<g opacity="'+fade+'"><path d="M0 0L'+(-dx*u)+' '+(f.top-Y)+'" stroke="#ff3b24" stroke-width="6"/><path d="M0 0L'+(-dx*u)+' '+(f.top-Y)+'" stroke="#ffefd3" stroke-width="2.4"/></g>')
 const alpha=clamp((2010-f.t)/640,0,1)
 s+='<g opacity="'+alpha+'">'+glow12(X,Y,(f.rocket30 ? .81+.33*u : 1.42)+.09*Math.cos(f.t*.034),f.t)+'</g>'
 return s
}
function tone12(f1,f2,sec){
 if(parkMuted||!ac||!gain(3))return
 const t=ac.currentTime,o=ac.createOscillator(),v=ac.createGain()
 o.type='triangle';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+sec)
 v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.15*gain(3),t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+sec)
 o.connect(v);v.connect(mix23().sfx);o.start();o.stop(t+sec+.01)
}
