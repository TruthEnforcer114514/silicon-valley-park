function paintBan09({s,ms,land,tear,unlock,hits,armed,contact,fly,change,style,swinging,progress,phase,clamp01,ease,mir}){




 const {line,metal,shadow,gold,ice,coral,paper,flip,at,path,rect}=paperTools30(s)
 const dot=(x,y,r,c,b=0,st=line)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${st}" stroke-width="${b}"/>`
 const ray=(x,y,k=1,a=0,col=gold)=>at(x,y,path('M-6 -13L-25 -43L-3 -21L7 -33L12 -11L34 -15L15 2L30 23L8 14L-4 34L-8 9L-32 15L-17 -2L-42 -18Z',col,3)+path('M-4 -4L-18 -24L3 -10L7 -17L10 1L19 11L4 8L-5 17L-6 4L-21 4Z','#fffef7',0),'rotate('+a+') scale('+k+')')
 const since=ms-contact,air=fly<0?-1:ms-fly
 const intact=s.flipped,release=intact?slip09.release(tear,change):tear
 const after=ms-release,bonk=after-slip09.hit
 const wob=[0,6,1,-4,0,2,0][Math.floor(since/19)]||0
 const x=mir(s.x),cx=mir(s.cx),gap=ms-land
 const div=hits%2?-1:1,speed=s.fast
 const seal=(open,r=1)=>at(0,0,at(0,open?-9:0,path('M-12 -6V-17A12 12 0 0 1 12 -17V-6','none',11)+path('M-12 -6V-17A12 12 0 0 1 12 -17V-6','none',5.8,open?ice:gold),open?'rotate(-29 -12 -7)':'')+rect(-21,-10,42,33,6,open?'#185770':coral,line,4)+dot(0,3,5.8,line)+path('M-2 6L-4 15H4L2 6Z',line,0),'scale('+r+')')
 const screw=dot(0,0,4.4,gold,2.1)+path('M-1.5 1.5L1.5 -1.5','none',1.2)
 const lockOpen=!s.sendBack21&&ms>=unlock
 const warp=clamp01(hits/12)*14+(gap<0?0:wob)
 const rim=(d,w=14)=>path(d,'none',w+5)+path(d,'none',w,metal)+path(d,'none',1.5,'#958da9')
 const beat=banFinish09
 const punch=air-beat.meet
 const liftMs=air-beat.lift
 const up=clamp01(liftMs/(beat.clear-beat.lift))
 // 落笼压缩、上勾拳撞顶停顿和飞离是三个时段。质心向上偏左，受力的右上角先扬起。
 const dent=punch<0?0:([0,3,-2,1][Math.floor(punch/15)]||0)
 const cageY=gap<0?-520*(1-clamp01((ms-296)/(land-296))**2):([5,-5,-12,-7,1,2,0][Math.floor(gap/30)]||0)-up*(815-150*up)-dent
 const rise=gap<0?1:([.948,1.012,1.017,1,.989,1][Math.floor(gap/30)]||1)
 const frame=v=>at(267+wob*.31-108*up,350+cageY,v,'rotate('+(-47*up)+' 0 -155) scale(1 '+rise+')')
 let back='',bars='',door='',fx='',c=''
 // 四边保留底框，框内透空。背边在脚后，右侧门板脱轴后门槛仍在笼上。
 if(up<1){
  let rear='',posts=''
  for(let i=-124;i<=188;i+=52)rear+=path('M'+i+' -238V-21','none',10,shadow)
  rear+=path('M-129 -237H183','none',14,shadow)
  rear+='<g data-rim="back">'+path('M-157 7L-124 -21H188','none',17,line)+path('M-157 7L-124 -21H188','none',10,shadow)+'</g>'
  back='<g data-bars="back">'+frame(rear)+'</g>'
  // 正面八根立柱的间隔与鲸鲸的眼睛对齐。
  const uprights=[-157,-118,-80,-42,2,39,71,101]
  for(const i of uprights){
   const w=i===-157||i===101?14:i===2?4.6:i===-42||i===39?5.5:7
   const rod=rim('M'+i+' -229V7',w)
   if(i>25&&air>=beat.wind)posts+=rod
   else bars+=rod
  }
  if(posts)back+=frame(posts)
  // 正面保留八根贯通的铁栏和闭合底框。笼顶只画弓梁和吊环，封号印记留给信件。
  bars+='<g data-rim="front">'+rim('M101 7L188 -21',12)
  bars+=rect(-165,-1,275,16,3,metal,line,3.9)+path('M-159 2H104','none',2,'#9087a7')
  for(const i of [-156,101])bars+=at(i,7,screw,'scale(.85)')
  bars+='</g>'
  bars+='<g data-plain-arch="1">'+rim('M-157 -228Q-118 -287 -21 -291Q68 -288 103 -228',10)
  bars+=rim('M-21 -291Q90 -291 182 -245',8)+rim('M-69 -234Q-59 -276 -21 -291Q14 -281 30 -235',6)
  bars+=dot(-21,-306,14,'none',9)+dot(-21,-306,14,'none',4,'#948da9')
  bars+=path('M-165 -239H101L196 -260V-235L101 -213H-165Z',metal,4.4)
  bars+=path('M102 -237L193 -257V-237L102 -216Z',shadow,0)
  bars+=path('M-158 -235H97L189 -255','none',2.2,'#9c94b0')
  for(const i of [-156,101])bars+=at(i,-225,screw)
  bars+='</g>'
  bars='<g data-bars="front">'+frame(bars)+'</g>'
 }
 // 门在每一拳下屈曲，保持外框不变，脱轴后独立旋转，连锁一起飞走。
 const j=air<0?0:clamp01(air/beat.door)
 if(j<1){
  let plate=path('M-45 -106L43 -124L46 103L-44 124Z','none',17)+path('M-45 -106L43 -124L46 103L-44 124Z','none',9,metal)
  for(const h of [-21,12]){
   const d=`M${h} ${-115-h*.2}Q${h-3} -50 ${h+warp} -6Q${h+warp+4} 16 ${h} ${111-h*.2}`
   plate+=rim(d,8)
  }
  plate+=path('M-43 -3L42 -21V12L-43 30Z',metal,4)+path('M-38 24L35 9','none',2,'#938aad')
  for(const n of [-74,70])plate+=rect(33,n-12,22,26,4,metal)+at(44,n,screw)
  plate+=at(2+warp*.52,-3,seal(lockOpen,1.36),'rotate('+(wob+div*3)+')')
  const spin=at(0,0,plate,'rotate('+(wob*.3+410*j)+') scale('+(1-.38*j)+')')
  if(air<0)door=frame(at(149,-113,spin))
  else door='<g data-flung="door">'+at(416+849*j,237-153*Math.sin(j*Math.PI)-119*j,spin)+'</g>'
 }
 if(ms<land&&ms>=396)for(const h of [98,121,421,449,465])fx+=path('M'+h+' '+(cageY+318)+'l3 -162l3 171Z',line,0)
 if(gap>=0&&gap<320){
  const t=gap/320
  for(const a of [-1,1])fx+=at(267+a*(150+70*t),358,path('M-22 1Q-12 -6 -12 -26L-1 -14Q1 -39 22 -40L17 -26Q40 -32 36 -10L62 -2Z','#ffefd0',2.7),'scale('+(a*(1-t))+','+(1-t)+')')
 }



































































































 const {envX,envY,note,wrist,looseNote,squash}=paperInk30(s,ms,cx,release,clamp01,ease,unlock,beat)
 if(!intact&&after>=0&&after<405){
  for(let i=0;i<14;i++){
   const t=after/405,r=i*5.4
   fx+=at(envX+t*(Math.cos(r)*122+31),envY+t*(Math.sin(r)*145-72)+66*t*t,path('M-6 0L0 -8L6 -4L3 5Z',i%4?paper:coral,1.5),'rotate('+(i*36+t*247)+') scale('+(1-t*t)+')')
  }
  if(after<95)fx+=ray(envX,envY,1.32,20,'#ffeed2')
 }
 // 两次命中之间完整收回直拳。蓄力时两脚踩实，重心从后脚移到前脚。
 const stepOut=air>=beat.run&&air<beat.exit-12
 const hook=air>=beat.wind&&air<641
 const idx=air<0?(!swinging?0:progress<.17?0:progress<.35?1:progress<.76?2:3)
  :air<114?2:air<181?3:air<beat.wind?0:punch<0?1:liftMs<119?2:hook?3:0
 const take=hook?5:style
 let hero=at(36,0,whaleClip05('punch',take*4+idx),'scale(.95)')
 if(air>=197&&air<beat.wind){
  const n=air<232?0:air<268?1:2
  const body=g('translate('+[1,4,7][n]+' '+[9,21,29][n]+') rotate('+[-2,-4,-6][n]+' 228 265)',still[0])
  hero=g('translate(-.1 0) scale(.43225) translate(-228 -470)',stepStill[1]+body)
 }
 if(stepOut)hero=at(-104,-216,runCels[Math.min(5,Math.floor((air-beat.run)/63))],'scale(.46)')
 const brace=hook?(punch<0?.957:liftMs<0?.95:liftMs<42?1.014:1):1
 const crouch=ms<124?.93:([.91,.95,1.02,1,1][Math.floor(gap/42)]||brace)
 if(ms>=104&&ms<530)hero=g('scale(.43225) translate(-228 -470)',slideCels[1])
 if(speed&&idx>0){
  for(let i=2;i;i--)back+=at(x-i*(hook?6:21),s.y,`<g opacity=".${i===2?26:47}" transform="scale(1 ${crouch-(hook?.04*i:0)})">${hero}</g>`)
  if(!hook)for(const h of [-146,-122,-92])fx+=at(x-44,s.y+h,path('M-108 1L-18 -3L4 0L-37 2Z',ice,0))
 }
 if(punch>=0&&punch<166){
  const k=1-punch/166
  fx+=ray(369,139-dent,1.9*k+0.18,-12,speed?ice:gold)
  for(const a of [-168,-134,-104,-62,-29,12,40])fx+=at(369,139,path('M-5 -35L1 -104L4 -42Z',a%2?line:paper,0),'rotate('+a+') scale('+k+')')
 }
 if(liftMs>0&&up<1){
  // 速度线从各自柱脚落后，露出朝上飞的开口。
  for(const u of [-157,-118,71,101]){
   const a=-47*up*Math.PI/180
   const x1=267-108*up+u*Math.cos(a)-163*Math.sin(a),y1=195+cageY+u*Math.sin(a)+163*Math.cos(a)
   const len=Math.min(176,up*580,Math.max(0,344-y1))
   back+=at(x1,y1,path('M-4 0Q4 '+(len*.49)+' 22 '+len+'L4 6Z',u===-107||u===101?paper:line,0))
  }
 }
 if(liftMs>0&&liftMs<340){
  const t=liftMs/340
  for(let n=0;n<6;n++){
   const x1=369+[-181,124,88,-111,45,173][n]*t,y1=137-[245,212,137,179,243,112][n]*t+176*t*t
   fx+=at(x1,y1,n%2?screw:path('M-4 -2L-6 -12L6 -2L4 6Z',gold,2),'rotate('+(t*580+n*83)+') scale('+(1-t*t)+')')
  }
 }
 if(since>=0&&since<116){
  const a=air<0?1:1.9
  fx+=ray(411+(style===2?-12:0)+wob,239,Math.max(.15,1.1-since/140)*a,div*hits*12,armed||speed||s.flipped?ice:gold)
  for(let i=0;i<7;i++)fx+=at(411,239,path('M30 -4L'+(50+since*.3+i%3*26)+' -2L30 3Z',i%2?line:gold,0),'rotate('+(51*i+12)+') scale('+(air<0?.88:1.3)+')')
 }
 if(air>=0&&air<300){
  for(let j=0;j<5;j++)fx+=at(379,241,path('M20 -6L'+(162+air*.45)+' 0L2 3Z',j%2?'#ffed9c':line,0),'rotate('+(j*18-56)+') scale('+(1-air/300)+')')
 }
 if(ms<543&&ms>125){
  const u=clamp01((ms-125)/418)
  for(let i=0;i<3;i++)back+=at(x+54*s.skid30,s.y-16-i*17,path('M-17 0L29 -4L'+(48+78*Math.sin(Math.PI*u))+' -1Z',i===1?line:paper,0),'scale('+((1-u)*s.skid30)+' '+(1-u)+')')
 }
 const idle=Math.floor(ms/130)%8
 let enemy=ms<575?parkFight.ink36('carry',Math.min(17,Math.floor((s.swap30?s.rise30:ease((ms-98)/477))*18)),-1,s.lift30>1):parkFight.ink36('idle',idle)
 // 与定格试招共用刘海阴影和低头量，收完纸再把视线抬起来。
 if(ms>=566&&ms<892)enemy=C6.shade(Math.min(7,Math.floor((ms-566)/41)))
 // 针尖接触时让书脱手。书不跟随头顶撞击缩放，落地后也不再跟人移动。
 const pinned=intact&&ms-change>=250,age=ms-change-250
 let fallen=''
 if(pinned){
  const frame=Math.min(11,4+Math.floor(age/42))
  enemy=C6.needle(age)
  fallen=groundBook09(1,age)
 }
 const jab09=syringe09({s,ms,change,x,cx,hero,enemy,armed,air,contact,style,since,progress,phase,tear,swinging})
 hero=jab09.hero;enemy=jab09.enemy;fx+=jab09.fx;back+=jab09.back
 const face30=s.swap30&&x>cx?-1:1
 c=at(cx,s.cy-s.lift30,enemy,'scale('+(.8*face30)+' '+(.8*squash)+')')
 const floor=(x,y,r)=>at(x,y,`<ellipse rx="${r}" ry="9" fill="#251838" opacity=".2"/>`)
 if(s.sendBack21&&s.cashMs>=rip27.wait){
  const a=s.cashMs-rip27.wait,b=a-rip27.step,impact=b-rip27.swing,u=ease(a/rip27.step)
  const x0=815-184*u,arc=0
  const n=[83,215,259,416,491,549,613,680].findIndex(v=>b-rip27.swing+259<v)
  const strike=b<0?parkFight.ink36('carry',Math.min(17,Math.floor(u*18))):n<0?parkFight.ink36('idle',idle):window.bookStage05(36,'chain',16+n,3)
  const cl=at(x0,s.cy,strike,'scale(.8)')
  const victim=impact<0?hero:g('scale(.43225) translate(-228 -470)',slideCels[1])
  const load=back+'<g data-rider27="">'+at(x,s.y,victim)+'</g>'+bars+door
  const cage='<g data-cage27="">'+load+'</g>'
  let ink=''
  if(impact>=0&&impact<184){
   const r=impact/184
   ink=ray(422,267,1.35*(1-r)+.42,-20+r*48)
   for(let i=0;i<7;i++)ink+=at(422,267,path('M41 -5L'+(64+i%3*36+r*31)+' 0L41 5Z',i%2?paper:gold,0),'rotate('+(i*51+11)+') scale('+(1-r)+')')
  }
  return '<g data-ban="repel" data-slap21="'+(b<0?'approach':n)+'" stroke-linejoin="round" stroke-linecap="round"><g data-stand27="">'+floor(x0,s.cy,83)+cl+'</g><g data-shadow27="">'+floor(x,s.y,77)+'</g>'+cage+'<g data-flash27="">'+ink+'</g></g>'
 }
 const rider30='<g data-finisher="'+(hook?'upper':stepOut?'run':air>=0?'break':'punch')+'" data-fist="'+(jab09.fist??(take*4+idx))+'">'+at(x-(since<64?3:0),s.y,hero,'scale('+face30+' '+crouch+')')+'</g>'
 const chars=s.swap30&&ms<530?c+rider30:rider30+c
 const all=floor(x,s.y,67)+floor(cx,s.cy,83-s.lift30*.155)+back+note+wrist+chars+fallen+bars+door+looseNote+fx
 return `<g data-ban="${phase}" stroke-linejoin="round" stroke-linecap="round" transform="${flip?'translate(1080 0) scale(-1 1)':''}">${all}</g>`
}

