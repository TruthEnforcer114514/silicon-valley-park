function whip08(z,f,u,v){return whipArtist08.render(z,f,u,v)}
function tip08(z,f,u,v){
 const [x,y]=whipArtist08.contact(z,f)
 return [u+x,v+y]
}
// 腕根固定在裙下，前冲来自卷腕本身。图像和判定共享同一落点。
function wristRoot36(z,f){
 const x=z==='live'?[1,0,0,-2.22,-1.22,-2.2,-1,0][f]:0
 return [x,-45]
}
function range08(r){
 const f=Math.floor(8*r)
 if(f<2||f>5)return 0
 const [at]=tip08('live',f,...wristRoot36('live',f))
 return -at*1.178*scale15
}

function whipInk09(z,f){
 const K=d=>fill13(d,'#0c091e'),P=d=>fill13(d,'#ffe4bc'),A=d=>fill13(d,'#ff8939')
 const i=z==='live'?f:z==='speed'?[0,0,0,8,9,0,0][f]:z==='ring'?(f===9?10:f===7?11:0):0
 switch(i){
 case 2:return K('M-208 -54C-197 -129 -126 -135 -70 -76Q-169 -157 -208 -54ZM-183 -103Q-158 -123 -119 -118Q-161 -118 -183 -103ZM-221 -39Q-217 -79 -198 -89Q-212 -75 -221 -39Z')+
    P('M-201 -72Q-162 -98 -120 -88Q-164 -90 -201 -72ZM-195 -63L-139 -78Q-170 -73 -195 -63Z')+
    A('M-218 -73Q-190 -121 -137 -110Q-188 -115 -218 -73Z')
 case 3:return K('M-240 -27Q-243 -96 -172 -101Q-235 -92 -240 -27ZM-249 -49Q-245 -74 -221 -86Q-241 -73 -249 -49ZM-197 -99Q-169 -101 -124 -83Q-168 -96 -197 -99Z')+
    P('M-220 -61Q-196 -73 -142 -71Q-195 -67 -220 -61ZM-198 -55L-133 -63Q-165 -58 -198 -55Z')
 case 4:return K('M-229 -40Q-231 32 -139 23Q-244 39 -229 -40ZM-225 9Q-211 37 -155 32Q-212 42 -225 9Z')+
    P('M-216 -37L-132 -55Q-166 -43 -216 -37Z')+A('M-237 -35Q-241 21 -186 30Q-239 13 -237 -35Z')
 case 5:return K('M-219 -27Q-219 40 -121 19Q-225 50 -219 -27ZM-197 26Q-163 43 -119 27Q-154 39 -197 26Z')
 case 7:return K('M-172 11Q-141 35 -72 16Q-137 39 -172 11Z')
 case 8:return K('M-208 -42Q-188 -126 -94 -78Q-183 -118 -208 -42ZM-177 -86Q-151 -110 -99 -89Q-149 -106 -177 -86Z')+
    P('M-181 -55L-126 -77Q-154 -63 -181 -55Z')
 case 9:return K('M-235 -19Q-245 -82 -186 -85Q-239 -78 -235 -19ZM-246 -53Q-241 -71 -217 -83Q-238 -68 -246 -53Z')+
    P('M-217 -52L-135 -70Q-176 -57 -217 -52Z')
 case 10:return K('M-203 -28Q-242 -169 -101 -188Q-227 -162 -203 -28ZM-192 -89Q-178 -134 -120 -146Q-177 -122 -192 -89ZM-201 -142Q-186 -177 -138 -188Q-181 -173 -201 -142Z')+
    A('M-208 -106Q-183 -163 -124 -172Q-179 -157 -208 -106Z')+P('M-187 -70L-139 -81Q-156 -74 -187 -70Z')
 case 11:return K('M-107 -165Q-29 -239 62 -182Q-31 -228 -107 -165Z')
 default:return ''
 }
}
function frontWhip05(q){
 if(running05(q))return Math.abs(q.z-y)<=36
 if(q.state!=='live'||q.kind!=='punch'||q.t<45||q.t>=315)return false
 return !apricotBusy05(q)&&Math.abs(q.z-y)<=action05(q,q.kind).depth
}
function flashWhip05(q,r){
 const n=clamp(Math.floor(r*8),2,5),[u,v]=wristRoot36('live',n),sc=1.178*scale15
 const [end,ey]=tip08('live',n,u,v)
 const dist=clamp((x-q.x)*q.look/sc-31,0,-end)
 const py=dist>=-end-6?ey:v+whipArtist08.shoulderHeight05(n,-dist-u)
 fx.push({cx:q.x+q.look*dist*sc,cy:q.z+py*sc,dir:q.look,i:n===3?2:1,
   start:clock,world,grip:false,ghost:false,cosmetic:true,slow:false,target:0,num:n,whip05:true})
}
function whipStar05(f,t,v){
 if(t<0||t>=111||!v)return ''
 const i=t<25?0:t<61?1:2
 const s=v*[.84,1,.84][i],angle=[0,0,14,6,-7,-19][f.num]
 const mark=i===0?'M-29 -7L-9 -10L-5 -29L5 -14L23 -21L14 -5L35 4L12 6L13 27L0 14L-20 30L-12 8L-33 6L-15 -1Z':
  'M-43 -9L-13 -12L-10 -41L3 -16L30 -32L15 -7L44 5L12 7L17 37L1 16L-25 36L-13 11L-43 6L-16 -1Z'
 let a=i<2?edge13(mark,'#ffa62f','#29112e',2.6)+fill13('M-24 -6L-6 -7L-4 -22L3 -11L17 -18L10 -3L24 3L7 5L10 22L0 10L-18 22L-9 4L-22 3L-10 -1Z','#fff3a4')+fill13('M-16 0L-3 -3L0 -15L4 -2L19 1L4 4L0 16L-4 4Z','#fff'):''
 if(i)for(const [j,r] of [-148,-105,-64,-28,7,56,126,164].entries()){
  const dist=(i===1?26:43)+[5,12,18,5,7,13,12,3][j],l=(i===1?1:.6)*[18,20,28,27,32,17,14,19][j],w=i===1?3.25:1.85
  a+=g('rotate('+r+') translate('+dist+' 0)',fill13('M0 0L4 '+-w+'L'+l+' 0L5 '+w+'Z',j%2?'#ffb637':'#fff4ad'))
 }
 return '<g data-whip-hit="'+i+'" transform="translate('+f.cx+' '+f.cy+') scale('+f.dir*s+' '+s+') rotate('+angle+')">'+a+'</g>'
}
;

// 小克 · 单位取角色原画，所有位置以脚底为原点，不使用关节补间。
// 一行一张：腰、裙前、下摆最低点、裙后、书中心与角度、远肘、近肘、翻页。
const pose08={
 idle:[
 [-1,-74,-53,-44,0,-31,53,-43,-26,-68,-9,-51,-61,38,-62,0],
 [-1,-74,-53,-44,0,-31,54,-44,-26,-68,-9,-51,-61,38,-62,0],
 [-1,-75,-52,-45,1,-32,54,-45,-26,-69,-8,-51,-62,38,-63,0],
 [-1,-76,-52,-46,2,-33,54,-45,-25,-70,-7,-50,-63,39,-64,0],
 [-1,-76,-51,-46,2,-33,55,-45,-25,-70,-7,-50,-64,39,-64,0],
 [-1,-75,-52,-45,1,-32,54,-44,-25,-69,-8,-50,-63,39,-63,0],
 [-1,-74,-54,-44,-1,-31,53,-43,-26,-68,-9,-51,-62,38,-62,0],
 [-1,-74,-54,-44,-1,-31,52,-43,-26,-68,-9,-51,-61,38,-62,0]],
 street:[
 [-1,-74,-53,-44,0,-31,53,-43,-26,-68,-9,-51,-61,38,-62,0],
 [0,-72,-53,-43,0,-30,54,-42,-24,-67,-6,-50,-59,39,-60,1],
 [2,-69,-51,-44,1,-29,55,-40,-19,-67,1,-46,-55,41,-55,2],
 [3,-68,-50,-44,3,-28,56,-39,-15,-68,6,-42,-55,44,-54,3],
 [3,-70,-49,-45,5,-30,58,-42,-14,-69,11,-42,-59,45,-56,4],
 [2,-75,-49,-47,5,-33,57,-45,-16,-71,7,-45,-64,44,-61,5],
 [-1,-78,-53,-46,2,-34,55,-48,-21,-73,-1,-47,-65,39,-68,0],
 [-3,-76,-55,-44,-2,-33,54,-48,-26,-71,-12,-52,-62,35,-66,0],
 [-3,-71,-58,-41,-6,-30,51,-45,-29,-66,-14,-55,-57,33,-62,0],
 [-2,-70,-56,-42,-5,-29,51,-43,-28,-63,-11,-54,-56,34,-59,0],
 [-1,-74,-54,-43,-2,-31,52,-43,-27,-67,-9,-52,-60,37,-61,0],
 [-1,-74,-53,-44,0,-31,53,-43,-26,-68,-9,-51,-61,38,-62,0]],
}

// 下摆靠出腕的一侧略提。两只鞋始终贴地，书保留朝内的倾角。
function planted36(z,f){
 const [sx,,,,,hand,lift,angle,flap]=balance36[z][f]
 const bx=-4+hand,by=-67+lift
 const waist=Math.round(sx*.23)-1
 return [waist,-74,-53+flap*.7,-44+flap*.6,flap*.25,-31,53+sx*.5,-43,
  bx,by,angle,bx-34,by+10,38+sx,by+10,0]
}

;
// 小克 抱书移步。3 格探地、12 格交替承重、3 格卸力。角色朝左时前方为负 X。
// 抬起量、腰侧移、头偏、书高、书角、裙摆、后发滞后、前腕位置、后腕位置。
// 触地时每格退 10 个局部单位，和角色前进量相抵。悬空的另一只腕从下向上翻卷。
const port09=[
 [0,0,0,0,-8,0,0,12,12],[2,0,1,1,-7,-1,1,13,13],[7,-1,-1,2,-7,0,1,14,14],
 [12,-2,-2,2,-6,1,2,0,6],[16,-2,-3,1,-6,3,3,1,7],
 [18,-1,-2,0,-7,5,5,2,8],[17,0,-1,-1,-8,6,6,3,9],
 [14,1,0,-2,-9,5,7,4,10],[11,2,1,-1,-10,3,6,5,11],
 [12,2,1,1,-10,0,5,6,0],[15,1,0,2,-9,-2,3,7,1],
 [17,0,-1,1,-8,-3,2,8,2],[17,-1,-2,-1,-7,-2,0,9,3],
 [15,-2,-2,-2,-6,0,0,10,4],[12,-2,-1,0,-6,1,1,11,5],
 [7,-1,0,-2,-8,3,2,15,15],[1,0,2,-1,-10,2,4,16,16],[0,0,1,1,-9,0,5,17,17]]
// 腕掌的承重点、横向顶弧、腕尖回钩。上抬阶段吸盘从侧面翻出。
const soles09=[
 [92,82,72,62,52,42, 37,40,49,64,80,90, 42,57,76,63,51,39],
 [42,52,62,72,82,92, 94,86,73,57,45,40, 40,51,55,63,48,36]
]
const arch09=[12,14,15,13,10,7, 9,14,17,18,16,12, 5,7,10,8,6,4]
const clear09=[0,0,0,0,0,0, 1,7,16,19,13,4, 23,7,0,0,9,24]
const hook09=[5,2,0,0,3,6, 10,16,21,19,12,7, 8,5,3,4,8,6]
function carryArms09(f,air30=false){
 const [lift,sway,,,,,,front,rear]=port09[f]
 let shadows=''
 const P=(d,c,w=2.8)=>edge13(d,c,'#0c091e',w)
 function limb(s,i,far){
  const x=soles09[+(s>0)][i],y=-2-clear09[i],h=hook09[i],a=arch09[i]
  const X=x-(far?9:0),Y=y-(far?1.5:0),ox=(far?10:14)+s*sway,oy=-40-lift
  const mid=ox+(X-ox)*.72+(s>0?6:-1),k=Y-16-a*.72
  const W=far?6:9,reach=far?14:21
  const step=i<6||i===14||i===15
  if(step)shadows+=oval13(s*(X+2),far?-1:0,far?14:17,far?2.8:3.3,far?'#26173528':'#2714383b')
  const tx=X+reach-(h>=12?5:0),ty=Y-5-h
  // 受力面摊开，末端先铲地再卷起。根部的切口完全落在裙下。
  const upper='M'+(ox-W)+' '+oy+'L'+(ox+W)+' '+oy+
   ' C'+(ox+W+6)+' '+(oy+15)+' '+(mid+W)+' '+(k-12)+' '+(X+5)+' '+(Y-14)+
   ' Q'+(X+9)+' '+(Y-8)+' '+(tx-2)+' '+ty
  const tip=h<11?' Q'+(tx+4)+' '+(ty-2)+' '+(tx+1)+' '+(ty+3):
   ' C'+(tx+1)+' '+(ty-10)+' '+(tx-10)+' '+(ty-9)+' '+(tx-10)+' '+(ty-4)+
   ' C'+(tx-16)+' '+(ty-5)+' '+(tx-12)+' '+(ty-15)+' '+(tx-4)+' '+(ty-14)+
   ' C'+(tx+4)+' '+(ty-14)+' '+(tx+7)+' '+(ty-5)+' '+(tx+1)+' '+(ty+3)
  const sole=' Q'+(X+11)+' '+(Y+1)+' '+X+' '+Y+' Q'+(X-9)+' '+Y+' '+(X-13)+' '+(Y-10)
  const lower=' C'+(mid-W-4)+' '+(k+4)+' '+(ox-W-2)+' '+(oy+19)+' '+(ox-W)+' '+oy+'Z'
  const belly='M'+(ox-W+2)+' '+(oy+3)+' Q'+(mid-5)+' '+k+' '+(X-7)+' '+(Y-12)+' Q'+(X-3)+' '+(Y-4)+' '+(X+8)+' '+(Y-4)+' Q'+(X-2)+' '+(Y+2)+' '+(X-12)+' '+(Y-10)+lower
  const outline=upper+tip+sole+lower
  let cups=''
  if(!far&&i!==12&&i!==17){
   const spots=[[X-6,Y-8,2.1],[X+1,Y-4.5,1.72],[X+7,Y-4.4-h*.09,1.32]]
   for(const [u,v,r] of spots)cups+=oval13(u,v,r,r*.78,'#ffdfad','#9e4121',.98)
  }
  return '<g data-part="support" data-plane="'+(far?'rear':'front')+'" data-ground="'+(+step)+'" data-tip="'+(s*X)+'" transform="scale('+s+' 1)">'+
    fill13(outline,far?'#db5925':'#ff8939')+fill13(belly,far?'#f18443':'#ffbd7c')+cups+P(outline,'none',far?2.35:2.8)+'</g>'
 }
 const behind=(s,i)=>limb(s,i<12?(i+6)%12:i,true)
 const body=behind(-1,front)+behind(1,rear)+limb(-1,front,false)+limb(1,rear,false)
 return air30?body:shadows+body
}
// 跟随实际位移，时间减速和受击停顿不会让脚下继续踏步。
function carryStep09(q,travel){
 if(travel>.01){
  const d=q.carryDist09=(q.carryDist09??0)+travel
  const cel=Math.floor(d/(10*1.178*scale15))
  q.carryCel09=cel<3?cel:3+(cel-3)%12
  q.carryAt09=world
 }else if(q.carryDist09){
  q.landing30=q.state==='wind';q.carryDist09=0;q.carryAt09=world
 }
}
function landing09(q){
 // 地图切入战斗时的短距离让位也由腕足撑起，站稳后再进入追击。
 if(q.entry04&&q.state==='ready'&&clock<q.entry04.ms&&Math.hypot(q.entry04.dx,q.entry04.dy)>8){
  return [0,1,2,4,7,9,12,15,16,17][Math.min(9,Math.floor(clock*10/q.entry04.ms))]
 }
 if(q.carryAt09==null)return -1
 if(q.walk&&q.carryDist09)return q.carryCel09
 const age=Math.max(0,world-q.carryAt09)
 return age>=114?-1:15+Math.floor(age/38)
}
;
// 领口、肩领和外袖分别绘制。日芒在外袖上，手臂抬起时袖口随肘，衣领只随肩。
function cape36(z,f=0,port=null){
 const ink='#0c091e',white='#fffdf4',warm='#fff8e9',fold='#f2d6b7',gold='#e4a955',dark='#231c36'
 const P=(d,c,w=2)=>edge13(d,c,ink,w),F=fill13,G=turn12
 const sweep=balance36[z]?.[f]?.[8]??(port?port[5]:0)
 const ray=Array.from({length:10},(_,i)=>G(0,0,i*36,F('M0 -6Q1.64 -5 0 -1.25Q-1.64 -5 0 -6Z','#db6727'))).join('')+oval13(0,0,1.58,1.58,'#db6727')+oval13(0,0,.88,.88,white)
 const panel=side=>{
  const near=side>0,lift=(near ? .23 : -.18)*sweep,tip=38+lift,edge=near?43:42
  // 外袖罩在泡袖上，露出一道向肘弯垂落的金边。日芒随布面转向。
  const outer=P(`M11 9Q18 1 24 3C36 7 38 26 ${edge} ${tip-2}Q${edge+1} ${tip+2} ${edge-2} ${tip+3}Q33 ${tip+1} 19 26L12 14Z`,warm,2.3)+
   F(`M26 7Q23 15 22 21Q25 15 26 7ZM26 6Q35 17 38 ${tip-6}Q38 16 26 6Z`,fold)+
   limb13(`M22 24Q34 ${tip-2} ${edge-1} ${tip-1}`,gold,1.05)+
   '<g data-embroidery="sun">'+G(near?31.65:31.55,21.55+lift*.52,-17+lift,g('scale(.86 .94)',ray))+'</g>'
  // 白色肩领沿锁骨翻过袖山，内缘折进领花下方，外缘盖住袖缝。
  const lapel=P('M-2 2Q10 -1 18 1Q24 2 26 4C22 9 20 21 14 28L-3 12Z',white,1.85)+
    F('M1 8Q14 4 22 5Q13 6 7 9L16 18Z',fold)+
    limb13('M13 24Q19 15 23 5',gold,.95)
  // 被提起时，远肘抬到书脊上方，袖片绕肩缝向外翻。
  const turn=z==='held'&&!near?'rotate(-15 24 4)':'rotate(0)'
  const stack='<g data-outer-sleeve="" transform="'+turn+'">'+outer+'</g><g data-collar-panel="">'+lapel+'</g>'
  return '<g data-cape="'+(near?'near':'far')+'">'+g('scale('+(side*.90)+' 1)',z==='flat'?g('scale(.52 .78)',stack):stack)+'</g>'
 }
 const neck=P('M-14 0Q-10 -4 -6 -1Q-3 -5 1 -2Q6 -6 8 -2Q11 -6 14 -4L11 5Q6 9 -6 9L-12 5Z',warm,1.85)+
   F('M-10 0L-6 6L-9 5ZM-1 -2L1 5L-2 5ZM9 -2L6 5L5 4Z',fold)
 const bib=P('M-5 7Q-13 11 -16 16Q-17 18 -14 19Q-19 23 -12 24L-11 30L-5 27Q-1 31 3 27Q10 28 7 23Q11 23 10 19L3 9Z',white,1.65)+
  F('M-6 10L-12 19L-9 17L-9 22L-2 11ZM3 10L7 19L3 17L5 22L0 21Z',fold)
 const tie=P('M-6 8Q-8 14 -12 20L-6 23L2 20L0 8Z',dark,1.8)+limb13('M-10 18L-6 20L.5 18',gold,.86)
 const clasp=G(-4,8.3,-6,P('M0 -7.6Q1.5 -6.7 1.7 -4L4.5 -6L4 -2.5Q6 -3 7.3 -2Q6 -.5 4.3 .1Q7 1.4 7.3 2.6Q5.4 3.2 3.7 2.7Q5 4.9 4.3 6.4Q2.4 6 1.4 4.4Q1 6.6 0 7.6Q-1.3 6.6 -1.6 4.3Q-3.1 6 -4.4 6.2Q-5 4.6 -3.8 2.5Q-6 3.2 -7.3 2.2Q-6.3 .7 -4.4 .1Q-6.6 -1 -7.1 -2.5Q-5 -3.1 -3.7 -2.7Q-4.8 -4.4 -4.3 -6.1Q-2.7 -6 -1.7 -4Q-1.4 -6.3 0 -7.6Z','#ff8939',1.25)+oval13(0,0,2.65,3.15,'#ffcf71','#96451c',.9)+oval13(-.65,-1,1,.8,white))
 return '<g data-part="cape">'+panel(-1)+panel(1)+'<g data-frill="neck">'+neck+'</g>'+bib+'<g data-cravat="">'+tie+'</g><g data-brooch="">'+clasp+'</g></g>'
}

// 书封与发夹共用同一张十瓣花，不额外描字或放标志。
function cover08(x,y,r){
 return '<g data-motif="hair-flower">'+tr(x,y,g('scale('+r/84+')',flowerArt08))+'</g>'
}
// 长裙的左角、前幅、右角分别提起多少，最后一列是前褶偏移。角色面朝左。
// 腕尖先动作，裙摆随腕腹被托起，回落时从受力的裙角传到中央。托行按落脚格取值。
const hems36={
 wind:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,0,0,0],[4,0,2,-1],[9,1,4,-2],[14,2,6,-3]],
 live:[[13,2,6,-3],[16,2,7,-3],[22,4,9,-4],[25,6,10,-5],[22,6,12,-5],[14,5,10,-3],[11,3,8,-2],[9,2,7,0]],
 recover:[[10,2,6,0],[12,3,5,-1],[8,2,3,-1],[4,1,1,0],[0,0,0,1],[-1,-1,0,1],[0,0,0,0],[0,0,0,0]],
 guard:[[9,1,0,-1],[16,2,0,-2],[19,3,1,-3],[18,3,2,-3],[13,2,1,-2],[8,1,0,-1],[3,0,0,0],[0,0,0,0]],
 break:[[13,2,0,-2],[11,2,0,-1],[6,1,0,0],[2,0,0,1],[0,0,0,1],[-1,0,0,0],[0,0,0,0],[0,0,0,0]],
 speed:[[0,0,0,0],[8,1,2,-1],[15,2,6,-3],[21,4,8,-4],[25,6,11,-5],[16,5,10,-3],[8,2,4,-1],[0,0,0,0]],
 ring:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[6,1,2,-1],[12,2,4,-2],[18,3,7,-3],[22,4,11,-4],[23,5,12,-4],[20,5,12,-3],[15,6,9,-2],[9,3,5,-1],[1,0,0,0]],
 carry:[[0,0,0,0],[3,0,3,0],[6,1,6,0],[10,2,6,-2],[11,2,7,-2],[10,2,9,-1],[8,1,11,1],[7,2,13,3],[6,2,12,3],[6,1,10,2],[7,1,9,1],[9,2,7,-1],[12,2,6,-2],[14,2,7,-3],[12,2,8,-2],[8,1,7,-1],[3,0,3,0],[0,0,0,0]]
}
function wear08(q,z,f,x,y,turn,fit,book,port,index=0,stumble=null){
 const ink='#0c091e',dark='#231c36',ivory='#fff7e4',shade='#f2d6b7',fire='#fa7c29',gold='#ffcd63'
 const P=(d,c,w=2.9)=>edge13(d,c,ink,w),F=fill13,L=limb13,G=turn12
 let [w,h,l,a,c,b,r,d,bx,by,angle,ex,ey,nx,ny,page]=balance36[z]?planted36(z,f):pose08[z][f]
 // 日常站直抱在胸前。转身时先收肘，书页仍能从握着的两侧翻过去。
 const still=z==='idle'||z==='street'
 if(still){
  const flip=z==='street'
  bx=flip?[-12,-12,-11,-10,-10,-11,-12,-13,-14,-14,-13,-12][f]:-4
  if(flip)bx=(bx+12)*.6-3.2
  by+=flip?1.25:1
  ex=bx-34;nx=39+w;ey=by+10;ny=by+10
  if(port){
   const sway=port[5]
   l+=sway-2;r+=sway+2;c+=sway;d-=Math.round(sway*.75);a+=Math.round(sway*.65)
   bx-=1;by+=port[3]*.7;angle=port[4];ey+=port[3];ny+=port[3]
  }
 }
 // 领花下留出一段垂带，手腕仍按书脊的两端定位。
 by-=10.45;ey-=10.6;ny-=10.6;angle+=3;bx-=1.75
 const R=x=>Math.round(x*10)/10

 const leg=side=>{
  const tx=side*11.65,ty=-8
  const path=`M${side*11-1} -67L${side*10.1} -37L${tx} -12`
  const toe=g('scale(.819 1)',fit.foot({side}))
  return layer13(side<0?'legFar':'legNear',L(path,ink,22.3)+L(path,ivory,16.1)+G(tx,ty,0,side<0?toe:g('scale(-1 1)',toe)))
 }
 // 高腰线从书脊下方露出。上截贴腰，靠近鞋口才散开，两角跟着腕腹往外翻。
 const [up,mid,back,shift]=stumble?.hem||(port?hems36.carry[index]:hems36[z]?.[f])||[0,0,0,0]
 const waistY=stumble?.waist??R(-62+(h+74)*.36),pin=stumble?.pin??R(w*.5)
 const left=R(-40+(l+53)*.46-up*.48),right=R(40+(r-53)*.46+back*.48)
 const front=R(-15.8+(b+31)*.3-mid),la=R(-21.5+(a+44)*.38-up),ra=R(-21.5+(d+43)*.38-back)
 c=R(c*.52+shift)
 const hem=(u,dy=0)=>{
  const edge=u<0?left:right,end=u<0?la:ra
  return `${R(c+Math.abs(u)*(edge-c))} ${R(front+(end-front)*u*u+dy)}`
 }
 // 分为两段，向上掀起的一侧压缩褶子，金色滚边与裙底都沿同一条弧走。
 const edge=(a,b,y)=>`Q${R(c+(left-c)*a*.5)} ${R(front+y)} ${hem(0,y)}Q${R(c+(right-c)*b*.5)} ${R(front+y)} ${hem(b,y)}`
 const outer=`M${pin-18} ${waistY-1}C${pin-25} ${waistY+12} ${left+10} ${la-4} ${hem(-1)}${edge(1,1,0)}C${right-10} ${ra-4} ${pin+25} ${waistY+12} ${pin+18} ${waistY-1}Z`
 const cloth=P(outer,dark,2.8)+
   P(`M${pin-4} ${waistY+3}Q${pin-15} ${waistY+13} ${hem(-.68,-.6)}${edge(.68,.69,-.6)}Q${pin+19} ${waistY+18} ${pin+8} ${waistY+4}Z`,ivory,1.9)+
   F(`M${pin-5} ${waistY+5}L${hem(-.44,-1.6)}L${hem(-.28,-1.6)}ZM${pin+1} ${waistY+8}L${hem(.02,-1.6)}L${hem(.14,-1.6)}ZM${pin+10} ${waistY+6}L${hem(.56,-3)}L${hem(.62,-4)}Z`,shade)+
   L(`M${hem(-.58,-4.6)}${edge(.58,.58,-4.6)}`,gold,1.15)
 const tails=L(`M${hem(-.81,-2.7)}Q${pin-22} ${waistY+16} ${pin-11} ${waistY+5}M${pin+14} ${waistY+7}Q${right-20} ${ra-8} ${hem(.83,-3)}`,gold,1.12)
 // 橙缎在腰扣下面分成前后两片，翘起时跟随右侧的内褶。
 const flap=P(`M${pin+10} ${waistY+8}L${hem(.54,-4.3)}L${hem(.28,-9.2)}Z`,'#c85824',1.35)+
   P(`M${pin+7} ${waistY+3}L${pin+14} ${waistY+6}Q${pin+16} ${waistY+23} ${hem(.58,-13.5)}Q${hem(.45,-12.6)} ${hem(.25,-7.2)}Z`,fire,1.65)+
   L(`M${hem(.3,-10.9)}Q${hem(.4,-14)} ${hem(.51,-15.1)}`,gold,1.24)
 const skirt='<g data-skirt="apricot" data-hem="'+[la,front,ra]+'">'+cloth+tails+flap+'</g>'
 const [lx,ly]=putPoint12([x,y,turn],-18,5),[rx,ry]=putPoint12([x,y,turn],18,5)
 const shirt=P(`M${lx} ${ly}Q${x} ${y-9} ${rx} ${ry}Q${x+27} ${y+25} ${pin+18} ${waistY}L${pin-18} ${waistY}Q${x-27} ${y+22} ${lx} ${ly}Z`,ivory)
 const belt=P('M-19 -8Q0 -6 19 -8Q17 0 20 6Q0 4 -20 6Q-17 0 -19 -8Z',dark,2.4)+
   F('M-15 -6L16 -6L3 4L-12 4Z','#392e46')+
   L('M-14 .4Q-7 6 13 0',gold,1.08)+oval13(-14,0,1.7,1.7,gold)+oval13(13,0,2,2,gold)+
   P('M13 2L16 5L14.5 7L17 14L12 15L13 8L10 5Z',fire,1.35)+F('M14 8L16 12L14 12Z',gold)
 const sash='<g data-waist="apricot" transform="translate('+pin+' '+waistY+')">'+belt+'</g>'
 // 书下沿靠腰，肘向下，袖筒先垂到肘窝才折回手腕。袖口与书共用握点。
 const sleeve=side=>{
  const [sx,sy]=putPoint12([x,y,turn],side*16.2,8)
  const [tx,ty]=putPoint12([bx,by,angle],side*18,side<0?5.5:7)
  const u=R(x+((side<0?ex+5:nx-6)-x)*.90),v=side<0?ey:ny
  const [X,Y]=[R((sx-u)*side),R(sy-v)],p=R((tx-u)*side),q=R(ty-v)
  const fold=P(`M${X-8} ${Y+3}Q${X} ${Y-4} 3.6 -19Q17 5 4.5 11Q-1 14 ${p+3} ${q+10}L${p+6} ${q-8}L${X-7} ${Y+13}Z`,ivory,2.85)
    +F(`M${p+7} ${q+5}Q5 12 9 0Q7 12 ${p+7} ${q+8}ZM-7 -10L4 -6L-6 -7Z`,shade)
  const cuff=G(p+10,q,side*angle,P('M-4 -10L5 -12L6 11L-5 10Z',dark,2.3)+L('M2 -8L3 8',gold,1.45))
  return layer13(side<0?'armFar':'armNear',tr(u,v,g('scale('+side+' 1)',fold+cuff)))
 }
 const suit=layer13('body','<g data-dress="apricot" data-cut="'+z+f+'">'+shirt+skirt+sash+'</g>')
 if(stumble)return {suit,cape:G(x,y,turn,cape36(z,f,port))}
 return {base:leg(-1)+leg(1)+suit+sleeve(-1)+sleeve(1)+G(x,y,turn,cape36(z,f,port)),front:tr(bx,by,book(q,angle,-30,page,z,f))}
}

;

// 小克 本体抱书。战斗手臂只护书、翻页。触手沿两段贝塞尔收尖，内侧为吸盘。
// 书封花和发夹共用一张原画。
const apricotDraw05=C6.pick
// 受击短倒。先以膝盖接地，裙摆在脚背上铺开，收束时身体先起、发尾最后离地。
function kneelApricot09(ms=155,look=-1){
 return apricotDraw05({id:116,id05:36,outfit:'apricot',look,t:ms,state:'down'},'flat',0,-1)
}

;
// 球馆。白龙和三位子智能体沿用原画，座位和动作是本段专用的。外部最终镜像。
function dragonIntro05(f,look,part='idle'){
 return dragonTheatre05(part.startsWith("seat01")?f:Math.max(0,Math.min(11,f|0)),look===1?1:-1,part)
}
