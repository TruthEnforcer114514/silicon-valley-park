const leadCostume05=(()=>{
 const line='#0c091e',paper='#fffcf5',gold='#ffcf62'
 const P=(d,c,w=2.85)=>edge13(d,c,line,w),I=fill13,L=limb13,E=oval13
 const swing=(x,y,a,p)=>turn12(x,y,a,p)
 const round=a=>Math.round(10*a)/10
 // 裙角并不绕轴整体旋转。肩线要先走，领结和裙侧要在收势时反向回弹。
 // 三列为侧移、收短、领口饰物偏角，正值指向画面右侧。
 const still=[0,0,0]
 const cues={
  rest:still,walkA:[4,1,-12],walkB:[1,0,-4],walkC:[-3,1,10],walkD:[-1,0,3],
  guard:[-2,1,5],gasp:[-5,1,13],wind:[-7,2,21],coil:[5,9,-9],
  fistA:[6,2,-16],fistB:[10,3,-26],hitA:[-12,5,35],hitB:[-5,2,14],
  stagger:[-6,3,19],loft:[-10,6,37],fly:[13,8,-37],held:[1,-2,-7],
  flat:[2,7,-32],latch:[-9,8,24],throwA:[-6,2,16],throwB:[8,5,-25],
  enterA:[8,3,-24],enterB:[6,2,-21],enterC:[3,4,-12],enterD:[8,6,-29],enterE:[10,5,-31],enterF:[6,6,-22],
  drawFlare:[-4,1,18],flare:[0,1,0],flareUp:[3,2,-10],
  park0:[4,1,-18],park1:[7,2,-24],park2:[3,0,-12],park3:[-2,0,8],
  park4:[-4,1,14],park5:[-2,2,11],park6:[1,1,-5],park7:[3,0,-13],
  parkWave:[2,0,-7],parkHop:[4,4,-15],parkMad:[-1,2,4],parkBrake:[-8,4,29]
 }
 const street={r:still,d:[2,3,-7],c:[6,7,-16],p:[10,10,-25],l:[5,3,-10],g:[8,4,-26],w:[3,1,-8],h:[-1,1,4],m:[-4,2,9],b:[-6,4,19],a:[-8,2,24],e:[-10,5,29],o:[-2,0,5],u:[-1,1,3],t:[1,-1,-5],v:[4,-2,-15],j:[5,2,-14],k:[-2,1,10],x:[9,4,-27],y:[5,3,-18],z:[1,2,-5],n:[-2,0,9]}
 const actions={
  wind:[[1,0,-4],[-3,2,8],[-6,3,16],[4,6,-10]],
  live:[[8,5,-23],[12,6,-32],[10,6,-30],[6,5,-21]],
  guard:[[-4,2,8],[-8,4,21],[-4,3,12],[2,1,-4]],
  recover:[[2,5,-9],[-5,3,16],[-3,0,8],still],
  break:[[-5,3,14],[-9,4,29],[-6,2,18],[4,7,-12]],
  speed:[[4,7,-14],[9,6,-29],[12,5,-33],[6,3,-17]],
  ring:[[-6,0,18],[1,1,-2],[5,1,-14],[-5,3,15]]
 }
 function shape(mode,face){if(mode.startsWith('hem36_'))return mode.slice(6).split('_').map(Number)
  // 技能谱同样按蓄势、挥出和收身分别牵动衣摆。
  if(mode.startsWith('a05_')){
   const [,,kind,phase,frame]=mode.split('_')
   const row=actions[phase]||actions.recover
   const [dx,dy,r]=row[+frame]||still
   return kind==='dive'||kind==='leg'?[dx,dy+4,r]:kind==='call'?[-dx,dy*.5,-r]:[dx,dy,r]
  }
  if(/^street\d/.test(mode))return cues['park'+(Number(mode.slice(6))%8)]||still
  if(mode.startsWith('street'))return street[mode.slice(6)]||still
  if(mode.startsWith('bo')){
   const parts=/^bo\d+([A-Za-z]+)([0-3])$/.exec(mode)
   if(parts&&actions[parts[1]])return actions[parts[1]][+parts[2]]
  }
  if(mode==='held'&&face>0)return face%2?[5,2,-15]:[-4,1,12]
  return cues[mode]||still
 }
 const store=new Map()

 // 只动小模型的布料。每行是前片横摆、抬起量、垂饰倾角、横向收束、腰下纵向收束。
 // 指尖、头部、招式接触点均由原动作给出。宽幅下摆随膝关节提起，避免鞋底和摆尖交错。
 const cuts07={
  enterA:[5,4,-18,1,.91],enterB:[4,5,-14,.94,.88],enterD:[6,4,-18,1,.91],enterE:[6,5,-20,.94,.88],
  coil:[5,7,-9,.92,.73],flat:[2,7,-32,.74,1,9],latch:[-5,8,21,.78,1,7],fly:[11,7,-32,.89,1,4],
  park1:[6,3,-22,1,.93],park2:[3,3,-12,1,.94],park5:[-3,4,19,1,.93],park6:[1,3,-5,1,.94],
  streetc:[6,6,-16,.97,.84],streetp:[11,6,-25,.89,.81],
  // 河堤，禾苗 托起箱子的四格。最深的屈膝格把围裙叠在两脚之间。
  '26_punch_wind_0':[1,3,-5,1,.9],'26_punch_wind_1':[5,6,12,.93,.68],'26_punch_wind_2':[2,5,14,.96,.86],
  // 栗丸 收腿扑地。沿着朝地的一边折裙，回收第一拍仍留折痕。
  '27_leg_live_0':[10,5,-20,.91,.96],'27_leg_live_1':[13,6,-28,.9,.94],
  '27_leg_live_2':[14,6,-26,.82,.93],'27_leg_live_3':[14,6,-20,.77,.90],
  '27_leg_recover_0':[11,6,-15,.89,.74],'27_leg_recover_1':[1,6,8,.95,.81],
  '28_dive_live_1':[12,5,-31,1,.93],'28_dive_live_2':[11,5,-32,1,.93],
  '28_dive_recover_0':[7,6,-15,.94,.85],'28_dive_recover_1':[2,5,-7,.97,.90]
 }
 function cut07(key,mode,face,small){
   const base=shape(mode,face)
   if(!small)return base
   const id=mode.startsWith('a05_')?mode.slice(4).split('_').slice(0,4).join('_'):mode
   if(cuts07[id])return cuts07[id]
   if(!mode.startsWith('a05_'))return base
   const body=poses12[mode]?.[0]
   if(!body)return base
   const [,y,a]=body
   const [dx,dy,tilt]=base
   if(y>-65&&a<-42)return [Math.max(12,dx),6,tilt,.84,.88]
   if(y>-73)return [Math.max(5,dx),6,tilt,.93,.72]
   if(y>-80)return [Math.max(2,dx),5,tilt,.97,.86]
   if(y>-85)return [dx,Math.max(4,dy),tilt,1,.92]
   return base
 }

 function sew(key,mode,face,variant,small){
  const cat=key==='twinCat',dragon=key==='dragon'
  const [drift,raise,tilt,across=1,fold=1,away=0]=cut07(key,mode,face,small),hash=key+'-'+variant+'-'+[small,across,fold,away].join('_')+'-'+(mode==='flat'||mode==='latch'?'low':/_dive_live_[1-3]_/.test(mode)?'dive':'normal')+'/'+[drift,raise,tilt].join('/')
  if(store.has(hash))return store.get(hash)
  const whale=key==='whale',apricot=key==='apricot'
  const squeezed=mode==='flat'||mode==='latch',dive=/_dive_live_[1-3]_/.test(mode)
  const width=(squeezed?38:cat?48:whale?50:apricot&&!dive?53:48)+Math.max(0,raise-4)*.32
  const y=(cat?66:dragon?71:whale?66:70)-raise
  // 以同一条摆线画所有衣片。向身后的一边稍长，快跑/出手时才掀起对侧。
  function hip(u,off=0){
   const contact=squeezed?18:dive?11:0
   const x=drift*(.68+.32*u*u)+width*u+contact*Math.max(-u,0)**1.45
   const h=y-u*u*((cat?9:dragon?12:whale?8:11)+Math.max(0,drift*u)*.7)+u*1.5
   return [round(x),round(h+off)]
  }
  const pt=(...a)=>hip(...a).join(' ')
  const edge=(a,b,h=0)=>{
   let s=''
   for(let k=0;k<3;k++){
    const p=a+(b-a)*k/3,q=a+(b-a)*(k+1)/3
    s+='Q'+pt((p+q)*.5,h+.17)+' '+pt(q,h)
   }
   return s
  }
  const trim=(a,b,h,c,r)=>L('M'+pt(a,h)+edge(a,b,h),c,r)
  const skirt=(c,h=0,w=1)=>P('M-21 25Q-31 34 '+pt(-w,h)+edge(-w,w,h)+'Q34 35 21 25Z',c,3.25)
  const pleat=(a,b,c)=>I('M'+round(a*19)+' 31L'+pt(a,-2)+'L'+pt(b,-3)+'Z',c)
  const frill=(n,d)=>{
   let s='M'+pt(-1,-4)
   for(let j=0;j<n;j++){
    const a=-1+2*j/n
    s+='Q'+pt(a+1/n,d)+' '+pt(a+2/n,j===n-1?-4:1)
   }
   return P(s+'L'+pt(.88,-7)+edge(.88,-.88,-7)+'Z',paper,3)
  }
  const belt=(c,y,h=9)=>P('M-24 '+y+'Q-2 '+(y+5)+' 23 '+(y-1)+'L23 '+(y+h)+'Q-5 '+(y+h+5)+' -24 '+(y+h-1)+'Z',c,2.6)
  const bodice=(c)=>P('M-20 -3Q-32 0 -28 14L-22 30Q1 35 22 31L27 14Q29 0 19 -4Z',c,3)
  const star=(x,y,r,col)=>swing(x,y,0,g('scale('+r+')',P('M0 -14Q2 -2 13 0Q2 1 0 14Q-2 2 -13 0Q-2 -2 0 -14Z',col,2.7)))
  let body='',collar='',cuff='',shoe='',arm=paper,leg=paper
  if(cat){
   // 三只小猫仍沿用披袖、白领心及四角星，在腰带与裙片上做区分。
   const catLilac=variant===32,catPlum=variant===33,catSky=variant===34
   const plum=catLilac?'#352451':catPlum?'#483269':catSky?'#8360c7':'#513590'
   const dark=catLilac||catPlum?'#211a36':catSky?'#5a4288':'#31205e',pale=catLilac?'#aa71ec':'#ab86ed',aqua=catPlum?'#ffd772':'#6becf5'
   arm=variant?plum:'#55419a';leg=catSky?paper:'#342055'
   const tiers=frill(7,7)+skirt(paper,-1,.95)+skirt(catSky?paper:catPlum?dark:plum,-6,1.035)+
    I('M-20 29L'+pt(-.98,-9)+'L'+pt(-.71,-10)+'L-9 33ZM21 28L'+pt(.96,-9)+'L'+pt(.66,-9)+'L9 31Z',dark)+
    trim(-.91,.91,-11,catPlum?plum:pale,catPlum?5.2:2.65)+P('M-22 22Q-30 33 '+pt(-.93,-15)+'L'+pt(-.52,-20)+'L'+pt(-.4,-15)+'L-6 25Z',dark,2.7)+
    P('M19 22L'+pt(1,-15)+'L'+pt(.65,-18)+'L'+pt(.5,-13)+'L5 24Z',dark,2.7)
   body=tiers+bodice(catSky?paper:dark)+P('M-15 0L-6 30H7L15 -1Z',paper,2.2)+belt(catLilac?'#9464e4':plum,23,8)
   if(catLilac)body+=swing(15,30,tilt*.42,P('M-6 -3Q9 4 19 14L11 13L10 18L-3 5L-10 15L-13 9L-6 -3Z','#9365dd',2.5))
   if(catPlum)body+=P('M-8 32L-4 25H4L8 32L4 39H-4Z',gold,2.15)+I('M-4 32L-2 28H2L4 32L2 36H-2Z',dark)
   if(catSky)body+=swing(2,34,tilt*.65,P('M-1 -3Q-10 -10 -16 -6L-14 6Q-8 6 -4 3L-10 13L-2 10L1 5L6 13L10 11L5 2L14 6L16 -6Q10 -8 -1 -3Z',plum,2.3)+E(0,0,4,4,pale,line,1.9))
   collar=P('M-25 7Q-25 -2 -15 -4L-2 15L11 -5Q24 -4 29 9L19 8L9 22L-1 16L-14 20L-19 8Z',plum,2.8)+
    L('M-18 4L-11 14L-4 12M14 3L6 15',pale,2.2)+swing(-3,18,tilt,star(0,0,1.03,aqua)+star(.1,-.1,.49,paper))
   cuff=P('M-15 -8Q0 -4 15 -8L17 6Q0 10 -17 6Z',paper,2.95)+L('M-13 2Q-1 5 13 2',pale,2.4)
   shoe=P('M-17 2Q-17 -6 -9 -7L-7 -17Q3 -15 11 -18L13 4Q3 9 -17 6Z',paper,3.1)+
    I('M-11 -5Q-2 -9 4 -4L11 -1L-7 -2Z','#d8c8fb')+L('M-14 3Q0 5 11 3',plum,2.7)+L('M-6 -13Q3 -10 10 -13',plum,2.3)
  }else if(dragon){
   const cloud='#e0dbf2',iris='#938aba',jade='#73668f',ice='#d4cbee'
   leg='#e3e3fa'
   const flower=side=>pearlWing08.rosette((squeezed?16:23)*side,29,side<0?7.6:8.3,tilt*.3)
   const tiers=skirt(paper)+pleat(-.7,-.54,cloud)+pleat(.49,.29,cloud)+pleat(.73,.6,cloud)+trim(-.89,.86,-5,cloud,2.7)
   const tails=P('M-20 25Q-31 37 '+pt(-.98,-1)+'L'+pt(-.71,1)+'Q-23 43 -16 24Z',paper,2.35)+
    P('M-17 27Q-11 49 '+pt(.34,-2)+edge(.34,.9,-2)+'Q34 37 20 25Z',paper,2.4)+
    I('M-12 34L'+pt(.21,-9)+'L'+pt(.06,-18)+'L'+pt(.44,-4)+'Z',cloud)+
    L('M-21 30Q3 42 20 32L28 42M10 35L12 46',jade,1.8)+P('M28 39L31 48L26 48Z',cloud,1.6)
   body=tiers+tails+bodice(paper)+I('M22 0L-20 25L-18 29L22 12Z',cloud)+belt(cloud,23,6)+flower(-1)+flower(1)
   collar=P('M-25 5Q-24 -3 -15 -6L-2 8L14 -5Q23 -3 26 5L18 7L-2 20L-18 7Z',paper,2.55)+
    L('M-17 2L-3 15L16 2',iris,2.7)+swing(-3,16,tilt*.61,P('M0 -7L7 0L0 10L-7 0Z',ice,2.3))
   cuff=P('M-13 -6Q0 -1 13 -6L14 7Q0 11 -14 7Z',paper,2.7)+L('M-10 1Q0 5 10 1',iris,3.15)
   shoe=P('M-17 2Q-16 -5 -8 -6L-4 -10Q4 -13 12 -9L14 5Q1 9 -17 6Z',paper,3.1)+
    L('M-13 3Q-5 5 11 3',iris,2.6)+P('M-8 -6L-4 -11L3 -6L-2 -2Z',ice,1.85)
  }else if(whale){
   // 鲸鲸的蓝白围裙与袖口。鲸鱼徽记由背、尾和两枚水滴构成，缩到街道尺寸仍有留白。
   const ocean='#263980',blue='#3b51df',ivory='#fffdf5'
   arm=ocean;leg=ivory
   const bib=P('M-17 -4Q-22 3 -19 23L-26 35H21L18 19L14 -3Z',ivory,2.7)
   const apron=P('M-16 26L'+pt(-.67,-12)+'L'+pt(-.53,-11)+'L'+pt(-.54,-6)+edge(-.54,.68,-6)+'Q17 35 15 26Z',ivory,2.8)
   const mark=I('M-9 4Q-9 -7 -3 -5Q6 4 9 -4L6 -8L11 -6L15 -8L13 -3Q11 9 2 6Q-7 3 -9 4ZM-7 -10L0 -10L-3 -6Z',blue)+E(-5.5,-1.1,1.2,1.2,ivory)
   // 腰带下沿到围裙底边之间放鲸纹。深蹲时按可见高度等比收小，保住尾尖和水滴。
   const size=Math.min(1,Math.max(.59,(y-46)/18))
   body=frill(7,14)+skirt(ocean,0,1.05)+apron+swing(drift*.57-1,Math.max(y-17,(y+33)*.5),-drift*.8,size===1?mark:g('scale('+size+')',mark))+bodice(ocean)+bib+belt(ivory,26,8)
   collar=P('M-14 2L-1 7L11 1L11 14L-1 10L-14 14Z',ocean,2.7)+P('M-6 6L-1 4L3 6V11L-5 11Z',blue,1.9)
   cuff=P('M-13 -5Q0 -3 13 -6Q19 -4 15 2Q19 10 11 9H-11Q-19 9 -15 2Q-19 -4 -13 -5Z',ivory,2.8)
   shoe=P('M-17 5Q-17 -7 -9 -9Q7 -13 13 -6L15 5Q-1 9 -17 6Z',ocean,3.2)+
    P('M-10 -7Q2 -13 11 -6L12 -3H-11Z',ivory,1.9)+E(-7,-6,2.9,2.9,ivory,line,1.7)
  }else{
   const dark='#231c36',orange='#f57a25',vanilla='#fff7e4',shadow='#f2d6b7'
   leg=vanilla;arm=vanilla
   const tiers=frill(6,11)+skirt(vanilla)+pleat(-.54,-.34,shadow)+pleat(.14,.27,shadow)+pleat(.66,.49,shadow)+
    P('M-22 23Q-36 38 '+pt(-1.09,-1)+'L'+pt(-.57,-3)+'Q-15 42 -11 27Z',dark,2.9)+trim(-1,-.6,-7,gold,2.25)+
    P('M11 24L21 25Q39 32 '+pt(1.05,-6)+'L'+pt(.42,-1)+'Q11 43 11 24Z',orange,2.9)+trim(.48,.94,-8,gold,2.45)+swing(24+drift*.74,45-raise,tilt*.32,P('M-3 -3L4 -4L10 9L2 7L-1 13L-6 0Z',dark,2.2)+E(-1,-3,3.5,3.5,gold,line,1.8))
   body=tiers+bodice(vanilla)+belt(dark,20,13)+swing(-1,28,tilt*.2,P('M-6 -1L0 -6L7 0L0 6Z',gold,1.9)+I('M-3 0L0 -3L3 0L0 3Z',orange))
   collar=P('M-26 10Q-27 2 -18 -4L-4 6L12 -5Q26 -1 26 12Q15 19 1 10Q-12 18 -26 10Z',paper,2.65)+
    swing(-3,10,tilt*.6,P('M-15 -3L-2 1L12 -6L14 8L4 6L8 17L-2 11L-12 17L-8 7L-16 10Z',dark,2)+
     P('M0 -10L2 -4L7 -7L6 -2L11 0L5 2L7 8L2 6L0 11L-2 5L-8 8L-6 2L-11 -1L-5 -2L-7 -8L-2 -5Z',orange,1.5)+E(0,0,3.4,3.4,gold))
   cuff=P('M-13 -6Q0 -3 13 -7L14 6Q0 9 -14 6Z',dark,2.65)+L('M-10 1Q0 3 10 1',gold,2.2)
   shoe=P('M-17 4Q-16 -5 -8 -5L5 -11L13 -8L14 5Q1 9 -17 6Z',dark,3.1)+I('M-8 -4L0 1L6 -8L3 -9Z',paper)+L('M-13 3Q-1 5 11 3',gold,2)
  }

  if(across!==1||away!==0||fold!==1){
   // 卧地时受力的一面向上叠，衬裙、前片、侧褶、围裙徽记使用同一条腰线。
   const drape='translate('+away+' '+round(25*(1-fold))+') scale('+across+' '+fold+')'
   body=g(drape,body)
   if(away)collar=g(drape,collar)
  }

  // 袖山跟随肩、肘之间的切线。腕口朝手指方向张开，握物时优先保证手和道具相接。
  function sleeve(base,at,side){
   const [px,py]=at(1),[sx,sy]=at(0),[ux,uy]=at(.23)
   let t=.94,c=at(t)
   while(t>.18&&Math.hypot(c[0]-px,c[1]-py)<15){t-=.04;c=at(t)}
   const a=Math.atan2(c[0]-px,py-c[1])*180/Math.PI
   const d='M'+round(sx)+' '+round(sy)+'L'+round(ux)+' '+round(uy)
   const shade=cat?'#31205e':dragon?'#ced1fa':whale?'#172457':'#f2d6b7'
   const cap=L(d,line,30)+base+L(d,arm,23.8)
   const folds=I('M-9 -15Q-4 -8 9 -11L6 -7L-2 -4Z',shade)
   const flare=cat?P('M-10 -8Q-11 -6 -16 -3L-11 1H9L15 -3Q11 -6 10 -8',arm,2.85):''
   return cap+swing(c[0],c[1],a,flare+folds+cuff)
  }
  function parkSleeve(base,side,fold,sx,sy,ex,ey,px,py){
   const a=Math.hypot(sx-ex,sy-ey),b=Math.hypot(px-ex,py-ey),k=Math.max(.02,Math.min(.98,a/(a+b||1)))
   return sleeve(base,u=>u<k?[sx+(ex-sx)*u/k,sy+(ey-sy)*u/k]:[ex+(px-ex)*(u-k)/(1-k),ey+(py-ey)*(u-k)/(1-k)],side)
  }
  const skin='#ffdab4'
  const hand=P('M-11 -2Q-11 -11 -1 -11Q10 -12 11 -4Q14 8 4 10Q-10 13 -11 -2Z',skin,3)+I('M-9 -4Q-5 -7 -1 -2Q-6 -4 -9 -1Z','#b77360')
  const fist=P('M-15 -6Q-12 -14 0 -13Q13 -13 14 -6L14 6Q11 13 1 13Q-14 13 -15 5Z',skin,3.25)+I('M-13 -6L-2 -5L-13 -3ZM-13 1L-2 2L-13 4Z',line)
  const pieces={
   lead05:true,shoulder05:23,hip05:15,arm,leg,sleeveWidth:21,legWidth:16.5,limbBorder:3,handBorder:3,
   torso:()=>'<g data-dress="'+key+'" data-variant="'+variant+'">'+body+'</g>',accessory:()=>collar,foot:()=>shoe,parkSleeve,
   sleeve:({base,pin,atT,side})=>atT?sleeve(base,atT,side):base+pin(.72,cuff),
   palm:({pose,side})=>g('scale('+(side==='Far'||side===-1?-1:1)+' 1)',/^fist|^wind/.test(pose||'')?fist:hand),
   ankles:(pose,l,r)=>{
    if(pose==='rest')return [[-28,-8,0,-23,-30],[28,-8,0,19,-32]]
    if(!small)return [l,r]
    // 奔跑换腿时后跟从裙背翻出。倒地时绷脚贴地，脚尖不再没入地面。
    if(pose==='flat')return [[68,-24,-69,43,-24],[79,-19,-72,40,-14]]
    if(pose==='enterB')return [[8,-9,5,-18,-28],[33,-24,47,-4,-47]]
    if(pose==='enterE')return [[32,-24,47,-4,-47],[10,-9,5,-17,-29]]
    if(pose==='walkD')return [[10,-9,0,12,-28],[-12,-15,20,-23,-39]]
    if(/^enter[AD]$/.test(pose)){
     const back=[45,-32,45,2,-23],front=[-34,-9,-1,-36,-32]
     return pose==='enterA'?[front,back]:[back,front]
    }
    if(/^a05_28_dive_live_[12]_/.test(pose))return [[43,-31,30,-5,-33],r]
    // 鞋底与世界地线对齐，鞋身和丝袜一起动，不给跑动中的腾空脚附加偏移。
    const plant=v=>{
     if(v[1]<=-11||pose==='loft'||pose==='held')return v
     const heel=round(8.65+Math.max(0,Math.abs(v[2])-6)*.2)
     return v[1]>-heel?[v[0],-heel,...v.slice(2)]:v
    }
    return [plant(l),plant(r)]
   },
   stocking:({base})=>base,
   hem05:u=>hip(Math.max(-1,Math.min(1,u)))
  }
  if(small){
   pieces.fitFeet07=true
   // 侧卧、抱腿冲刺时大腿起点收回到衣片里，贴地胳膊也跟着下侧肩缝收拢。
   pieces.joint07=(ch,side,arm,pose)=>{
    if(pose==='flat'||pose==='latch'){
     const shoulder=side<0?(pose==='flat'?-6:-10):18
     return putPoint12(ch,arm?shoulder:(pose==='flat'?9:7)+side*7,arm?10:42)
    }
    if(arm)return putPoint12(ch,side*23,10)
    const center=drift*(fold<.9?.41:.2)+away
    return putPoint12(ch,center+side*13*across,25+18*fold)
   }
  }
  if(apricot)pieces.underHem=(pose,id,ch,legs)=>legs
  store.set(hash,pieces)
  return pieces
 }
 return (key,pose,face,S,variant,small)=>({...S,...sew(key,pose,face,variant,small)})
})()

;

