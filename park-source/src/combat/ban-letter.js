// 封号笼。时钟只吃真实的战斗步长。连打、停顿、慢世界均不能提前撕信或开门。
function createBan09({x,y,cx,cy,startLift30=0,side=1,held=false,fast=false,allowFast=false,infect=false}){
 const land=680,minimum=6,exit=banFinish09.exit
 let tear=3670,unlock=tear+475
 const s={x,y,cx,cy,side,sendBack21:!infect,get cashMs(){return s.flipped?-1:ms-tear-rip27.cash},hp:banFloor30,done:false,flipped:false,fast}
 const ax=x,ay=y,bx=cx,by=cy,mir=v=>side>0?v:1080-v
 s.skid30=clamp((mir(ax)-242)/112,-1,1)
 const swap30=side>0&&ax>bx,lead30=swap30?164:0
 let entry30=0
 s.lift30=startLift30
 s.swap30=swap30
 s.rise30=0
 let ms=0,hits=0,start=-1000,period=180,impact=0,contact=-1000,fly=-1,change=-1000,style=0
 let swinging=false,pending=held,armed=false,down=held
 const clamp01=z=>Math.min(1,Math.max(0,z)),ease=z=>{z=clamp01(z);return z*z*(3-2*z)}
 const phase=()=>s.done?'resume':fly>=0?'exit':ms<land?'drop':ms<tear?'sealed':ms<unlock||s.sendBack21?(s.flipped?'intact':'torn'):'loose'
 const canFast=()=>!s.done&&fly<0&&allowFast&&!s.fast&&!armed&&!s.flipped
 const canPollute=()=>!s.done&&fly<0&&infect&&!s.fast&&!s.flipped&&!armed&&ms<tear
 s.read=()=>({ms,land,tear,unlock,hits,hp:s.hp,slap28:s.sendBack21&&ms>=tear+rip27.hit,return21:s.sendBack21?s.cashMs:-1,flipped:s.flipped,canFast:canFast(),canPollute:canPollute(),opened:fly>=0,doorMs:fly<0?-1:ms-fly,uppercut:fly>=0&&ms-fly>=banFinish09.meet,fast:s.fast,armed,phase:phase(),done:s.done})
 s.down=k=>{
  if(s.done||fly>=0)return
  if(k==='j'){down=pending=true}
  if(k===' '&&canFast()){s.fast=true;tone12(260,1110,.1)}
  if(k==='pollute'&&canPollute()){
   // 自动左摆拳独立于门锁计数。落笼时按下也会等双方站定再发射。
   change=Math.min(tear,Math.max(land+56,ms+56));armed=true;tone12(490,1220,.11)
   return true
  }
 }
 s.up=k=>{if(k==='j')down=false}
 s.blur=()=>{down=pending=false}
 function strike(at){
  contact=at;hits++

  if(infect&&at>=unlock&&hits>=minimum){
   fly=at;down=pending=false
   sound(2);tone12(202,39,.29);tone12(1560,220,.16)
  }else{
   sound(hits%3===0?1:3);tone12(325+hits%4*84,105,.07);tone12(1080-hits%5*60,680,.046)
  }
 }
 function step(dt){
  const was=ms
  entry30+=dt
  ms=Math.max(0,entry30-lead30)
  if(swap30&&entry30-dt<64&&entry30>=64)playSfx23('air',bx/1080,.48,1.06)
  const u30=clamp01((entry30-64)/(lead30+488))
  s.rise30=u30
  s.lift30=startLift30*(1-ease(entry30/240))+(swap30?4*194*u30*(1-u30):0)
  if(swap30&&was<552&&ms>=552)playSfx23('skid',.76,.34,.84)
  if(was<165&&ms>=165)playSfx23('skid',side>0?.32:.68,.5,1.02)
  if(was<land&&ms>=land){sound(2);tone12(196,40,.27);tone12(1500,330,.11)}
  // 输入只排下一记拳。算实际接触时刻，卡在同一帧也由先发生者结算。
  if(swinging&&was<impact&&impact<=ms)strike(impact)
  if(armed&&ms>=change){
    s.flipped=true;armed=false;tone12(1100,210,.16)
    tear=Math.min(tear,Math.max(2640,change+790));unlock=tear+300
  }
  if(!s.flipped){
    for(const t of [923,1840,2460,3200])if(was<t&&ms>=t)playSfx23('coupon',side>0?.73:.27,t===923?.53:.31,t===923?.93:t===3200?.79:1.1)
  }
  if(was<tear&&ms>=tear){
   armed=false
   if(!s.flipped){s.hp=duel.q.max;playSfx23('cut',side>0?.73:.27,.98,.78);playSfx23('coupon',side>0?.73:.27,.94,.73)}
  }
  if(s.flipped){
   const release=slip09.release(tear,change),bonk=release+slip09.hit
   if(was<change+250&&ms>=change+250)tone12(1270,321,.075)
   if(was<change+478&&ms>=change+478)tone12(162,54,.07)
   if(was<release&&ms>=release)tone12(410,860,.06)
   if(was<bonk&&ms>=bonk){tone12(300,58,.14);tone12(920,370,.052)}
   if(was<bonk+112&&ms>=bonk+112)tone12(380,712,.08)
  }else{
   for(const delay of [0,115,257,408].map(n=>n+rip27.cash))if(was<tear+delay&&ms>=tear+delay)sound(-1)
   if(was<tear+686+rip27.cash&&ms>=tear+686+rip27.cash)tone12(1670,1310,.085)
  }
  if(!s.sendBack21&&was<unlock&&ms>=unlock)tone12(1200,511,.085)
  if(ms>=start+period)swinging=false
  if((infect||ms<tear+360)&&fly<0&&ms>=land&&!swinging&&(pending||down)){
   pending=false;swinging=true;start=ms;period=s.fast?100:180;impact=start+period*.35
   style=ms+period*.35>=unlock&&hits>=minimum-1?1:[0,1,2,0,1,2][hits%6]
  }
  if(fly>=0){
   const cross=t=>was<fly+t&&ms>=fly+t
   if(cross(banFinish09.wind))sound(-1)
   if(cross(banFinish09.meet)){sound(2);tone12(110,43,.2);tone12(1340,483,.113)}
   if(cross(banFinish09.lift)){tone12(295,1570,.195);sound(-1)}
  }
  const enter=ease((ms-105)/469),walk=fly<0?0:ease((ms-fly-banFinish09.run)/(exit-banFinish09.run-10))
  s.x=ax+(mir(242+walk*196)-ax)*enter;s.y=ay+(350-ay)*enter
  s.cx=bx+(mir(815)-bx)*enter;s.cy=by+(350-by)*enter
  if(!infect){
   const a=was-tear,b=ms-tear,t=rip27.hit
   if(a<t-230&&b>=t-230)sound(-1)
   if(a<t&&b>=t){sound(2);tone12(173,42,.25);tone12(1060,182,.12)}
   if(a<t+72&&b>=t+72)whoosh15(3,.19)
   if(b>=t+94)s.done=true
  }
  if(fly>=0&&ms-fly>=exit)s.done=true
 }
 s.step=dt=>{while(dt>0&&!s.done){const d=Math.min(dt,1000/60);step(d);dt-=d}}
 s.svg=()=>paintBan09({s,ms,land,tear,unlock,hits,armed,contact,fly,change,style,swinging,progress:(ms-start)/period,phase:phase(),clamp01,ease,mir})
 return s
}

const banPaper09={x:806,y:88}
// 两条腕从裙后卷起，向外绷紧再回弹。吸盘跟随弯曲处的法线，不与信封分离。
function paperArm09(a,p,q,reach,tension,coil){
 const [rootX,rootY]=p,[tipX,tipY]=q
 const bend=28*tension+coil
 const h=rootY-tipY
 const x=rootX+a*21,y=rootY-20
 const end=[tipX,tipY]
 const mid=[rootX+a*(30+(86+7*a)*reach+bend),y-h*(.365+.054*a)]
 const bow=[a*(2+(36+8*a)*reach-16*tension),h*.216]
 const knots=[
   [x,y],
   [rootX+a*(35+55*reach),y+21*reach],
   [mid[0]+bow[0],mid[1]+bow[1]],
   mid,
   [mid[0]-bow[0],mid[1]-bow[1]],
   [tipX+a*(14+(69-6*a)*reach+7*tension),tipY-6*reach],
   end
 ]
 const ink='#0e0a22',orange='#ff8939',rust='#c75526'
 const d=(cmd,color,w=0,edge=ink)=>'<path d="'+cmd+'" fill="'+color+'" stroke="'+(w?edge:'none')+'" stroke-width="'+w+'"/>'
 const n=v=>Math.round(v*10)/10
 const out=[],inside=[],rim=[]
 let discs='',distance=0,last=null
 for(let i=0;i<=32;i++){
  const j=i<16?0:3,t=(i-(j?16:0))/16,u=1-t
  const [A,B,C,D]=knots.slice(j,j+4)
  const pt=k=>u**3*A[k]+3*u*u*t*B[k]+3*u*t*t*C[k]+t**3*D[k]
  const dv=k=>u*u*(B[k]-A[k])+2*u*t*(C[k]-B[k])+t*t*(D[k]-C[k])
  const X=pt(0),Y=pt(1),vx=dv(0),vy=dv(1),len=Math.hypot(vx,vy)||1
  const f=i/32,r=(16-7*f**1.4+2.1*Math.sin(f*Math.PI)-8*f**10)*(.38+.62*reach)
  const band=s=>[n(X-a*vy/len*r*s),n(Y+a*vx/len*r*s)]
  out.push(band(1));inside.push(band(-1));rim.push(band(-.08))
  if(last)distance+=Math.hypot(X-last[0],Y-last[1])
  if(reach>.32&&distance>r*1.22&&f>.14&&f<.995){
    const [xx,yy]=band(.42)
    discs+='<g transform="translate('+xx+' '+yy+') rotate('+n(Math.atan2(vy,vx)*180/Math.PI)+')"><ellipse rx="'+n(r*.56)+'" ry="'+n(r*.4)+'" fill="#ffe5c1" stroke="'+rust+'" stroke-width="1.55"/><ellipse rx="'+n(r*.24)+'" ry="'+n(r*.155)+'" fill="'+rust+'"/></g>'
    distance=0
  }
  last=[X,Y]
 }
 const outer='M'+out.join('L')+'L'
 const body=outer+inside.reverse().join('L')+'Z'
 return '<g data-paper-arm="'+a+'">'+d(body,orange)+d(outer+rim.reverse().join('L')+'Z','#ffb063')+discs+d(body,'none',3.55)+'</g>'
}

// 画面以鲸鲸在左为基准，反向交手时先用腕足越过鲸鲸。
function paperTools30(s){
 const line='#19152f',metal='#4e4868',shadow='#302941',gold='#ffc166',ice='#59e8de',coral='#b33940',paper='#fff4dc'
 const flip=s.side<0,at=(x,y,v,t='')=>`<g transform="translate(${x} ${y}) ${t}">${v}</g>`
 const path=(d,fill='none',w=3.5,c=line)=>`<path d="${d}" fill="${fill}" stroke="${w?c:'none'}" stroke-width="${w}"/>`
 const rect=(x,y,w,h,r,fill,c=line,b=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${b}"/>`
 return {line,metal,shadow,gold,ice,coral,paper,flip,at,path,rect}
}
function paperInk30(s,ms,cx,release,clamp01,ease,unlock=0,beat=banFinish09){
 const {line,gold,paper,at,path,rect}=paperTools30(s)
 const intact=s.flipped,after=ms-release,bonk=after-slip09.hit
 // 中针后第三次用力把整封信往上提，脱手时腕梢向两侧弹开。
 const heave=intact?ease((after+123)/123):0
 const lift=ease((ms-866)/550),over=ms<1510?Math.sin(Math.PI*ease((ms-1288)/222)):0
 const cel=Math.floor(ms*24/1000)
 const pull=(a,b,c,d)=>ease((ms-a)/(b-a))*(1-ease((ms-c)/(d-c)))
 const effort=intact?0:.57*pull(1760,1930,2070,2200)+.76*pull(2350,2550,2730,2870)+pull(3020,3330,release,release+116)
 const recoil=after<0?0:ease(after/124)*(1-ease((after-130)/230))
 const twitch=after<0?[0,-1,.6,-.5,1,-.25,.9,-.85][cel%8]*effort:0
 const lean=after>=0?0:(1-heave)*(10*(1-lift)+2.8*Math.sin(cel*.23)+4.3*twitch+effort*(ms<1700?-3:ms<2130?3:0))
 const envX=cx+banPaper09.x-815+3*twitch
 const envY=s.cy-39-21*heave-(311-banPaper09.y)*lift-11*over+(after<0?(1-heave)*(effort*5+3.6*twitch+1.6*Math.sin(cel*.42)):0)
 const size=.31+.69*lift,stretch=1+.08*effort+.015*twitch+.045*heave*effort
 const drift=ease((after-155)/445),torn=clamp01(after/562),rip=ease(after/163)
 let wrist='',note='',looseNote='',squash=1
 if(ms>866&&(drift<1||intact&&bonk<516)){
  // 账号锁。锁芯用头像负形，朱色斜封条与信纸一起裂开。
  const sign=`<g data-account-lock="sealed" stroke-linecap="round" stroke-linejoin="round">
<path d="M-13 -3V-15C-13 -31 13 -31 13 -15V-3" fill="none" stroke="#1c1831" stroke-width="11"/>
<path d="M-13 -3V-15C-13 -31 13 -31 13 -15V-3" fill="none" stroke="#ffbd58" stroke-width="5"/>
<path d="M-23 -6L-18 -11H17L23 -5V13L18 22H-16L-23 15Z" fill="#302649" stroke="#19142d" stroke-width="3.5"/>
<circle cx="0" cy="0" r="7" fill="#fff6df"/>
<path d="M-13 16Q-12 8 0 8Q12 8 13 16Z" fill="#fff6df"/>
<path d="M-25 -13L26 17L22 24L-29 -6Z" fill="#ed4134" stroke="#fff0cd" stroke-width="1.8"/>
</g>`
  const seams=path('M-72 -38L0 1L72 -38V-28L0 14Z','#f5ce99',0)
   +path('M-72 38L-21 0M72 38L21 0M-72 -38L0 7L72 -38','none',2.8)
  const flat=rect(-75,-44,150,88,6,paper,line,4.5)+seams
  const folds=effort<.08?'':[-1,1].map(a=>at(a*73,0,
     path('M0 -9L-20 -16L-7 -7L-33 0L0 -3M0 8L-30 16L-10 6Z','#db965f',0)
     +path('M-2 -5L-26 -1M-1 5L-23 12','#443145',1.4),'scale('+(a*effort)+' 1)')).join('')
  const notch=!intact&&ms>release-245&&after<0?path('M-3 -46L2 -38L-2 -35L2 '+(-35+Math.floor((ms-release+245)/42)*1.45),'none',2.5):''
  // 折痕随纸张变形，唯一的一枚封号印不变形。
  const letter=at(0,0,flat+folds+notch,'scale('+stretch+' '+(1-.075*effort)+')')+at(0,1,sign)
  const tilt=lean*Math.PI/180
  if(after<0)note=at(envX,envY,letter,'rotate('+lean+') scale('+size+')')
  else if(!intact&&torn<1)note='<defs><g id="banNote09">'+letter+'</g></defs>'
  if(drift<1)for(const a of [-1,1]){
   const liftArm=lift*(1-drift)
   const free=intact?ease((after-52)/186):ease((after-135)/174)
   const arc=a*(intact?64*ease(after/90):51*rip+46*torn)
   const angle=a*(intact?39*ease(after/126):24*rip+56*torn)
   const px=envX+arc,py=envY+(intact?34*rip:152*torn*torn-a*15*rip-11*rip)
   const theta=after<0?tilt:angle*Math.PI/180
   const edge=a*size*(52*stretch)
   const outer=(after<0?envX:px)+Math.cos(theta)*edge
   const top=(after<0?envY:py)+Math.sin(theta)*edge
   const tx=outer*(1-free)+(cx+a*(26+86*liftArm))*free
   const ty=top*(1-free)+(s.cy-25-190*liftArm)*free
   const coil=liftArm*(4*Math.sin(cel*.3+a)+26*recoil+5*a*twitch)
   wrist+=paperArm09(a,[cx,s.cy],[tx,ty],liftArm,effort,coil)
   if(!intact&&after>=0&&torn<1){
    const clip=a<0?'plBan09':'prBan09'
    const cut='M2 -50L3 -41L-3 -34L5 -26L-5 -17L4 -6L-4 6L6 15L-3 28L2 34L-4 48'
    const part='<defs><clipPath id="'+clip+'"><path d="'+cut+'H'+(a*99)+'V-50Z"/></clipPath></defs>'+
     '<g clip-path="url(#'+clip+')"><use href="#banNote09"/>'+path(cut,'none',4.5)+'</g>'
    note+=at(px,py,part,'rotate('+angle+') scale('+(1-.93*ease((torn-.52)/.48))+')')
   }
   // 连续收尖的腕身贴在信面上，接触处沿用同一排吸盘。
   if(effort>.5&&after<0){
    const r=effort*(1+.17*twitch)
    note+=at(tx+a*42,ty-2,path('M2 -14Q-8 -27 -21 -28M12 -13Q4 -37 -24 -39','none',3.1,'#161427')+
      path('M16 -22Q9 -35 2 -37','none',2.2,'#fff6d7'),'scale('+(a*r)+' '+r+')')
   }
  }
  if(intact&&after>=0){
   // 信口始终封着。先在头顶停两拍，再连同头发压低，反弹后翻到身侧。
   const u=clamp01(after/slip09.hit)
   const settle=bonk<0?0:Math.floor(bonk/32)
   const dent=bonk<0?0:([12,19,15,6,-3,-1][settle]||0)
   squash=1-dent/192
   // 最晚一拳也能在切回战斗前完成侧翻，不挤压前面的接触帧。
   const skip=clamp01((bonk-115)/Math.min(400,unlock+beat.exit-release-slip09.hit-135))
   const liftOff=4*skip*(1-skip)
   const px=envX+8*u+149*skip
   const py=envY+53*u*u*u-6*4*u*(1-u)+1.54*dent+226*skip*skip-74*liftOff
   const rot=bonk<0?-6*Math.sin(Math.PI*u):([2,-3,-3][settle]||0)+96*skip
   const width=1+.12*(1-ease(after/63))+.06*dent/19
   const height=1-.23*dent/19
   const sc=1-ease((skip-.63)/.37)
   const state=bonk<0?'slip':skip===0?'bonk':'bounce'
   const bow=bonk>=0&&skip===0?dent/19:0
   const flap=bow>0?path('M-69 -44H69Q75 -44 75 -38V'+(38+12*bow)+'Q75 '+(44+12*bow)+' 69 '+(44+12*bow)+'Q0 '+(44-14*bow)+' -69 '+(44+12*bow)+'Q-75 '+(44+12*bow)+' -75 '+(38+12*bow)+'V-38Q-75 -44 -69 -44Z',paper,4.5)+seams:flat
   if(skip<1)looseNote='<g data-ban-paper="'+state+'">'+at(px,py,
      flap+at(0,1,sign),'rotate('+rot+') scale('+(width*sc)+' '+(height*sc)+')')+'</g>'
   if(bonk<0&&u>.45)for(const side of [-1,1]){
    const k=(u-.45)*1.8
    looseNote+=at(px+side*56,py-49,path('M-3 0L-1 -34L2 -2ZM12 -8L15 -26L16 -8Z',line,0),'scale('+side+' '+k+')')
   }
   if(bonk>=0&&bonk<125){
    const k=[.85,1,.84,.5][settle]
    for(const side of [-1,1]){
     const marks=path('M0 0L32 -25L25 -10L56 -19L32 -1L50 8L21 6L26 15Z',gold,3)
       +path('M6 0L18 -7L16 -2L36 -6L23 1L30 4L17 3L19 7Z','#fff9e6',0)
     looseNote+=at(cx+side*(23+bonk*.23),s.cy-180+dent,marks,'scale('+(side*k)+' '+k+') rotate('+(side*6-7)+')')
    }
   }
  }
  if(!intact||after<0)note='<g data-ban-paper="'+(after>=0?'torn':lift<1?'rise':effort>.4?'pull':'hold')+'">'+note+'</g>'
 }
 return {envX,envY,note,wrist,looseNote,squash}
}
function paperView30(ms){
 const clamp01=t=>Math.max(0,Math.min(t,1)),ease=t=>{t=clamp01(t);return t*t*(3-2*t)}
 const s={cy:0,side:1}
 const t=Math.min(1750,ms)
 const {note,wrist}=paperInk30(s,t,0,3600,clamp01,ease)
 return '<g data-exhibit30="" transform="scale(1.25)" stroke-linejoin="round" stroke-linecap="round">'+note+wrist+'</g>'
}
function showLetter30(f,at){
 // 先低头。卷起、举高、停住，收信时倒回举起的前段。不会用到撕裂或掉落的格子。
 const pose=f<0||f>=58?parkFight.ink36('idle',Math.floor(at/3)%8):
    f<8?C6.shade(f):parkFight.ink36('idle',Math.floor(at/3)%8)
 const t=f<6?0:f<20?866+(f-6)*550/13:f<48?1416+(f-20)*11:1510-(f-48)*64.4
 return (t>866?paperView30(t):'')+pose
}
