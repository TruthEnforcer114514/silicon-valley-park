// 衣装参照项目选角簿的 ZipZipPipe / 白龙。头大身小的战斗比例下，
// 保留白角、淡紫膜翼、鳞尾、白色斜襟和六瓣编结。面向左，肩心与脚底分别定锚。
const pearlWing08=(()=>{
 const ink='#15112d',white='#fffdf9',lilac='#dcd8f2',dark='#ada5d5',metal='#776f9e',skin='#ffdfc4'
 const P=(d,c=white,w=2.8)=>edge13(d,c,ink,w),F=fill13,L=limb13
 const rosette=(x,y,r,a=0)=>turn12(x,y,a,g('scale('+r/10+')',
   P('M-8 -4Q-8 -10 -2 -9Q4 -13 7 -7Q13 -5 10 1Q12 8 5 9Q1 14 -5 9Q-12 9 -11 2Q-14 -3 -8 -4Z',white,2.15)+
   Array.from({length:6},(_,i)=>g('rotate('+i*60+')',L('M-7 -5Q-1 -7 3 -2L3 2',metal,1.75))).join('')+F('M-3 -2L0 -4L3 -2V2L0 4L-3 2Z',ink)))

 // 角根在太阳穴，外弧先鼓再向内弯。近角根由发饰盖住。
 function rearHorn(){
  const far=P('M-45 -4Q-59 -15 -55 -24Q-60 -31 -55 -37Q-56 -42 -51 -46C-42 -54 -45 -64 -49 -73C-34 -62 -34 -48 -37 -38Q-32 -21 -45 -4Z',white,2.95)+
   F('M-46 -12Q-55 -29 -48 -41Q-38 -51 -44 -64Q-32 -46 -46 -12Z',lilac)+
   L('M-55 -27Q-49 -35 -40 -30M-54 -37Q-46 -43 -38 -38M-50 -46Q-42 -51 -37 -46M-45 -56Q-41 -58 -38 -56',metal,1.3)
  return '<g data-horn="far">'+far+'</g>'
 }
 function head(info){
  const horn=P('M35 -15C34 -26 47 -35 39 -51Q26 -68 39 -82C36 -71 45 -67 52 -62Q59 -59 58 -53Q64 -48 61 -41Q64 -34 58 -28Q58 -21 48 -14Z',white,3.25)+
   F('M37 -20Q50 -35 42 -50Q31 -67 36.5 -75Q36 -65 49 -54Q58 -40 47 -21Z',lilac)+
   L('M38 -29Q45 -38 57 -30M42 -41Q49 -47 60 -41M40 -51Q46 -57 57 -53M35 -61Q40 -65 46 -65M35 -70L40 -71',metal,1.4)
  const lock=P('M31 -17Q31 -29 46 -25Q39 -24 40 -17Q42 -20 51 -21L45 -11',white,2.45)
  const ear=P('M42 -8L64 -13Q58 -4 45 1Z','#ffdfc4',2.25)+F('M47 -6L59 -10L48 -3Z','#db988a')
  const clasp=rosette(46,-13,11,8)+L('M47 -2L50 12',ink,1.8)+P('M50 8L54 15L50 19L47 14Z',lilac,1.6)
  return '<g data-pearlWing="horns">'+g('scale(-3.154574 3.154574) rotate(17)',horn+ear+lock+clasp)+'</g>'
 }
 function wing(x,y,a,s=1){
  const web=P('M7 29Q25 -1 48 -17L55 -24Q88 -14 103 17Q111 31 109 51Q88 14 73 30Q61 3 44 23Q29 13 7 29Z',lilac)
   +F('M28 12L53 -16L73 23Q59 0 44 17ZM56 -16Q86 -6 101 24Q78 8 74 23Z',dark)
   +L('M45 20L53 -17Q64 -8 73 27M53 -17Q82 -9 102 27',metal,1.9)
   +P('M21 7Q34 -11 48 -18L52 -26Q86 -17 100 9Q81 -11 54 -17L24 13Z',white,2.2)
  return layer13('wing',turn12(x,y,a,g('scale('+s+')',web)))
 }
 function tail(floor,f,root,angle){
  // 长尾的重心贴地，背脊沿外侧渐收，末端反卷。卧倒时另画压扁的侧面。
  if(floor)return turn12(4,-28,0,P('M0 -13Q39 -9 55 0L63 -5L64 1L78 -2L78 4Q105 10 116 -7Q126 -22 110 -26Q134 -27 126 -6C115 22 52 29 0 9Z')+
    F('M5 1Q77 30 117 -1Q80 34 0 8Z',dark)+L('M53 3L69 15L83 6L94 12M60 13L72 5L82 15',metal,1.45)+
    (f===2?L('M119 -29L125 -36M126 -27L134 -30',ink,2):''))
  const base=P('M-6 -21C26 -18 42 6 64 11Q89 16 97 -6Q100 -22 87 -25C102 -30 112 -19 111 -5L118 -8L112 5L119 5L108 16L115 17L101 25L107 28L91 32L94 37L75 38L77 42L58 40L58 44C27 44 11 24 -9 18Z')
   +F('M-4 -2C21 6 38 32 75 26Q102 23 105 -6Q111 -1 103 13L111 9L100 20L105 21L91 27L97 29L82 32L84 35L66 34L70 39L54 36L54 41Q25 38 -4 16Z',lilac)
   +F('M23 26Q57 42 83 32Q59 50 23 26Z',dark)
   +L('M23 7Q33 12 37 28L49 19L59 34L71 25L81 32L86 20L98 25L99 12L108 11M32 -2L43 14L53 10L64 24L75 13L84 21L95 9L100 12L102 2L109 1M37 28L33 31M43 14L37 20M49 19L43 14M59 34L54 39M64 24L59 31M71 25L64 24M81 32L78 37M86 20L91 10L95 9L99 0L102 2','#a79ac9',1.55)
   +L('M47 13L55 19M76 17L80 20M96 9L98 6',white,2.6)
  return turn12(root[0],Math.min(root[1],-54),Math.min(angle*.48+6,5),'<g data-pearlWing="scales" transform="scale(1.1 1)">'+base+'</g>')
 }
 function sleeve(S,side,sx,sy,ex,ey,px,py){
  const d=Math.hypot(px-ex,py-ey)||1,dx=(px-ex)/d,dy=(py-ey)/d,ax=sx+(ex-sx)*.44,ay=sy+(ey-sy)*.44
  const arm=`M${sx} ${sy}L${ex} ${ey}L${px} ${py}`
  const cuff=turn12(px-dx*10,py-dy*10,Math.atan2(dy,dx)*180/Math.PI,
   P('M-10 -12L5 -10L5 10L-9 12Q-5 1 -10 -12Z',white,2.5)+F('M-6 5L4 3V9L-7 10Z',lilac)+L('M1 -9V9',metal,1.55))
  const h=Math.max(6,Math.min(57,-ey-11)),s=side===1?1:-1
  const drop=turn12(ex,ey,0,g('scale('+s+' '+h/55+')',
   P('M-11 -6Q8 -16 13 -5Q8 14 27 36L18 38L21 48L10 45L7 54Q-10 41 -11 -6Z',white,2.4)+
   F('M-5 0Q-6 29 6 50L9 41L17 45L13 33L23 35Q10 26 7 11L6 30Z',lilac)+L('M7 52L9 40L18 45L15 34L25 36',metal,1.4)))
  return L(arm,ink,22)+L(arm,skin,16.7)+drop+turn12(ax,ay,Math.atan2(ey-sy,ex-sx)*180/Math.PI,
   P('M-4 -11Q3 -13 8 -10L12 10L-4 11Z',white,2.2)+F('M3 -9L7 -8L10 9H6Z',lilac))+cuff
 }
 return {head,rearHorn,tail,wing,sleeve,rosette}
})()

function robe08(S,hero,pose){
 const ink='#15112d',white='#fffdf9',lilac='#dcd8f2',dark='#aba2d0',metal='#786d9b',knot=pearlWing08.rosette
 const P=(d,c=white,w=2.8)=>edge13(d,c,ink,w),F=fill13,L=limb13
 // 小立领与弧形偏襟。花扣缝在襟边，腰侧的柔褶收进腰封。
 const fastener=(x,y)=>turn12(x,y,-25,
  P('M-1 -1Q-1 -4 1 -2Q2 -2 2 0Q4 2 1 2Q-1 4 -2 1Q-4 -1 -1 -1Z',white,1.3)+oval13(0,.1,.9,.84,metal))
 const bodice=P('M-9 4Q-12 11 -18 17C-24 25 -17 29 -20 37Q-1 43 20 37C17 31 23 24 19 16Q16 12 15 7Q4 3 -9 4Z')+
  F('M-19 22Q-18 29 -6 34L-16 32L-12 36L-18 36Q-17 30 -19 22ZM18 17Q17 26 10 28L17 26Q15 31 6 34L16 32L15 36L19 36Q18 32 20 24Z',lilac)+
  P('M-10 -2Q0 0 11 -4L12 10Q3 14 -10 10Z',white,1.9)+
  F('M-9 3Q0 6 10 2L10 5Q0 9 -9 6Z',lilac)+
  L('M8 8C10 16 -12 15 -18.5 29.5',ink,2.55)+L('M8 8C10 16 -12 15 -18.5 29.5',lilac,1.04)+
  L('M2 8L9 7',metal,1.35)+oval13(3,8,1.42,1.38,white,ink,1)+oval13(9,7,1.42,1.38,white,ink,1)+
  fastener(-2,16.5)+fastener(-11.5,22)
 // 正脚露出花扣、脚背和踝带。后脚从裙褶下露出鞋跟和淡紫鞋面。
 const shoe=P('M-8 -7Q-8 -13 -5 -15L4 -15Q8 -10 8 -5L9 -1Q10 5 -1 7Q-13 5 -12 1Z',white,2.45)+
  P('M-6 -16L5 -16L5 -9Q4 -2 -2 -2Q-7 -3 -7 -9Z','#ffdfc4',1.4)+
  F('M7 -6Q8 3 -1 6Q10 5 7 -6Z',lilac)+
  P('M-8 -19Q-2 -16 6 -19L6 -15Q0 -12 -8 -15Z',white,1.7)+
  L('M-1 -15L-2 -11M7 -15L10 -10',metal,1.5)+P('M-1 -13L1 -11L-1 -8L-3 -11Z',lilac,1.25)+knot(-3,-1,3.7)
 const heel=P('M-9 -2Q-6 -3 -2 -7L7 -13Q12 -7 9 5L6 5L5 1Q-6 9 -15 5Q-18 3 -9 -2Z',lilac,2.25)+
  P('M-3 -6Q3 -7 5 -11L6 -6Q3 1 -8 2Z','#f5caae',1.45)+
  L('M-11 4Q0 6 6 -2',dark,1.4)+knot(-10,1,3)
 // 腰两边固定编结，下摆让出左侧前脚；承重变化时由世界坐标决定裙长。
 function train(u=0,k=0){
  const skirt=P('M-22 32Q-33 45 -40 57Q-54 80 -49 89L-38 88Q-34 95 -25 90L-23 46Q-14 71 10 88Q28 101 41 94Q49 98 55 91Q70 92 70 85C50 78 47 50 22 33Q2 42 -22 32Z')+
   F('M-27 41Q-45 73 -47 85L-37 84L-32 90Q-35 73 -23 49L-24 40ZM-20 43Q-9 67 11 83Q18 90 39 91Q19 86 13 71L14 81L-10 53L9 62L-2 49Z',lilac)+
   F('M24 40Q43 73 62 84L53 85L57 88Q39 83 31 65Q26 54 19 52L27 72L11 47Z',lilac)+
   P('M-27 35Q-8 50 25 35Q22 46 29 53Q1 56 -27 39Z',white,1.95)+
   F('M-21 39L-7 44L15 43L25 50L4 48L12 51Z',lilac)+
   L('M-31 80L-48 83M-11 65Q4 85 29 88Q39 91 43 87Q54 91 62 84',metal,1.4)+
   knot(32,85,5.7)+knot(15,78,3.9)
  return g(`translate(0 35) skewX(${u}) scale(1 ${k||1}) translate(0 -35)`,skirt)
 }
 const belt=a=>L('M-24 40Q3 50 24 39L37 51M6 45L7 55M19 43L21 56',metal,2.2)+
  turn12(31,46,a,P('M0 -3L4 3L0 9L-4 3Z',lilac,1.65)+L('M0 8L1 17',ink,1.7)+P('M1 13L4 24H-2Z',lilac,1.55))+
  knot(-24,37,7.4)+knot(22,38,9)
 const fit={...S,pearlWing08:true,arm:'#ffdfc4',leg:'#ffe3ce',sleeveWidth:18,legWidth:hero?13:15,foot:({side,pose}={})=>hero?(side===1?heel:shoe):S.foot({side})}
 const trimmed=(pose==='flat'||pose==='latch')?.49:pose==='held'?.71:.91
 const wrap=t=>'<g data-dress="dragon" data-pearlWing="gown">'+t+'</g>'
 if(!hero)return fit
 fit.torso=()=>wrap(bodice+train(/walk[AB]/.test(pose)?8:-2,trimmed))
 fit.accessory=()=>belt(0)
 fit.parkSleeve=(_base,side,_k,...p)=>pearlWing08.sleeve(fit,side,...p)
 if(hero){
  fit.headwear=pearlWing08.head
  const locks=fit.backHair
  fit.backHair=info=>locks(info).replace(/(<path[^>]*M-161 69Q-211 -93[^>]*>)(?:<g transform="translate\(-28 -6\)[\s\S]*)$/, '$1')
  fit.gown08=(b,z,f)=>{
   const [x,y,r]=b,flat=z==='down'
   if(flat)return turn12(x,y,r,wrap(bodice+g('scale(.52 1)',train(-1,.90))+belt(-16)))
   const lean=Math.max(-20,Math.min(23,r*.76+(z==='pace'?[-3,-6,2,5][f]:[0,5,2,-1][f]||0)))
   const [wx,wy]=putPoint12(b,0,35)
   const length=Math.min(1.29,Math.max(.38,(-wy-(z==='pace'?[13,18,13,18][f]:10)-12*Math.abs(Math.sin(r*Math.PI/180)))/61))
   return turn12(x,y,r,wrap(bodice+g('translate(0 35) rotate('+(-r*.83)+') translate(0 -35)',train(lean,length))+belt(lean*.9)))
  }
 }
 return fit
}

function dragonCalf08(sx,sy,ex,ey,tx,ty,c){
 const dx=tx-ex,dy=ty-ey,n=Math.max(1,Math.hypot(dx,dy)),u=dy/n,v=-dx/n
 const limb=(p,q)=>`${ex+dx*p+u*q} ${ey+dy*p+v*q}`
 const leg=`M${sx-7} ${sy}Q${limb(0,-8)} ${limb(.18,-7)}L${limb(.89,-5)}Q${tx} ${ty+4} ${limb(.91,5)}Q${limb(.28,9)} ${limb(-.05,7)}L${sx+7} ${sy}Z`
 return edge13(leg,c,'#15112d',2.7)
}

;
// 常态与出招维持同一张脸，受击只压低上眼睑和眉梢。
function apricotFace09(phase,frame,close){
 if(phase==='ko09')return dazeApricot09(frame)
 const ink='#0c091e',F=fill13
 const crossed=phase==='break'&&frame<6||/^(?:hitA|hitB|stagger)$/.test(phase)
 const key=close?'z':crossed?'s':phase==='street'&&frame<5?'b':'c'
 const [shift,level,corner,inside,brow]={
  c:[.9,-.25,115.9,118.7,0],b:[-.2,1.75,117,120,0],
  s:[.9,-.25,114.9,120.5,1.9],z:[0,0,118,120,1]
 }[key]
 const eyes=i=>{
  const cx=i?235:203.7,k=i?-.722:1
  const iris=cx+(i?.65:1)*shift,top=Math.min(inside,corner),cy=126+level
  const L=corner,R=inside
  // 单笔上眼线。靠太阳穴的一端收成锋，靠鼻梁的一端细，瞳仁压进眼皮。
  const lid=`M-16 ${L-1.9}Q-5 ${L-3.4} 12 ${R+.2}L11 ${R+2.7}Q-3 ${L+.9} -14 ${L+3}L-19 ${L-4}Z`
  const irisArt=edge13(`M-7.6 ${L+1.4}Q-2 ${L-.3} 7.5 ${R+1.1}Q8.1 ${cy+7} .6 ${cy+7}Q-7.4 ${cy+7.2} -7.6 ${L+1.4}Z`,'#743224',ink,1.25)+
   F(`M-6.65 ${cy+1}Q-.3 ${cy-3.7} 6.5 ${cy+.75}Q.6 ${cy+11.1} -6.65 ${cy+1}Z`,'#f6ad52')+
   oval13(1.9,cy-4.5,1.22,1.22,'#fffdf1')
  const closeLine=F('M-17 122Q-7 128 12 123Q4 130 -11 127L-15 124Z',ink)
  return `<g data-slot="eye${i?'R':'L'}" data-eye="${close?'closed':'lead'}" data-iris="apricot">`+
   (close?g(`translate(${cx} 0) scale(${k} 1)`,closeLine):
     g(`translate(${iris} 0) scale(${k} 1)`,irisArt)+g(`translate(${cx} 0) scale(${k} 1)`,F(lid,ink)))+'</g>'
 }
 const brows=F(`M188 ${104-brow}Q197 ${99-brow} 214 ${107+brow}Q197 ${102-brow} 188 ${105-brow}ZM226 ${108+brow}Q236 ${99-brow} 243 ${104-brow}Q236 ${102-brow} 226 ${110+brow}Z`,ink)
 const mouth=F('M217.6 139.7Q221.2 138 224.8 139.3L224.4 140.5Q220.5 139.8 217.5 140.7Z','#8c3933')
 return `<g data-regard="${key}">`+eyes(0)+eyes(1)+brows+'<g data-slot="mouth">'+mouth+'</g></g>'
}
// 额前偏分，两侧绕住颧骨。头顶和头花分层，发缝随头一起走，鬓梢晚半拍。
function crown09(){
 return '<g data-crown="apricot">'+edge13('M160 108C154 76 174 56 202 56C232 54 253 71 256 99Q259 127 241 138L220 143L175 139Q161 132 160 108Z','#ff8939','#0c091e',3.05)+'</g>'
}
function fringe09(z,f){
 const ink='#0c091e',F=fill13,rust='#d5531f',orange='#ff8939'
 // 正 X 是远侧。内侧一绺贴脸，外侧一绺越过花结，收尖时避开翻书的手。
 const [a,b]=({
  live:[[0,0],[-2,-1],[-2,0],[-3,-1],[-3,-2],[-2,-1],[0,0],[1,0]],
  speed:[[0,0],[-3,-1],[-2,-1],[-3,-1],[-3,-2],[-2,-1],[-3,-2],[-2,-1]],
  recover:[[1,0],[2,0],[2,0],[1,1],[2,1],[1,0],[0,0],[0,0]],
  ring:[[0,0],[-1,0],[-2,-1],[-3,-2],[-5,-2],[-6,-4],[-4,-3],[-3,-2],[-1,-1],[1,0],[2,0],[0,0]],
  carry:[[0,0],[-1,0],[-2,-1],[-3,-2],[-2,-2],[0,-1],[1,0],[1,0]]
 })[z]?.[f]||[0,0]
 const bang=F('M169 94C183 60 223 60 244 86L249 119Q240 114 232 99C233 110 227 119 218 126Q207 116 201 99Q195 114 182 120Z',ink)+
  F('M166 90C183 53 236 54 249 94L249 111Q236 101 228 83C232 96 228 111 220 119Q207 107 203 90Q202 84 203 79Q197 101 182 115Z',orange)
 const near=F(`M170 75C155 91 155 120 166 135C177 148 ${159+a} ${151+b} ${172+a} ${174+b}Q${171+a} ${162+b} ${184+a} ${152+b}Q194 142 187 135Q192 137 198 137Q182 126 190 90L180 87Z`,ink)+
  F(`M177 72C159 82 155 115 169 133C178 145 ${165+a} ${153+b} ${171+a} ${163+b}C${173+a} ${154+b} 188 149 185 139L181 128L190 133Q178 118 190 86L173 86Z`,orange)+
  F(`M164 108Q165 123 177 132C188 143 ${172+a} ${150+b} ${171+a} ${161+b}C${168+a} ${149+b} 179 147 173 136Q163 124 164 108Z`,rust)
 const far=F(`M251 86C267 111 256 136 ${233+a} ${141+b}Q241 135 243 130L232 137Q248 126 245 104Z`,ink)+
  F(`M243 78C258 90 262 119 ${242+a} ${135+b}Q249 126 247 119Q246 125 241 128Q248 116 240 93L239 88Z`,orange)+
  F('M253 103Q254 120 247 127Q251 117 253 103Z',rust)
 const part=F('M171 80C186 56 231 54 249 85L221 79L205 77L185 85Z',orange)+
  F('M199 66Q184 70 175 86Q187 72 199 66ZM201 64Q219 62 234 76Q218 66 201 64ZM204 72Q199 93 216 112Q205 97 204 72ZM225 79Q231 98 222 111Q228 98 225 79Z',rust)+
  F('M203 78Q201 97 210 109Q201 102 203 78ZM243 94Q249 111 245 120Q246 110 243 94Z',ink)
 return bang+far+near+part
}


// 只供血量清零到接地之间的脸。各身体姿势共用同一副眼口，沿用鲸鲸的跟念参数。
function dazeApricot09(i){
  const F=fill13,L=limb13,ivory='#fffdf4'
  const eye=F('M-39 -6Q-34 -5 -29 -9C-23 -15 -10 -17 2 -17C21 -17 34 -12 34 1C34 13 22 17 3 17C-14 17 -29 14 -32 4Q-33 -2 -39 -6Z','#20192e')+
    F('M-25 2C-25 -6 -13 -8.5 3 -8.5C18 -8.5 28 -6 28 2C28 11 17 12.5 3 12.5C-12 12.5 -25 11 -25 2Z','#fff')
  const eyes=F('M195 111Q201 105 208 110Q202 109 195 111 M230 111Q236 106 242 113Q236 109 230 111','#936474')+
    echoPart09(0,g('translate(204.8 126.7) rotate(-6) scale(.262 .312)',eye))+
    echoPart09(1,g('translate(230.2 125.6) rotate(6) scale(-.181 .29)',eye))
  const drop=[.32,.66,.95,1.06,1,.87][i]
  const lip=edge13('M212 138Q211 134 217 134.6Q221 135.5 225 134Q231 134 230 139Q230 143 225 142Q221 141 216 142Q211 143 212 138Z','#ff97ae','#4c213f',1.28)
  const drip=g('translate(222 141) rotate(-9) scale(1 '+drop+') translate(-222 -141)',
   edge13('M220 140.3Q221 146 219.3 152C217.4 159 227.5 159 226 152L225.3 139.9Q223 139 220 140.3Z','#bae9ff','#316485',1.04)
   +L('M221.5 149L221 153',ivory,1.35))
  return '<g data-daze09="'+i+'">'+eyes+echoPart09(2,lip+drip)+'</g>'
}

;

// 共享鲸鲸原画图层。以原画头心 (208,105) 锚定，动作姿态由各自的头心决定。
// 受击和倒地是独立表情，仍从原来的头部 pose 取。
const plate08=(()=>{
 const ink='#0c091e',paper='#fffdf7',gray='#dcd9f5',violet='#a8a2d7',orange='#ff8939',rust='#da551d'
 const skin=(s,col,shadow)=>s.replaceAll('#415bf2',col).replaceAll('#263584',shadow).replaceAll('#121544',shadow)
 const E=fill13,P=(s,c,w=2.9)=>edge13(s,c,ink,w)
 const faces=new Map()
 function paths(who,close,expression,frame=0){
  const dragon=who==='dragon',cold=dragon?'#463e76':'#883226',shine=dragon?'#afa7ef':'#ffae51'
  const hair=dragon?paper:orange,shadow=dragon?gray:rust
  const name=who+'-'+close+expression+'-'+frame
  if(faces.has(name))return faces.get(name)
  if(!dragon){
   const face=crown09()+cut(44,45)+apricotFace09(expression,frame,close)
   const out=layer13('expression',face)+layer13('fringe',fringe09(expression,frame))
   faces.set(name,out)
   return out
  }
  // 白龙分出一长一短的侧束，小克 留贴颊长鬓。保留鲸鲸的发帽和眉眼线。
  const lock=cut(52,58)
   .replace('Q234 116 221 128Q206 114 205 98','Q236 114 226 122L223 118L218 126Q207 118 203 99')
   .replace('Q235 108 221 123Q203 103 206 86','Q237 106 226 116L222 111L217 121Q204 108 204 86')
   .replace('Q187 148 177 160Q207 153 191 138L199 137Q180 130 187 94','C188 151 169 157 179 167Q178 162 187 157Q198 146 185 134L194 139Q179 121 187 94')
   .replace('Q190 146 183 155Q199 149 182 134L191 136Q174 126 187 91','C190 147 175 153 179 162Q180 159 185 155Q194 146 180 130L188 134Q174 118 187 91')
  const fringe=skin(lock,hair,shadow).replace('Q254 106 246 130Q238 134 235 134Q251 119 234 100','Q260 106 249 131Q245 135 240 136Q256 117 234 100').replace('Q256 108 242 130Q249 116 231 86','Q257 108 246 130Q254 116 231 86')
  // 远鬓的发梢挑向外侧，肩弧在发尖内侧单独收口。
  const cap=skin(cut(39,40),hair,shadow)
   .replace('253 85Q265 110 255 132C249 146 234 144 241 160Q222 153 226 138','254 85Q268 110 258 131C253 141 246 146 255 156Q238 155 231 138')
   .replace('250 87Q262 108 252 131C247 142 232 143 236 155Q226 151 231 138','251 87Q264 109 255 130C251 139 243 145 249 153Q241 151 235 138')
  // 近远眼从同一条原画分开，后续笑眼和停顿可以逐眼切换。
  const eye=(i,cx)=>{
   const catchPalm=expression.startsWith('catch')
   const rise=catchPalm&&expression[5]==='2'?[0,-1.5,-3.35,-1][+expression[6]]:0
   const parts=[46,47,48,49].map(k=>cut(k).replace(/ d="([^"]+)"/,(m,d)=>' d="'+d.split(' M').map((t,j)=>j?'M'+t:t)[i]+'"').replace('<path ',catchPalm&&k<49?'<path data-gaze="'+(i?.3:1.0)+' '+rise+'" ':'<path ')).join('').replaceAll('#212f93',cold).replaceAll('#46cdff',shine)
   return `<g data-slot="eye${i?'R':'L'}" data-eye="${close?'closed':'lead'}" data-iris="${who}" transform="translate(${cx} 125) scale(${i?.19:.272} .25)">`+
    (close?E('M-48 -9Q0 7 46 -9Q15 26 -30 11Z',ink):parts.replaceAll("<path ",`<path transform="scale(${1/(i?.19:.272)} 4) translate(${-cx} -125)" `).replace(/ -125\)" data-gaze="([^"]+)"/g,' -125) translate($1)"'))+'</g>'
  }
  const mouth=`<g data-slot="mouth" transform="translate(221 139) scale(.25)">`+
   (expression==='break'?oval13(0,0,7,8,'#873751',ink,3):expression==='live'||expression==='wind'?E('M-11 2Q0 -11 11 2L9 5Q0 0 -9 5Z','#a05149'):E('M-8 -1H8V5H-8Z','#a05149'))+'</g>'
  const curl=P('M203 65Q204 42 189 49Q201 33 208 62',paper,2.8)
  const strand=E('M169 109Q162 126 182 136Q165 128 169 109ZM208 98Q209 108 220 119Q211 114 208 98ZM245 96Q249 108 247 114L250 105Z',gray)
  const outer=P('M171 92C151 96 164 137 147 142Q160 144 166 133Q165 150 152 155Q179 155 176 128Z',paper)+E('M165 115Q166 134 157 138Q165 135 169 129Z',gray)
  const wisps=
   E('M202 75Q207 99 192 112Q213 98 202 75ZM234 90Q244 110 239 115Q246 109 234 90Z',gray)+E('M200 81Q203 101 188 112Q205 105 200 81ZM222 111L226 117L221 111ZM177 125Q199 147 186 152Q197 148 177 125Z',ink)+
   P('M249 91Q251 111 266 109Q255 116 251 110Q251 128 240 135Q252 114 246 100',paper,1.95)
  const face=cap+cut(44,45)+eye(0,205)+eye(1,236)+cut(50)+mouth
  const out=layer13('expression',face)+layer13('fringe',outer+fringe+strand+wisps+curl)
  faces.set(name,out)
  return out
 }
 return (q,pose,hair)=>{
  const who=leadName05(q),art=paths(who,!!q.eyesClosed05,q.leadPhase05||pose,q.ink36)
  const size=who==='dragon'?1.065:1.026,tilt=who==='dragon'?-5:-10
  return '<g data-face-base="whale">'+(who==='dragon'?pearlWing08.rearHorn():'')+g(`rotate(${tilt}) scale(${-size} ${size}) translate(-208 -105)`,art)+hair+'</g>'
 }
})()

// 白龙的长发垂到腰下，只有受力时才向后打开。远鬓、内层与最外一绺分别迟一拍。
// 各帧落点是发梢。白底几条淡紫阴面，中段让出背手的负形。
function cascade08(info,n){
 const P=(d,c='#fffdf8',w=2.9)=>edge13(d,c,'#0c091e',w),F=fill13
 const lavender='#dad8f3',shade='#acaada'

 const [x,y,u,v,m,k,farX,farY]=[
  [70,119,45,119,65,53,-58,97],
  [72,116,48,121,64,51,-56,102],
  [76,114,51,118,68,49,-58,99],
  [82,108,54,114,73,46,-59,94],
  [94,96,64,110,85,41,-56,88],
  [108,85,71,104,94,34,-53,81],
  [111,78,83,95,99,26,-50,74],
  [124,53,91,78,115,13,-47,67]
 ][n]
 // 视线前方只保留一束窄卷。厚度从后脑垂至翼根，和两肩的间隙要分开。
 const X=farX+7,Y=farY-5
 const far=P(`M-23 -17Q-49 -12 -44 14C-39 42 ${X-19} 48 ${X-12} ${Y-24}Q${X-11} ${Y-13} ${X+1} ${Y-11}Q${X-6} ${Y-17} ${X-4} ${Y-28}C${X+4} ${Y-16} ${X+10} ${Y-3} ${X} ${Y-2}Q${X+2} ${Y+1} ${X+12} ${Y-2}Q${X+19} ${Y-11} ${X+14} ${Y-24}Q${X+26} ${Y-6} ${X+9} ${Y+11}Q${X+37} ${Y+8} -20 54L-3 9Z`)+
  F(`M-35 9C-25 57 ${X-17} 48 ${X-9} ${Y-24}C${X-5} ${Y-53} -29 60 -30 21Z`,lavender)
 const core=P(`M-34 4Q-42 70 -20 ${v-25}Q-7 ${v-8} 22 ${v-21}Q${u+10} ${v+7} ${u+19} ${v-35}L51 21L21 -24Z`,shade)
 // 翼面留在外侧。近侧分两束，长束回折露出内层，短束顺着发顶扫出。
 const a=m+14,b=k-11,t=x+13,f=y-4
 const near=P(`M5 -20C42 -27 52 -4 60 13C73 ${b+7} ${t+37} ${f-60} ${t+9} ${f-16}Q${t+14} ${f-34} ${t-11} ${f-44}C${t+7} ${f-26} ${t+4} ${f-4} ${t-19} ${f+5}Q${t-8} ${f-11} ${t-24} ${f-26}C${t-21} ${f-12} ${u-1} ${v-10} ${u+11} ${v+5}Q${u-13} ${v} ${u-8} ${v-35}C${u-3} ${v-57} 22 58 19 18Z`)+
  F(`M38 14C48 47 ${t+7} ${f-58} ${t-12} ${f-5}C${t+14} ${f-40} 53 39 37 10ZM33 43C${u-4} 64 ${u-16} ${v-18} ${u+6} ${v}Q${u} ${v-12} ${u+7} ${v-35}Q${u+10} ${v-48} 33 43Z`,lavender)
 const tied=info.mode07==='pace'||info.mode07==='sync'||(info.mode07==='jump'&&info.frame07>=7)
 const sweep=P(`M16 -23C58 -28 57 ${b-22} ${a-9} ${b-11}Q${a+5} ${b+1} ${a+15} ${b-11}Q${a+10} ${b+6} ${a-7} ${b+5}C${a+13} ${b+15} ${t+12} ${f-39} ${t-5} ${f-16}C${t+(tied?7:1)} ${f-47} ${a-(tied?7:17)} ${b+26} ${a-(tied?22:32)} ${b+10}Q${tied?40:38} 39 24 16Z`)+
  F(`M47 4Q${a-15} ${b+10} ${a+8} ${b-5}Q${a-16} ${b+1} 47 4Z`,lavender)
 const height=info.mode07==='拳'?.93:info.pose==='guard'?.94:1
 return g(`scale(1 ${height})`,core+far+near+sweep)
}

;
// 背手时手掌在腰后。白色流袖从臂钏下垂，两片都在完整的斜裙背后。
function dragonBack08(b,f,walking){
 const [x,y,r]=b,ink='#15112d',silk='#fffdf9',shade='#dcd8f2',lilac='#b8afe1',trim='#9284b5',skin='#ffdab4'
 const P=(d,c=silk,w=2.8)=>edge13(d,c,ink,w),F=fill13,L=limb13
 // 两手拢在后腰。每格依次落臂钏、肘尖（横、纵）、袖口（横、纵）、翻边。
 const [farKey,nearKey]=(walking?[
  [[1,51,34,79,95,-1],[-2,51,30,75,84,2]],
  [[0,50,32,83,94,-3],[0,54,31,76,88,1]],
  [[-2,47,30,80,90,1],[2,57,34,81,87,-2]],
  [[-1,49,32,76,93,3],[1,55,33,83,83,-1]]
 ]:[
  [[0,49,32,77,93,0],[0,54,31,78,86,0]],
  [[0,49,32,78,94,0],[-1,53,31,77,86,1]],
  [[-1,48,31,78,94,1],[0,54,32,78,87,1]],
  [[0,49,32,77,93,1],[0,54,31,79,86,0]]
 ])[f]
 function piece(near,[s,e,h,u,v,t]){
  const dir=near?1:-1,side=near?'near':'far',a=near?35+s:34+s
  const k=u-15+t,j=v-31
  // 肩弧和袖子在同一个点交接，两端都沿 (6,5) 延伸，臂钏只画在弧内。
  const tip=`${a} 14`,rim=`Q${a-4} 21 20 22`
  // 从臂钏下缘转到肘尖，再向下展开，袖底滞后一格。
  const drape=P(`M20 22Q${a-4} 21 ${tip}C${a+6} 19 ${e-2} ${h-7} ${e} ${h}C${e+2} ${h+7} ${k-5} ${j-14} ${k+3} ${j-9}Q${k+11} ${j-3} ${k+4} ${j+4}C${k+1} ${j+10} ${u+2} ${v-22} ${u} ${v-12}C${u-1} ${v-5} ${k-7} ${v-7} ${k+1} ${v+1}Q${k+4} ${v+6} ${k-14} ${v+9}L12 67L14 31Z`)
  // 翻边两段相扣；内衬从折线内露出，和发梢的尖角分开。
  const upper=F(`M${k+5} ${j-6}Q${k-4} ${j-5} ${k-7} ${j+5}Q${k} ${j+13} ${k+5} ${j+6}Q${k+1} ${j+3} ${k+6} ${j-1}Z`,shade)+
   L(`M${k+5} ${j-7}C${k-3} ${j-6} ${k+3} ${j+9} ${k-12} ${j+12}`,trim,1.7)
  const under=F(`M${k-3} ${v-4}Q${k-8} ${v-1} ${k} ${v+2}Q${k-2} ${v+6} ${k-14} ${v+8}L${k-25} ${v}Q${k-19} ${v-6} ${k-3} ${v-4}Z`,lilac)+
   L(`M${k-1} ${v+3}Q${k-8} ${v-4} ${k-3} ${v-4}Q${k-14} ${v-3} ${k-24} ${v+1}`,trim,1.5)
  // 里臂在腰后收紧，外侧布料堆成一折。折线内端被腰花遮住。
  const folds='<g data-elbow-fold="'+side+'">'+
   F(`M${e-3} ${h+2}Q${e-11} ${h+15} 24 38Q${e-8} ${h+35} ${e-3} ${h+2}Z`,lilac)+
   F(`M20 24Q31 36 ${e-6} ${h-2}Q37 ${h+11} 24 36Z`,shade)+
   F(`M20 27Q32 ${h+10} ${e-5} ${h-1}Q35 ${h+15} 20 29Z`,ink)+'</g>'+
   F(`M${e-3} ${h+13}Q${e-3} ${h+25} ${k-5} ${j}Q${e-8} ${h+25} ${e-3} ${h+13}ZM31 43Q${a+1} 59 ${k-11} ${v-18}Q${a+5} 67 ${a+5} 72L${a-12} 67Z`,shade)
  const flower=near?'':pearlWing08.rosette(u-12,v-14,4.25,11)
  const arm=layer13(near?'armNear':'armFar','<g data-tomesode="'+side+'">'+drape+folds+upper+under+flower+'</g>')
  const top=near?`M12 6C20 5 ${a-6} 9 ${tip}`:`M10 6C17 4 ${a-6} 9 ${tip}`
  const crown=top+rim+(near?'C18.5 15 14 12 12 6Z':'Z')
  // 两边袖窿只留一条墨线。肩头与脸同色，轮廓上不叠投影。
  const bare='<g data-shoulder-skin="'+side+'">'+P(crown,skin,2.8)+'</g>'
  const band='<g data-armlet="'+side+'">'+
   F(`M20 22.5Q${a-4} 22 ${a} 15L${a+3} 17Q${a-1} 25 21 26.5Z`,silk)+
   L(`M21 24.3Q${a-3} 23 ${a+1} 16.6`,lilac,1.24)+
   L(`M20 22L21 26.5Q${a-1} 25 ${a+3.65} 17.4`,ink,1.95)+'</g>'
  return {cloth:g('scale('+dir+' 1)',arm),shoulder:g('scale('+dir+' 1)',bare+band)}
 }
 const far=piece(false,farKey),near=piece(true,nearKey)
 const back=far.cloth+far.shoulder
 return {far:turn12(x,y,r,back),behind:turn12(x,y,r,back+near.cloth),front:turn12(x,y,r,near.shoulder)}
}

;

// 白龙接拳。照《白龙袖形-ImageGen》拆出的六只掌和大袖，原点取两手相碰处。
// 直掌承力、摆掌横兜、上勾掌心向下翻压。分清远近两只手的虎口。
const gloves08=[
 ['M0 0C-11 -13 -19 -34 -18 -56Q-18 -71 -7 -70C-3 -87 15 -87 18 -73Q35 -76 35 -48Q52 -46 45 -18Q38 -6 45 9C51 29 44 46 25 46Q-4 44 -4 20Q-5 11 0 0Z',
 'M-3 12Q3 32 20 31Q36 32 43 13L43 33Q30 50 11 39Q-5 30 -3 12Z',
 'M-8 -71Q-10 -40 0 -16Q-5 -41 -4 -71ZM16 -72Q7 -53 12 -21Q12 -53 21 -70ZM34 -50Q21 -42 24 -19Q26 -39 37 -46ZM42 -15Q30 -8 32 15Q34 -4 42 -8Z'],
 ['M0 0Q-13 -13 -6 -38Q-4 -49 5 -51Q8 -70 20 -67C24 -79 41 -77 40 -58Q55 -60 53 -33Q68 -30 57 -4Q50 9 55 24Q45 48 17 40C-5 33 -8 19 0 0Z',
 'M-3 8Q8 31 32 24L53 14Q48 45 23 40Q-4 35 -3 8Z',
 'M4 -51Q0 -29 7 -12Q4 -35 8 -50ZM20 -67Q11 -52 15 -17Q15 -48 24 -68ZM39 -59Q26 -46 30 -11Q32 -43 43 -56ZM53 -34Q42 -28 43 -6Q48 -27 55 -30ZM15 8Q29 -6 45 -3Q31 -1 15 8Z'],
 ['M0 0Q-18 -1 -15 -14Q-34 -23 -27 -34Q-36 -45 -24 -52C-12 -64 9 -60 26 -54Q52 -47 65 -22Q76 -1 68 18Q59 34 39 33C18 31 29 -3 0 0Z',
 'M-24 -48Q-31 -36 -11 -32Q-20 -19 -1 -14Q27 -14 34 14Q42 28 64 15Q51 45 32 26Q23 0 8 -1L-3 -2L-12 -9L-12 -17L-26 -27L-24 -33Z',
 'M-24 -52Q4 -63 29 -40Q2 -56 -24 -48ZM-27 -32Q-17 -52 30 -30Q-11 -45 -25 -29ZM-15 -14Q-5 -35 28 -13Q6 -39 -17 -19Z'],
 ['M0 0Q-17 4 -20 -9C-34 -5 -41 -14 -35 -21Q-54 -21 -48 -34C-54 -47 -23 -65 2 -68C31 -72 64 -55 72 -31Q83 -1 63 14Q49 23 36 14Q21 -1 0 0Z',
 'M-45 -37Q-40 -29 -25 -31Q-34 -16 -14 -19Q-9 -8 4 -10C28 -14 49 16 68 -6C61 22 46 21 31 9Q17 -4 0 -2L-13 -3L-18 -11L-33 -14L-32 -24Z',
 'M-48 -33Q-23 -66 12 -50Q-21 -62 -46 -29ZM-36 -20Q-16 -51 19 -38Q-13 -57 -39 -24ZM-19 -7Q-5 -37 35 -21Q-6 -44 -22 -11Z'],
 ['M0 0Q-16 12 -23 -2Q-39 5 -38 -9Q-55 -9 -47 -26C-36 -51 1 -65 25 -61Q60 -56 73 -25Q81 -6 66 9C41 22 22 -8 0 0Z',
 'M-45 -22Q-45 -9 -31 -18Q-34 -4 -19 -13Q-11 -4 0 -11Q25 -15 41 -5Q53 0 68 -6Q62 14 47 10Q14 -7 -5 1L-17 2L-22 -5L-34 -4L-35 -13Z',
 'M-39 -9C-35 -33 -3 -61 27 -50Q-11 -53 -35 -9ZM-24 -1C-24 -23 12 -50 36 -32Q5 -44 -20 0ZM0 0Q16 -30 42 -22Q19 -34 -4 1Z'],
 ['M0 0Q-14 4 -15 -6Q-26 -3 -31 -14Q-45 -15 -40 -27C-44 -37 -16 -58 11 -59C43 -61 77 -44 80 -16Q80 9 57 11Q35 12 25 3Q16 -1 0 0Z',
 'M-39 -27L-30 -25Q-24 -14 -14 -18Q-8 -6 11 -10Q36 -7 58 -3L77 -11C65 24 31 -2 15 -1L-4 -2L-14 -10L-28 -15Z',
 'M-40 -26Q-14 -55 14 -50Q-12 -58 -40 -32ZM-30 -13Q-16 -43 27 -39Q-16 -48 -33 -21ZM-14 -6Q-12 -29 37 -25Q-4 -35 -17 -10ZM0 0Q13 -18 42 -10Q16 -22 -3 -2Z']
]

const bell08=[
  [53,6,1,95,83,16,72,94],[64,8,11,88,92,12,79,96],
  [71,-11,18,92,95,3,116,117],[77,-30,11,65,113,-1,110,99],
  [76,-4,34,93,82,34,69,151],[82,-6,38,90,96,46,85,135]
]
// 大袖开口在手后，前片压住掌根。背面弧线沿拳路向上卷。
function parry08(j,x,y,layer,fist22){
 const ink='#0c091e',flesh='#ffdab4',warm='#eead85',white='#fffdf7',silk='#dcd8f6',purple='#b5b0e5',trim='#827ca7'
 const P=(d,c=white,w=3.4)=>edge13(d,c,ink,w),F=fill13
 const [a0,b,c0,d]=bell08[j],near=j%2,swing=j===2||j===3,up=j>=4
 const tuck=clamp(((near?158:127)-x)/53,0,1)
 // 贴近时手指和掌面仍在原接触点。腕根顺掌背向左折，露出两眼。
 const shift=[19,21,34,28,25,31][j]*tuck,a=a0-shift,c=c0-shift*.45
 const len=Math.hypot(a-c,b-d),co=(d-b)/len,si=(a-c)/len
 // 局部坐标沿袖口长径向下，单位长度 100。只改变开口的长径角度，边宽和花扣不被压扁。
 const cuff=art=>g(`matrix(${co} ${si} ${(c-a)/100} ${(d-b)/100} ${a} ${b})`,art)
 if(layer==='arm'){
   const inner=cuff(P('M5 -3Q-36 -12 -38 24Q-53 38 -42 55Q-55 70 -37 78Q-43 96 -6 99L0 99Q19 81 5 -3Z',purple,3.45)+
    F('M-28 40Q-17 9 -9 18Q-25 9 -28 40ZM-34 67Q-31 57 -11 42L-13 71Z','#9287bc'))
   // 袖口和肩根之间用两条独立裁片线。上缘受腕部牵拉，下缘垂坠。
   // 先画肘线，再沿两条曲线之间的织纹画压线，贴身接拳时褶子也跟着折起。
   const h=x-a,rise=y-b,upper=[[a-5,b-1]],lower=[[c,d]]
   if(near){
     if(swing){
       upper.push([a+8-6*tuck,y-17],[x-71,y-16],[x-8,y-9])
       lower.push([c+43,d-12],[x-51,y+41],[x+7,y+13])
     }else if(up){
       upper.push([a+6-14*tuck,y-20],[x-83+14*tuck,y+13],[x-9,y-10])
       lower.push([c+37,d+46+.64*(y-105)],[x-46,y+36],[x+6,y+14])
     }else{
       upper.push([a+h*.12,b+rise*.68],[x-64,y-2],[x-8,y-10])
       lower.push([c+39,d-3],[x-40,y+35],[x+6,y+14])
     }
   }else{
     upper.push([a+h*.31,b+rise*(up?.85:.29)],[x-(up?32:22),y-(up?4:5)],[x,y-13])
     lower.push([c+58,d+(up?64:swing?23:8)],[x-24,y+(up?31:swing?42:35)],[x+7,y+14])
   }
   const at=(i,t)=>upper[i].map((v,k)=>+(v+(lower[i][k]-v)*t).toFixed(2)).join(' ')
   const body=P('M'+at(0,0)+'C'+at(1,0)+' '+at(2,0)+' '+at(3,0)+'Q'+(x+18)+' '+(y-8)+' '+at(3,1)+'C'+at(2,1)+' '+at(1,1)+' '+at(0,1)+'Z')
   const under=F('M'+at(0,.55)+'C'+at(1,.65)+' '+at(2,.58)+' '+at(3,.41)+'C'+at(2,.91)+' '+at(1,.92)+' '+at(0,.91)+'Z',silk)
   const hem=F('M'+at(0,.2)+'C'+at(1,.15)+' '+at(2,.22)+' '+at(3,.27)+'C'+at(2,.31)+' '+at(1,.23)+' '+at(0,.21)+'Z',trim)
   let crease=''
   if(swing&&near){
     const m=x-.67*h-15*tuck,n=y-14+3*tuck
     crease=F(`M${m-12} ${n-1} Q${m+3} ${n+2} ${m+14} ${n+11} Q${m+4} ${n+6} ${m-1} ${n+6} Q${m+6} ${n+12} ${m+6} ${n+18} Q${m-1} ${n+7} ${m-12} ${n-1} Z`,ink)
   }
   const arm=body+under+hem+crease
   return '<g data-sleeve08="'+j+'" data-bell05="silk">'+inner+arm+'</g>'
 }
 const [contour,shadow,creases]=gloves08[j]
 const contact=[
  'M-17 -43Q-15 -18 -3 -7Q-9 -21 -17 -43ZM-3 -7L7 3L0 -8Z',
  'M-6 -29Q-5 -9 3 -3L0 -12ZM4 -6L13 3L11 -1Z',
  'M-17 -34Q-15 -28 1 -29Q-8 -24 -17 -34ZM-8 -16Q-6 -9 10 -11Q-5 -6 -8 -16Z',
  'M-36 -30Q-34 -22 -17 -31Q-29 -24 -36 -30ZM-26 -16Q-23 -11 -7 -18Q-22 -8 -26 -16Z',
  'M-27 -8Q-16 -15 -15 -27Q-14 -12 -27 -8ZM-8 -5Q2 -9 6 -19Q1 -6 -8 -5Z',
  'M-20 -16Q-18 -22 -6 -31Q-12 -20 -20 -16ZM-4 -10Q-2 -19 11 -19Q3 -19 -4 -10Z'
 ][j]
 const bend=d=>!shift?d:d.replace(/(-?\d+) (-?\d+)/g,(_,u,v)=>(+u-shift*clamp((+u-18)/(a0-16),0,1)*clamp((+v+35)/31,0,1)).toFixed(2)+' '+v)
 const hand=fist22||P(bend(contour),flesh,3.95)+F(bend(shadow+contact),warm)+F(bend(creases),ink)
 const outer=cuff(
  P('M-7 -5 Q16 9 14 49 C14 75 8 94 0 100 Q-14 82 -7 -5Z',silk,2.75)+
  F('M6 17C18 55 7 91 0 96Q11 62 6 17Z',trim)+
  P('M-1 2C-7 -20 -25 -12 -17 11Q-35 10 -24 33Q-38 35 -25 56Q-37 63 -20 78Q-31 93 0 100Q9 85 8 51Q9 15 -1 2Z',white,2.9)+
  F('M-4 9Q-3 40 -15 56Q-10 54 -8 52Q-8 65 -18 77Q-7 71 -3 85Q0 90 0 98Q12 52 -4 9Z',silk)+
  F('M-17 10Q-16 18 -11 18Q-14 19 -19 10ZM-24 33Q-18 37 -17 45Q-17 40 -24 33ZM-25 56Q-17 57 -14 62Q-21 58 -25 56ZM-20 78Q-15 78 -8 82Q-15 81 -20 78Z',trim)
 )
 return '<g data-palm05="'+j+'">'+hand+outer+pearlWing08.rosette(a+2-3*tuck,b+4,14.7-1.1*tuck,5)+'</g>'
}

;
// 鲸鲸脚底为原点、朝右，translate(-228 -470) 后、乘 zoom 前。
// 按 moves 的六拳顺序。第 0、3 格为本手拳缘，第 1 格原画只画残袖，取袖锋。
// 第 2 格以接掌法线取拳缘，反勾和挑升接在拳峰斜面上，避开后侧袖口。
const knuckles08=[
 [[104,-172],[246,-230],[534,-282],[104,-172]],
 [[ 25,-186],[252,-208],[533,-232],[ 25,-186]],
 [[104,-172],[322,-271],[334,-248],[104,-172]],
 [[ 25,-186],[324,-241],[342,-313],[ 25,-186]],
 [[104,-172],[235,-211],[426,-429],[104,-172]],
 [[ 25,-186],[234,-208],[433,-437],[ 25,-186]]
]

;

// 远袖沿右上勾的肘底弧线接回 L[2] 肩根，前手仍压在身前。
moves[4][1][0]=fill13('M255 241Q339 216 418 222L481 92L593 145C524 342 477 345 346 308Q309 302 266 300Z','#0c091e')+
 fill13('M257 247Q339 223 423 229L484 98L585 146C519 334 475 338 345 301Q310 294 266 293Z','#263584')+
 fill13('M323 298C416 319 511 311 562 193Q507 349 350 301Z','#121544')+
 fill13('M402 221Q425 229 410 255Q427 237 427 220Z','#0c091e')
// 鲸鲸躯干的扭矩、残袖和回收笔触分左右，白龙镜向着色，借肩膀接上自己的袖笼。
const hip09=['L','R'].map(side=>[0,1,2,3].map(f=>{
 if(!f||f===3)return 0
 const v=bodies[side][f][0].match(/matrix\(1 ([^ ]+)/)
 if(!v)throw Error('拳击躯干格 '+side+f)
 return Number(v[1])
}))
function slipInk09(art){
 return art.replaceAll('#263584','#dad8f5').replaceAll('#415bf2','#a8a2da').replaceAll('#121544','#8b87ba')
}
function smear09(j,f,h,sx,sy,b){
 const near=j%2,slot=near?'Near':'Far',out=f===3
 const x=out?[-44,9,-44,9,-28,19][j]:sx,y=out?[-85,-80,-85,-83,-104,-103][j]:sy
 const scaleX=clamp((x-h[0]-(out?3:j===2?13:j===3?22:8))/(out?(j===2?115:135):near?197:153),.24,1.18)
 const scaleY=j>=4?clamp(.53+.47*scaleX,.65,1):out?.58+.42*scaleX:clamp((j>=2?.44:.13)+(j>=2?.56:.87)*scaleX,.31,1.03)
 const ink='#0c091e',paper='#fffdf7',silk='#dcd8f6',violet='#9891c5'
 const F=fill13
 let v=''
 if(out){
  const [stroke,white,fold,edge]=[
   ['M5 -3Q-42 -20 -134 -32L-69 -15L-119 -21Q-34 -1 3 2Z','M1 -1L-107 -26L-51 -10L-78 -12Z','M-95 -22L-66 -16L-24 -4Z','M-55 -20L-92 -33L-79 -27ZM-27 4L-76 -4L-61 -4Z'],
   ['M3 -3Q-38 -25 -136 -41L-71 -19L-122 -31Q-21 3 5 3Z','M0 1L-111 -34L-62 -16L-76 -18Z','M-80 -23L-43 -10L-13 -4Z','M-95 -43L-41 -23L-65 -31ZM-23 5L-73 -6L-47 -3Z'],
   ['M3 2C-42 -1 -141 -32 -73 -57C-155 -48 -95 8 3 2Z M-55 6Q-112 -6 -116 -28Q-120 -1 -55 6Z','M-3 0C-68 -7 -110 -31 -85 -45Q-112 -26 -57 -5Z','M-6 -2Q-69 -10 -83 -30Q-78 -11 -6 -2Z',''],
   ['M3 3Q-130 7 -135 -48Q-144 12 3 3Z M-77 12Q-138 5 -139 -30Q-150 3 -77 12Z','M0 1Q-107 3 -122 -31Q-113 7 0 1Z','M-1 -1Q-84 -3 -102 -28Q-91 -1 -1 -1Z','M-14 -6L-80 -14Q-62 -7 -14 -6Z'],
   ['M3 3Q-90 -48 -106 -114Q-105 -42 3 3Z M-26 2Q-114 -31 -129 -96Q-125 -26 -26 2Z','M-1 0Q-70 -31 -83 -86Q-81 -38 -1 0Z','M-8 -4Q-56 -26 -76 -69Q-70 -29 -8 -4Z',''],
   ['M4 2C-52 -12 -109 -54 -132 -127C-126 -59 -62 -6 4 2Z M-47 2Q-135 -31 -140 -82Q-143 -28 -47 2Z','M-6 -1Q-91 -33 -101 -102Q-101 -42 -6 -1Z','M-14 -7Q-81 -39 -94 -86Q-85 -35 -14 -7Z','']
  ][j]
  v=F(stroke,ink)+F(white,paper)+F(fold,silk)+F(edge,ink)
  if(j===5)v=g('rotate(-17)',v)
 }else{
  const [stroke,white,fold,deep,rake]=[
   ['M5 -15L-150 -70L-105 -42L-146 -47L-97 -21L-150 -17L-64 22L6 16Q18 1 5 -15Z','M5 -12L-126 -58L-86 -32L-122 -40L-80 -17L-128 -14L-64 19L5 12Q13 1 5 -12Z','M1 4L-79 -16L-119 -13L-64 19L5 12Z M-107 -49L-53 -20L-89 -33Z','M-116 -12L-79 4L-43 7Z','M-95 -58L-141 -82L-128 -73ZM-44 24L-111 17L-93 21Z'],
   ['M8 -8Q-71 -10 -192 -53L-133 -25L-184 -32L-119 -9L-192 -6L-103 24Q-44 25 9 17Q23 1 8 -11Z','M7 -5Q-71 -7 -166 -44L-112 -20L-146 -23L-94 -5L-172 -4L-102 20Q-44 22 8 14Q18 0 7 -8Z','M12 5Q-37 12 -100 -5L-159 -3L-103 20Q-14 22 10 12Z M-127 -31L-113 -24L-85 -20Z','M-154 -2L-111 11L-64 14Z','M-121 -49L-160 -62L-149 -56ZM-114 29L-169 21L-144 26Z'],
   ['M8 -17C-65 -109 -195 -43 -87 24C-128 -23 -85 -36 -43 -16L-94 -16Q-65 14 3 16Q21 1 8 -17Z','M5 -15Q-47 -77 -102 -45Q-68 -53 -45 -33L-76 -38Q-39 -20 -27 -7L-78 -12Q-53 10 2 12Q16 0 5 -15Z','M-40 -37L-77 -43Q-40 -20 -26 -7L-76 -12Q-49 10 2 12L8 0Q-21 -10 -40 -37Z','M-72 -10Q-46 7 -19 5L-42 1Z','M-48 -68Q-130 -92 -141 -20Q-122 -81 -48 -68Z M-84 31Q-131 10 -143 -21Q-131 22 -84 31Z'],
   ['M7 -11Q-29 -5 -79 -16L-60 -4Q-148 1 -172 -69C-190 -24 -134 55 8 18Q23 2 7 -11Z','M5 -8Q-31 -2 -69 -10L-51 0Q-125 9 -159 -34C-130 38 -39 25 8 15Q18 1 5 -8Z','M-129 -3Q-87 21 -26 8L-42 13Q-3 9 12 6L7 15Q-64 34 -103 14Z','M-129 -4Q-101 17 -58 15L-93 11Z','M-39 33Q-142 50 -184 -46Q-157 45 -39 33Z M-122 -21Q-150 -39 -148 -62Q-151 -36 -122 -21Z M-35 -6L-20 5L-27 -4Z'],
   ['M5 -16L-39 -24L-60 -83L-61 -57L-122 -162L-104 -86L-145 -134Q-116 -37 -56 24L3 14Q24 -3 5 -16Z','M3 -13L-42 -20L-56 -60L-58 -41L-113 -139L-97 -73L-136 -118Q-109 -33 -55 20L2 10Q19 -2 3 -13Z','M-113 -139L-97 -73L-136 -118Q-105 -43 -55 20L2 10Q-67 -3 -113 -139Z','M-94 -67L-106 -88Q-88 -34 -51 0Z','M-72 27Q-131 -22 -149 -85Q-133 -13 -72 27Z M-82 -110L-98 -163L-94 -136Z'],
   ['M9 -10Q-44 -8 -78 -19L-123 -99L-116 -61L-165 -158L-143 -79L-185 -133Q-158 -38 -102 25Q-46 21 7 17Q28 4 9 -10Z','M7 -7Q-42 -5 -80 -16L-115 -78L-111 -44L-156 -131L-138 -68L-174 -116Q-152 -39 -101 21L8 13Q21 5 7 -7Z','M-156 -131L-138 -68L-174 -116Q-152 -39 -101 21L8 13L11 8L-92 8Q-134 -60 -156 -131Z','M-136 -64L-151 -80Q-127 -26 -96 1Z','M-104 36Q-158 -1 -191 -84Q-164 5 -104 36Z M-112 -92L-139 -154L-131 -124ZM-78 -14L-65 -3L-70 -11Z']
  ][j]
  v=F(stroke,ink)+F(white,paper)+F(fold,silk)+F(deep,violet)+F(rake,ink)
 }
 return '<g data-smear09="'+j+'-'+f+'" data-part="arm'+slot+'" data-silk05="'+(out?'out':'in')+'">'+tr(x,y,g(`scale(${scaleX} ${scaleY})`,v))+'</g>'
}

