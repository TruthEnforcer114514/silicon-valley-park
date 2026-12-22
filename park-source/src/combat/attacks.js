// 乐园05 · 敌方攻击演出。图内朝左，鞋底 0。世界位移、判定、飞牌和信号弹都留给原引擎。
// 每行依次是放低重心、蓄力极限、出手、随势、回正前的停顿。
// 格内依次是肩心 x/y、腰线角、头角、远手 x/y、近手 x/y、两脚距中心的距离。
const renderEnemy05=(()=>{
 const cells={
  // 拳。插头向后拉，壳从头顶扣下，包子迎面挡球，两联票错拍出手。
  plug:[[0,-95,6,16,-39,-76,50,-55,27],[17,-88,23,26,-49,-71,86,-69,38],[-19,-97,-22,-3,-63,-91,-101,-107,43],[-26,-85,-28,-13,-86,-85,-55,-67,42],[8,-93,12,25,-37,-66,51,-48,32]],
  shell:[[-7,-79,-10,24,-41,-48,6,-42,33],[10,-101,13,-6,-50,-146,58,-166,32],[-17,-96,-19,-9,-80,-100,-94,-142,44],[-26,-65,-31,18,-49,-38,-107,-35,44],[-10,-76,-17,27,-63,-51,-34,-33,36]],
  bun:[[-12,-89,-16,25,-46,-78,-15,-66,27],[1,-92,7,17,-36,-94,28,-83,33],[-15,-94,-17,0,-45,-78,-103,-89,38],[-25,-88,-29,9,-91,-72,-95,-62,43],[-4,-80,-6,30,-42,-57,-8,-55,30]],
  double:[[-4,-94,-5,4,-63,-79,57,-82,29],[12,-98,14,24,-43,-87,75,-122,36],[-16,-88,-18,10,-108,-81,12,-69,40],[-25,-93,-28,-7,-27,-48,-116,-83,40],[-6,-93,-6,18,-61,-93,53,-61,23]],
  box:[[-17,-68,-19,24,-65,-23,-20,-20,36],[-7,-80,-7,19,-40,-49,13,-43,33],[-18,-91,-28,0,-106,-60,-63,-57,41],[-17,-106,-26,-8,-111,-84,-68,-77,34],[-4,-97,-6,2,-48,-72,14,-66,28]],
  cup:[[5,-99,9,16,-22,-71,35,-71,25],[15,-91,21,16,-41,-90,86,-96,38],[-14,-90,-13,6,-66,-80,-97,-85,45],[-25,-98,-19,-14,-36,-69,-93,-131,36],[1,-94,8,24,-21,-65,36,-80,24]],
  ticket:[[-5,-99,0,18,-27,-77,4,-76,25],[6,-85,13,17,-59,-74,55,-66,39],[-18,-92,-21,-2,-105,-85,-28,-55,42],[-24,-93,-26,-4,-42,-61,-105,-92,41],[-2,-91,8,25,-46,-70,39,-70,30]],
  // 扑。弹簧、送球、冲线、反转、短跑、折返、推车和滚筒分别有独立重心与腕线。
  bib:[[-9,-85,-11,14,-30,-71,17,-71,25],[-15,-64,-27,9,-58,-56,46,-47,41],[-28,-76,-43,-3,-86,-84,25,-60,40],[-37,-51,-72,-8,-108,-54,-93,-72,35],[-7,-68,-22,20,-53,-34,26,-36,36]],
  seed:[[-11,-81,-19,19,-51,-55,-13,-49,34],[-24,-64,-35,16,-59,-29,-28,-34,43],[-28,-73,-40,2,-104,-63,-65,-57,43],[-33,-43,-76,1,-105,-26,-78,-16,36],[-7,-65,-22,23,-53,-24,4,-29,38]],
  stub:[[0,-98,2,15,-50,-80,24,-67,22],[7,-82,13,-5,-48,-76,64,-138,31],[-20,-97,-29,-4,-95,-95,38,-132,33],[-39,-59,-62,-14,-107,-51,-94,-87,36],[1,-86,9,4,-35,-66,60,-112,25]],
  flip:[[-5,-97,-1,25,-49,-63,-9,-61,27],[0,-103,0,-11,-68,-97,54,-118,23],[-12,-89,-29,-20,-85,-107,54,-85,35],[-39,-60,-58,-3,-103,-35,-63,-51,39],[-14,-74,-27,28,-59,-32,21,-46,38]],
  sprint:[[-19,-77,-27,3,-35,-51,56,-97,41],[-30,-65,-47,0,-69,-15,-13,-13,47],[-35,-76,-45,2,-108,-74,37,-39,44],[-37,-62,-52,-8,19,-45,-115,-63,44],[-7,-87,-14,16,-45,-74,45,-87,35]],
  straw:[[6,-92,12,26,-34,-67,44,-73,25],[4,-76,9,13,-53,-54,74,-84,42],[-21,-86,-36,7,-87,-82,39,-72,37],[-38,-53,-67,-14,-102,-41,-123,-55,37],[16,-79,23,28,-54,-61,63,-94,36]],
  cart:[[-6,-92,-9,19,-48,-68,-12,-62,27],[-17,-81,-25,13,-72,-55,-42,-54,39],[-28,-79,-35,1,-87,-64,-56,-63,46],[-37,-64,-52,-4,-105,-48,-72,-51,37],[-12,-79,-16,14,-68,-63,-20,-67,33]],
  brush:[[0,-94,8,15,-37,-75,46,-90,22],[17,-86,18,24,-47,-81,76,-123,37],[-21,-95,-34,0,-63,-84,-96,-122,41],[-40,-54,-64,-8,-76,-45,-103,-32,34],[-8,-74,-12,20,-49,-51,-12,-34,38]],
  // 低位抓。手越过靴面，扑空后回收。
  tea:[[3,-95,1,17,-56,-75,49,-70,22],[6,-79,17,31,-41,-85,67,-103,35],[-30,-70,-42,7,-101,-51,-76,-48,35],[-35,-51,-74,4,-102,-48,-91,-31,35],[-2,-79,2,18,-45,-62,39,-53,26]],
  mitt:[[-4,-94,-5,4,-63,-111,59,-115,27],[-9,-74,-16,18,-76,-66,56,-68,38],[-32,-72,-44,-9,-121,-60,-105,-87,44],[-39,-54,-66,8,-122,-45,-93,-26,36],[-19,-69,-20,28,-55,-52,-23,-50,32]],
  fold:[[1,-102,2,-2,-53,-96,15,-84,23],[-9,-79,-16,5,-66,-98,40,-69,31],[-30,-72,-40,-6,-81,-87,-91,-49,32],[-34,-54,-64,3,-104,-48,-69,-31,31],[-4,-104,-8,-6,-63,-112,12,-70,21]],
  tab:[[-7,-89,-5,24,-46,-72,10,-63,23],[3,-87,13,20,-44,-75,42,-51,32],[-28,-74,-36,9,-83,-73,-91,-47,38],[-40,-52,-68,17,-97,-48,-105,-31,34],[-11,-69,-21,28,-58,-31,2,-29,36]],
  cv:[[-10,-94,-14,13,-65,-72,-24,-70,25],[-13,-80,-21,16,-77,-66,-30,-70,31],[-32,-72,-39,7,-102,-65,-61,-62,38],[-40,-50,-71,5,-109,-52,-94,-32,36],[-19,-75,-20,19,-61,-52,-32,-39,29]],
  strap:[[0,-95,6,19,-53,-68,48,-64,24],[19,-84,24,17,-38,-60,79,-94,44],[-28,-71,-40,0,-84,-62,-57,-42,41],[-36,-54,-65,-7,-101,-47,-49,-35,42],[-5,-72,-9,18,-38,-37,6,-32,31]],

  // 卡牌的放手点固定在本地 (-85,-102)，对齐世界坐标发射点。
  memo:[[-7,-93,-10,23,-58,-74,-8,-69,20],[12,-94,20,23,-53,-68,75,-137,34],[-18,-96,-16,-5,-62,-65,-85,-102,41],[-14,-91,-11,-2,-29,-54,-96,-68,36],[-6,-96,-4,19,-49,-77,-15,-65,25]],
  screen:[[0,-100,4,19,-37,-80,17,-79,28],[8,-84,10,26,-10,-69,47,-69,39],[-12,-95,-18,4,-46,-80,-85,-102,38],[-20,-100,-25,-3,33,-58,-98,-134,36],[0,-85,0,22,-25,-56,29,-54,33]],
  label:[[-9,-89,-12,19,-39,-54,-9,-48,32],[19,-94,26,12,-61,-89,81,-65,37],[-18,-95,-24,7,-62,-63,-85,-102,43],[-26,-87,-34,7,-95,-60,-45,-55,43],[6,-90,7,23,-35,-61,-18,-54,24]],
  whistle:[[-1,-102,2,2,-53,-95,45,-68,24],[9,-101,10,0,-67,-94,61,-141,34],[-11,-102,-10,-6,-58,-98,-85,-102,35],[-14,-93,-15,3,-78,-94,-54,-82,40],[-4,-96,2,15,-75,-92,38,-82,30]],
  arc:[[-13,-89,-10,5,-56,-71,-20,-67,33],[4,-88,13,-9,-72,-109,62,-130,37],[-8,-107,-15,-11,-78,-125,-85,-102,29],[-19,-96,-20,-5,-72,-127,-64,-91,31],[-5,-95,-3,22,-33,-72,36,-65,27]],
  // 盾牌。两个腕点锁在同一件物体左右边缘。
  tray:[[-3,-90,-6,24,-94,-59,8,-59,28],[6,-79,6,19,-87,-56,15,-56,40],[-24,-84,-27,6,-125,-54,-23,-54,43],[-29,-78,-33,4,-135,-47,-33,-47,48],[-4,-81,-5,23,-96,-51,6,-51,34]],
  job:[[4,-96,6,18,-89,-73,17,-73,26],[12,-89,12,4,-77,-62,29,-62,37],[-17,-90,-17,4,-124,-58,-18,-58,44],[-24,-88,-27,0,-136,-60,-30,-60,40],[2,-94,8,15,-91,-68,15,-68,24]],
  parcel:[[-5,-88,-4,20,-78,-62,10,-62,28],[10,-78,14,21,-64,-54,24,-54,40],[-21,-94,-24,-5,-116,-56,-28,-56,42],[-29,-87,-29,1,-126,-54,-38,-54,39],[2,-82,-1,22,-77,-57,11,-57,33]],
  stack:[[-15,-82,-16,20,-112,-43,-22,-43,33],[10,-95,9,-6,-83,-47,7,-47,31],[-18,-91,-18,7,-118,-48,-28,-48,41],[-30,-85,-25,-10,-129,-47,-39,-47,45],[-7,-97,2,-4,-93,-51,-3,-51,29]],
  // 呼叫。信号升起沿用主程序的枪口，两手分别管道具和发射。
  wire:[[-8,-89,-11,26,-51,-61,0,-55,26],[-6,-98,-12,8,-80,-71,49,-141,39],[3,-104,9,-5,-63,-78,44,-156,37],[10,-95,17,12,-59,-66,69,-116,36],[-6,-85,-15,27,-54,-66,25,-57,32]],
  bell:[[-12,-76,-17,22,-66,-41,-3,-45,38],[5,-92,4,-1,-61,-73,49,-141,35],[-3,-100,-5,0,-78,-74,44,-156,36],[-15,-87,-13,16,-84,-49,61,-104,42],[-7,-79,-8,28,-62,-47,-13,-45,34]],
  book:[[-5,-95,-7,19,-52,-78,15,-70,27],[6,-100,9,15,-62,-91,49,-141,30],[0,-100,-3,-6,-73,-87,44,-156,31],[3,-92,8,9,-67,-80,52,-108,32],[-3,-90,-7,23,-41,-69,5,-60,27]]
 }
 const rest=[0,-99,-2,11,-37,-53,31,-49,22]
 const release={
  wire:[[1,-91,9,14,-44,-62,29,-58,28],[16,-81,17,30,-29,-77,69,-75,37],[-20,-96,-26,-6,-51,-79,-105,-113,43],[-29,-88,-29,7,-83,-71,-97,-80,38],[-7,-79,-15,24,-53,-66,41,-47,29]],
  bell:[[-8,-79,-12,21,-55,-60,-12,-36,39],[9,-76,12,20,-49,-72,41,-45,43],[-26,-80,-28,3,-101,-58,-38,-43,49],[-19,-100,-26,-16,-65,-71,-99,-112,38],[-4,-98,-8,-4,-64,-60,49,-67,32]],
  book:[[-1,-95,0,18,-43,-82,18,-76,22],[6,-98,8,2,-57,-94,59,-103,27],[-22,-90,-23,-7,-105,-101,-59,-77,40],[-19,-87,-20,5,-72,-81,-91,-92,36],[1,-93,0,13,-48,-94,39,-66,23]],
  tray:[[-2,-81,-8,24,-49,-47,6,-51,34],[12,-84,19,23,-46,-83,50,-63,39],[-19,-86,-22,-6,-103,-74,-63,-61,44],[-25,-80,-30,11,-95,-81,-93,-72,40],[-9,-78,-6,25,-47,-54,31,-60,32]],
  job:[[3,-97,4,14,-61,-90,34,-83,24],[10,-88,16,12,-63,-67,67,-100,37],[-22,-99,-25,-6,-64,-72,-99,-116,41],[-27,-85,-29,3,-91,-86,-32,-68,43],[-3,-92,4,12,-41,-68,43,-60,31]],
  parcel:[[-8,-89,-13,23,-49,-62,13,-64,29],[-9,-78,-17,12,-46,-59,51,-62,39],[-21,-86,-22,-1,-105,-78,-19,-68,38],[-22,-100,-25,-3,-34,-77,-94,-110,42],[-4,-87,-9,14,-54,-69,16,-61,33]],
  stack:[[0,-87,1,20,-45,-77,35,-58,36],[6,-92,10,8,-31,-91,65,-116,32],[-24,-93,-25,13,-102,-94,-66,-99,39],[-24,-78,-33,16,-68,-60,-94,-68,43],[-9,-77,-13,25,-62,-46,33,-49,33]]
 }
 const ink=dark12,paper='#fffbde',red='#ef574e',gold='#ffcc53',navy='#27496c',teal='#49afa7',dark='#713e39'
 const P=(d,c,w=2.65)=>edge13(d,c,ink,w),F=fill13,L=limb13
 const circle=(x,y,r,c,w=2.5)=>oval13(x,y,r,r,c,ink,w)
 const at=(x,y,r,s,z=1)=>g('translate('+x+' '+y+') rotate('+r+') scale('+z+')',s)
 const n=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 const num=(s,x,y,z,c=ink)=>'<text x="'+x+'" y="'+y+'" font-family="Consolas,Microsoft YaHei,sans-serif" font-size="'+z+'" fill="'+c+'" text-anchor="middle" stroke="none" font-weight="900">'+s+'</text>'
 const mix=(a,b,t)=>a.map((x,i)=>Math.round(x*(1-t)+b[i]*t))
 function frame(table,phase,i,prop){
  const [a,b,c,d,e]=table
  if(phase==='wind')return [mix(rest,a,.5),a,mix(a,b,.72),b][i]
  if(phase==='live'){
   if(prop==='ticket')return [c,d,[...c.slice(0,4),-90,-97,-57,-64,38],d][i]
   if(prop==='double')return [c,mix(c,d,.25),d,mix(d,e,.22)][i]
   return [c,mix(c,d,.33),mix(c,d,.84),d][i]
  }
  return [mix(d,e,.53),e,mix(e,rest,.6),rest][i]
 }
 const bookCache=new Map()
 function assemble(q,p,phase,i,face){
   const wind=phase==='wind',live=phase==='live',out=phase==='recover'
   const mode=q.kind||p.role,prop=p.prop,skin=p.outfit
   const empty=mode==='punch'&&p.role!=='punch'
   const table=empty?(release[prop]||cells[prop]):cells[prop]
   if(!table)return agentView13(q,'rest',face)
   const id=p.id,apricot=skin==='apricot',k=p.ink
   const key=['a05',id,mode,phase,i,face].join('_')
   const sig=key+'_'+q.id+'_'+q.look+'_'+(q.t>=1470)+'_'+(q.t>=340)
   if(bookCache.has(sig))return bookCache.get(sig)
   let [sx,sy,a,b,fx,fy,nx,ny,w]=frame(table,phase,i,prop)
   if(out&&i===0){
    if(prop==='plug'){fx=-75;fy=-61}
    if(prop==='cup'){nx=-75;ny=-69}
    if(prop==='stub'){nx=2;ny=-135}
    if(prop==='ticket'){nx=-8;ny=-65}
    if(prop==='double'){nx=6;ny=-63}
    if(prop==='screen'){nx=-17;ny=-48;fx=31;fy=-48}
    if(prop==='straw'){nx=29;ny=-74}
   }
   if(!empty&&prop==='stack'){
     if(wind&&i===0||out&&i>=2){fx=-89;fy=-43;nx=1;ny=-43}
   }
   if(live&&prop==='sprint'){
    if(i===1){fx=-45;fy=-55}
    if(i===2){fx=1;fy=-40;nx=-93;ny=-55}
   }
   const low=live&&mode==='leg',flight=live&&(mode==='dive'||low)
   if(prop==='wire'&&!empty&&wind&&i<2){nx=i===0?30:40;ny=i===0?-54:-66}
   const raised=mode==='call'&&wind&&(prop==='wire'?i>=2:q.t>=340||i>0)
   const near=raised?(q.t>=1470?[44,-156]:[49,-141]):[nx,ny]
   const far=[fx,fy]
   const shoulders=[sx,sy,a],head=[sx+Math.round(a*.31)-6,sy-(mode==='shield'?49:41)+Math.round(Math.abs(a)*.13),b]
   const arm=(v,side)=>{
    const start=putPoint12(shoulders,16*side,10)
    if(side>0&&raised)return [v[0],v[1],87,-94]
    if(side>0&&live&&i<2&&mode==='call')return [v[0],v[1],81,-113]
    const bend=Math.max(2,34-Math.hypot(start[0]-v[0],start[1]-v[1])*.33)
    return [v[0],v[1],Math.round((start[0]+v[0])*.5+side*bend),Math.round((start[1]+v[1])*.5+bend)]
   }
   const move=wind?[0,3,6,9][i]:live?[14,19,13,9][i]:[6,3,1,0][i]
   const crouch=Math.max(0,sy+98)
   const toe=prop==='fold'||prop==='box'?Math.round(Math.max(0,-99-sy)*.6):0
   let left=[-w,-6-toe,-toe*3,-w+3-crouch*.46,-35+crouch*.32]
   let right=[w,-6-toe,toe*3,w*.59,-32+crouch*.28]
   if(flight){
    const high=low?18:0,climb=[.3,1,.84,.23][i]
    const spin=prop==='sprint'||prop==='cart'||prop==='straw'
    left=spin?[22,-15-high-27*climb,35,-17,-30-high]:[61,-14-high-25*climb,33,24,-20-high]
    right=spin?[71,-12-high-20*climb,43,36,-24-high]:[83,-17-high-42*climb,57,51,-19-high]
    if(prop==='flip')left=[33,-37-45*climb,72,-3,-28]
    if(prop==='seed'||prop==='cv')right=[68,-15-high-31*climb,62,44,-5-high]
    if(prop==='sprint')right=[78,-21-32*climb,59,29,-19]
    if(prop==='bib')left=[42,-48-42*climb,53,46,-34]
    if(prop==='brush')right=[71,-43-42*climb,71,49,-24]
    if(prop==='tab'||prop==='mitt')left=[42,-22-high-28*climb,59,31,-13-high]
   }else if(live&&['punch','shield','card'].includes(mode)){
    right=[w,-6-move*.26,move*.92,w*.64,-31]
   }
   // 注册专用姿势，普通步行、受击和倒地的骨架不变。
   poses12[key]=[shoulders,head,left,right,arm(far,-1),arm(near,1)]
   const base=wardrobe13[skin],S={...base}
   if(apricot){
    const cut=wind?'wind':live?'fistB':i===3?'rest':'gasp'
    S.underHem=(_,n,ch,legs)=>base.underHem(cut,n,ch,legs)
    S.torso=info=>base.torso({...info,pose:cut})
    S.accessory=info=>base.accessory({...info,pose:cut})
    S.stocking=null
   }else if(typeof parkUniform04!=='undefined'){
    const cloth=parkUniform04.suit(key,face,[flight?-26:-32-move*.2,flight?42:52-move*.3,34+move*.3,53-move*.35,a*.1,-a*.75])
    S.torso=()=>cloth.uniform;S.accessory=()=>cloth.collar
   }

   const projectile=pullCard=>typeof projectile05==='function'?projectile05({owner05:p.id})||pullCard:pullCard
   const t=move/19,v=i/3
   const put=(x,y,r,s,z=1)=>at(x,y,r,s,z)
   const label=(s,x=0,y=6,z=16,c=ink)=>g('translate('+x+' '+y+') scale('+(-q.look||1)+' 1)',num(s,0,0,z,c))
   const card=(s,c=paper)=>P('M-25 -14H24V6L16 15H-25Z',c)+F('M16 15V6H24Z',red)+label(s)
   const dot=(x,y,c=gold)=>circle(x,y,3.5,c,1.5)
   const glint=P('M0 -15Q2 -3 12 0Q2 3 0 15Q-3 3 -12 0Q-2 -3 0 -15Z',paper,1.5)
   const bun=P('M-6 -16L-10 -25L-2 -22L4 -28L7 -19C37 -6 23 18 0 17C-24 18 -31 -6 -6 -16Z',paper)+
     F('M-19 2Q-3 14 18 3Q4 23 -19 2Z','#efa85b')+L('M-6 -13L-12 -7M0 -13V-8M7 -12L12 -7','#ad643d',2)
   const egg=P('M-10 4Q-9 -8 -3 -13Q7 -18 10 3Q11 14 0 14Q-10 13 -10 4Z',paper)+F('M-9 2Q0 14 8 5Q-1 20 -9 2Z',gold)
   const wrap=(c='#d28b50',stamp='')=>P('M-36 -24H35V25H-36Z',c)+P('M-36 -24L-23 -31H46L35 -24Z','#ffdd90')+P('M35 -24L46 -31V17L35 25Z','#964b3f')+F('M-6 -23L6 -30H18L7 -23V-10L2 -14L-6 -10Z','#ffe7aa')+(stamp?label(stamp,-1,14,17,dark):'')
   const mail=P('M-28 -18H28V19H-28Z',paper)+L('M-25 -14L0 2L25 -14M-24 15L-5 0M24 15L5 0',dark,2.5)+circle(23,-16,7,red,2)
   const drink=P('M-12 -28H12L10 4H-10Z','#dc8b53')+P('M-15 -33H15V-26H-15Z',paper)+L('M-2 -34L-5 -45',ink,5)+L('M-2 -34L-5 -45',red,2.5)+F('M-8 -9H8V-6H-8Z',dark)
   const paw=P('M-13 6Q-21 -3 -16 -11Q-25 -24 -15 -25Q-11 -36 -4 -29Q3 -34 8 -27Q19 -28 15 -12Q27 -10 13 2Q5 12 -13 6Z',paper)+oval13(-1,-8,8,6,pink(),ink,1.2)+n(3,j=>circle(j*8-9,-19+(j===1?-4:0),3,pink(),1.1))
   function pink(){return '#ff948f'}
   const page=P('M-32 -19Q-13 -26 0 -16Q16 -26 32 -19V20Q10 13 0 21Q-18 14 -32 20Z',paper)+L('M0 -14V18',dark,2)+L('M-25 -9L-7 -8M-25 -3L-10 -2M7 -9L26 -10M7 -3L20 -4','#9c6956',1.5)
   let back='',top='',front=''
   const hand=(side,s,ox=0,oy=0,r=0,z=1)=>{const h=side<0?far:near;top+=put(h[0]+ox,h[1]+oy,r,s,z)}
   const between=(s,r=0,z=1,dx=0,dy=0)=>{top+=put((fx+near[0])*.5+dx,(fy+near[1])*.5+dy,r,s,z)}
   const streak=(x,y,l,angle=0,c=k)=>put(x,y,angle,F('M0 0Q'+l*.35+' -6 '+l+' 0Q'+l*.5+' 0 0 3Z',c)+F('M11 8L'+l*.8+' 8L19 11Z',paper))
   const pull=wind&&i===3
   const early=live&&i<3
   const rhythm=[0,1,-1,0][i]
   // 前摇的道具绑定腕点，发射时实体由 shots / flare12 接手，不生成第二发。
   if(!empty)switch(prop){
    case 'plug':{
     const lead='M'+nx+' '+ny+' Q'+(40-70*t)+' -13 48 -28T104 -10'
     back+=L(lead,ink,5.4)+L(lead,k,2.3)
     hand(1,P('M-15 -10H8V10H-15Z',k)+L('M-15 -6H-23M-15 5H-23',ink,4),-8,0,-8+14*rhythm)
     if(wind||out&&i<3)hand(-1,card(pull?'100%':'99%','#263b54').replace('fill="'+ink+'"','fill="'+k+'"'),-8,-12,-11)
     break
    }
    case 'shell':{
     const cap=P('M-31 7Q-28 -24 -1 -25Q28 -23 32 7L24 4L15 13L6 6L-3 15L-13 6L-25 12Z',paper)+F('M-27 -4Q-21 -18 -5 -21L-13 -13L-7 -13L-24 1Z','#ffc96a')+L('M2 -24L-5 -15L3 -12L1 -6',dark,2)
     if(wind&&i<2||out)between(cap,8+rhythm*11,.95,0,-12)
     else hand(1,cap,-8,-14,live?19-22*v:-19,1.03)
     break
    }
    case 'bun':
     hand(1,bun,-12,-12,live?-36+56*v:4)
     if(live&&i>0||out&&i<2)hand(1,F('M-8 -4L1 -6L-5 1L7 4L-8 9Z','#be3439')+circle(-11,10,3,red,0),-14,-9)
     break
    case 'double':case 'stub':case 'fold':
     if(prop!=='stub')hand(-1,card('001'),-16,-13,-16+24*t,.92)
     if(prop!=='fold')hand(1,card('001'),live&&prop==='double'?-13:8,-14,wind?20-34*v:9+16*rhythm,.92)
     if(prop==='fold'&&wind)hand(1,P('M-8 -13L20 -17L0 3Z',gold),0,-2)
     break
    case 'ticket':
     if(wind&&i<2)between(P('M-33 -11H33V13H-33Z',paper)+L('M0 -9V10',red,2)+label('II',-15,5,13,dark)+label('II',14,5,13,dark),-9)
     else{
      hand(-1,card('I'),-12,-9,-11,.72)
      hand(1,card('II'),-6,-13,17,.72)
      if(!wind)top+=put(out?87-38*v:50+36*v,out?-130+107*v:-132-24*Math.sin(Math.PI*v),out?312+133*v:36+v*270,card('III',gold),.76)
     }
     break
    case 'box':between(wrap('#ea9548','↑'),-8+13*t,.68,-1,-9);break
    case 'cup':
     hand(1,P('M-16 -34H16Q14 -13 3 -11V0H-3V-11Q-15 -15 -16 -34Z',gold)+L('M-15 -30C-32 -37 -25 -15 -11 -20M15 -30C29 -37 27 -16 11 -20',ink,3)+F('M-12 -30H-7L-5 -20Z',paper),-6,-3,wind?-18:live?38-67*v:-8)
     if(pull||out&&i===1)hand(1,glint,-18,-42,10,.75)
     break
    case 'bib':case 'straw':
     top+=put(sx+9,sy+25,-10+a,card('07',paper),.66)
     if(prop==='straw')hand(1,L('M0 0L-8 -27L-18 -31',ink,7)+L('M0 0L-8 -27L-18 -31',red,3),0,0,-8+34*rhythm)
     else if(wind)back+=put(19,-12,0,L('M-6 0L15 -5L-5 -10L19 -15L-4 -20L10 -25',ink,4.5)+L('M-6 0L15 -5L-5 -10L19 -15L-4 -20L10 -25',gold,2))
     break
    case 'seed':
     if(wind)between(bun,-20+36*rhythm,.89,0,-6)
     if(early)top+=put(-111-16*i,-55-28*Math.sin(i*.8),-77*i,bun,.78)
     break
    case 'flip':
     top+=put(fx-(live?32:2),wind?fy-14:live?-120+106*v:-14,wind?15-161*v:178+12*rhythm,P('M-38 -5H39L31 5H-33Z','#92c1d5')+L('M-29 -1H23',paper,2))
     break
    case 'sprint':
     hand(-1,mail,live&&i<2?-15:-5,live?6:-12,30*rhythm,.58)
     if(live)back+=streak(42,-25,85,-12)+streak(57,-65,77,-4)
     break
    case 'cart':{
     const tx=out?-79-44*v:(fx+nx)*.5,ty=out?-53:(fy+ny)*.5
     back+=put(tx,0,0,L('M-3 '+ty+'L-12 -18H-58',ink,8)+L('M-3 '+ty+'L-12 -18H-58',teal,4)+circle(-15,-8,7,navy)+circle(-51,-8,7,navy)+put(-42,-36,0,wrap('#e6a151','↑'),.62))
     top+=put(tx,ty,0,L('M-22 0H22',ink,10)+L('M-21 0H21',k,4))
     break
    }
    case 'brush':
     hand(1,L('M0 0L-12 -13L-11 -28H-4',ink,4)+P('M-37 -35H-2V-21H-37Z',k)+F('M-36 -26H-8V-22H-36Z','#9550b5'),-2,0,live?-65+83*v:-9)
     if(live||out&&i<3)back+=put(out?-114+20*v:nx-29,out?-29:ny-17,out?6:-13+29*v,F('M-7 -8Q25 -31 87 -18L57 -9L112 -11Q76 22 -6 7Z',k))
     break
    case 'tea':
     if(wind){hand(-1,drink,-10,-1,-9+rhythm*12);hand(1,drink,9,-2,17-11*rhythm)}
     if(live)back+=put(43+40*v,-83-24*Math.sin(v*Math.PI),-65-72*v,drink)+put(80+27*v,-74+21*v,42+95*v,drink)
     if(out&&i<3)back+=put(50,-25,22,egg)
     break
    case 'mitt':hand(1,paw,-3,0,live?-53:-16);hand(-1,paw,-5,1,wind?20:-33);break
    case 'tab':
     if(wind)hand(-1,card('Tab',paper),-17,-9,-9,.91)
     if(!out)top+=n(3,j=>j>i&&wind?'':put(-68-j*26,-33-(j%2)*14,0,'<path d="M-9 5Q-8 -13 0 -13Q8 -11 10 5Q10 15 0 15Q-10 13 -9 5Z" fill="none" stroke="'+k+'" stroke-width="3" stroke-dasharray="5 4"/>'))
     break
    case 'cv':
     if(wind)between(mail,8-15*v)
     else if(live||i<2)top+=put(-121-13*v,-51+24*v,-14-46*v,mail,.74)
     break
    case 'strap':{
     const cord='M'+fx+' '+fy+'Q'+(24-93*t)+' '+Math.min(-6,fy+71)+' '+nx+' '+ny
     top+=L(cord,ink,8)+L(cord,k,4.2)
     if(out)top+=put(0,-22,9,oval13(0,0,28,6,'none',dark,5)+oval13(0,0,28,6,'none',k,2.5))
     break
    }
    case 'tray':{
     const rim=P('M-51 -22L-42 -32H42L51 -22V22L42 31H-42L-51 22Z','#c2e2e4')+P('M-44 -20L-39 -25H39L44 -20V20L39 25H-39L-44 20Z','#8cabbf',1.75)
     const dents=n(6,j=>put(-28+(j%3)*28,(j<3?-1:1)*12,0,oval13(0,0,11,10,'#7192ad',navy,1.6)+L('M-6 5Q0 10 6 5',paper,2.2)))
     between(rim+dents,-5+6*t)
     if(pull||live&&i===2)hand(-1,glint,9,-25,9,.84)
     if(out&&i<3)between(circle(-6,-11,1.7,ink,.5)+circle(6,-11,1.7,ink,.5)+L('M-3 -6Q0 -4 3 -6',ink,1.4),-5+6*t)
     break
    }
    case 'job':
     between(P('M-53 -27H46L53 -20V27H-53Z','#148a93')+L('M-45 -19H42L45 -16M-46 17H44','#6bf0d4',3)+label('BOSS出差',0,6,17,paper),-3+5*t)
     break
    case 'parcel':
     between(wrap('#cf8b47')+F('M-34 -5H33V15H-34Z',dark)+n(5,j=>put((j-2)*13,4,0,F('M0 -7L2 -2L7 -2L3 1L5 7L0 4L-5 7L-3 1L-7 -2L-2 -2Z',gold))),3-8*t,1.09)
     break
    case 'stack':
     between(wrap('#e99f4a','↑↑')+put(-23-6*t,-42,-6+10*rhythm-9*t,wrap('#eabb73','!'),.58),-5+9*t,1.08)
     break
    case 'memo':
     hand(-1,P('M-35 -17Q-20 -30 0 -17Q20 -30 35 -17V23Q17 15 0 25Q-21 14 -35 23Z',navy)+page+label('8万',-17,10,12,dark),-18,live?4:-8,-12+6*t)
     if(wind&&i>=2)hand(1,projectile(card('…')),12,-11,21)
     if(live&&i<3)hand(-1,P('M-14 -8Q-10 -33 9 -42L27 -36Q6 -34 -14 -8Z',paper,1.9),-25,7,21*rhythm)
     break
    case 'screen':
     if(wind&&i<3||out&&i<3){
      between(P('M-20 -27H20V29H-20Z',navy)+P('M-15 -21H15V18H-15Z','#9eebef',1.5)+F('M-13 10L-5 -4L0 5L5 -9L15 12Z',k)+dot(1,23,paper),-13+12*v,.94,0,-6)
      if(wind&&i===2)hand(1,glint,-6,-32,-10,.87)
     }else if(pull)hand(1,projectile(card('▨')),11,-9,-18)
     break
    case 'label':
     hand(-1,wrap('#e4a85b'),-12,-2,-7,.59)
     if(pull)hand(1,projectile(card('⤒')),13,-11,17)
     else if(wind||out&&i<2)hand(1,P('M-22 -14H23V13H-22Z',paper)+n(9,j=>L('M'+(j*4-16)+' -9V6',ink,j%3===0?3:1.5)),6,-8,21-14*t)
     break
    case 'whistle':
     hand(-1,circle(-10,-7,10,red)+P('M-16 -13H8V-5H-11Z',red)+circle(-10,-5,3,gold,1.4),-2,-4,-15)
     if(pull)hand(1,projectile(card('Z',k)),9,-14,14)
     else if(wind||out&&i<3)hand(1,card('',gold),15,-11,21-27*v)
     break
    case 'arc':
     if(wind)hand(1,pull?projectile(card('x²')):card('x²'),10,-14,-16+31*v)
     if(live)hand(-1,L('M-5 -8H13M4 -18V0',k,3),-17,-2)
     break
    case 'wire':{
     hand(-1,cableReel03(i),0,0,-5+rhythm*3,1)
     break
    }
    case 'bell':{
     const board=P('M-34 -26H34V26H-34Z','#ffde94')+n(24,j=>(j+Math.floor(j/6))%2?F('M'+(-30+(j%6)*10)+' '+(-20+Math.floor(j/6)*10)+'h10v10h-10Z',dark):'')
     if(wind&&i<2)hand(-1,wrap('#eba052'),6,-4,-6,.86)
     else{
      back+=put(-52,-22,-2,board,.81)
      hand(-1,circle(0,22,5,ink)+P('M-16 18L-11 11Q-12 -4 -4 -6V-14H4V-6Q13 -4 11 11L16 18Z',gold)+L('M-11 12H11',dark,1.8),-8,0,wind?rhythm*43:-13)
     }
     break
    }
    case 'book':
     hand(-1,page+label('III',-17,11,12,dark)+L('M8 3L18 12M18 3L8 12',red,3.2),-13,-8,7*rhythm-5)
     break
   }
   if(mode==='call'){
    if(prop!=='wire')hand(1,P('M-4 13L-5 -29H5L4 13Z',wind?red:navy)+F('M-4 -24H4V-20H-4ZM-4 9H4V12H-4Z',wind?paper:red),0,0,raised||live&&i<2?0:24)
   }
   if(early){
    if(mode==='punch'){
     const [ax,ay]=fx<nx?far:near
     const bias=prop==='shell'||prop==='box'||prop==='cup'
     back+=put(ax,ay,bias?prop==='shell'?-61:43:5+8*rhythm,F('M-9 11Q21 12 64 3L45 12L84 11Q19 29 -9 11Z',k)+F('M5 13L56 14L20 17Z',paper))
    }else if(mode==='dive'||mode==='leg'){
     back+=streak(32,-41,70+12*i,-4)+streak(67,-63,34+6*i,-7,paper)
    }else if(mode==='card'){
     back+=put(-84,-102,8-19*i,F('M0 -9Q29 -30 84 -6Q21 -16 0 -9Z',k)+F('M5 -17L45 -29L28 -19Z',paper))
    }else if(mode==='shield')back+=streak(11,-56,57+6*i,7)
   }
   // 两只手压在道具之前。猫爪本身就是手套，不再叠一层手掌。
   S.palm=info=>{
    const worn=juniorDress02({id05:id,outfit:skin},key,face,base);const knuckle=prop==='mitt'?'':worn?.palm?worn.palm(info):base.palm?base.palm(info):oval13(0,0,8.1,8.2,S.hand,S.line,S.handBorder??2.1)
    if(prop==='wire'&&mode==='call'&&info.side==='Near')return '<g data-signal03=\"20\">'+put(0,0,raised||live&&i<2?12:wind&&i===0?-8:24,P('M-5 12L-5 -36H5L5 12Z','#bb2338')+P('M-5 -33V-36Q0 -41 5 -36V-33Q0 -29 -5 -33Z',paper,2.1)+L('M-2 -28V-12','#fa6071',1.8))+'</g>'+knuckle
    return (info.side==='Far'&&top?tr(-fx,-fy,top):'')+knuckle
   }
   const raw=body12({...q,id05:id,outfit:skin},key,face,S)
   const markup='<g data-outfit="'+skin+'" data-cel="'+key+'" data-enemy-art="'+prop+'">'+back+raw+front+'</g>'
   if(bookCache.size>480)bookCache.clear()
   bookCache.set(sig,markup)
   return markup
 }
 return assemble
})()
function enemyArt05(q,p,phase,f,face=0){const step03=perform03(q,p,phase,f,face);if(step03)return step03;if(p.id===11)return twinCatDraw06({...q,id05:11},phase,f,face);return renderEnemy05(q,p,phase,Math.max(0,Math.min(3,f|0)),face)}

;
// 三位首领的手绘关键姿势。沿用 22 版脸、手脚锚点和 04 制服。
// 原画面向左，脚底为 (0,0)。世界位移、方向、碰撞和招式时间均由战斗层控制。
function bossArt05(q,p,phase,f,face=0){
 if((p.id===35||p.id===11)&&typeof twinCatDraw06==='function')return twinCatDraw06(q,phase,f,face)
 return boPaint05(q,p,phase,f,face)
}
