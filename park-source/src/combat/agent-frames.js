function visuals(){
 targetArt();fx=fx.filter(f=>f.cosmetic||f.ghost?clock-f.start<135:world-f.world<540);let art='',debris='',kickStars04='',shakeX=0,shakeY=0;
 for(const f of fx){
 const t=clock-f.start,ft=world-f.world,s=ft/1000,{i,dir,cx,cy}=f;
 const power=[1.8,3.4,5.4][i]*gain(1)*(f.slow?.58:1)*Math.max(0,1-t/(f.slow?64:116));
 shakeX+=dir*power*Math.cos(t*.18);shakeY+=power*Math.sin(t*.23)*(i===2?1:.5);
 const v=gain(4);if(!v)continue;
 if(f.whip05)kickStars04+=whipStar05(f,t,v);else if(f.kick04)kickStars04+=kickInk04(f,t,v);else art+=pen04(f,t,v);if(f.cosmetic||ft>=540||f.ghost||ft<(f.slow?2:28))continue;
 
 for(let j=0;j<(f.grip?2:f.slow?3:4);j++){
 const spread=f.slow?1.65+((f.num*17+j*7)%23-11)*.036:1;
 let X=cx+dir*(f.grip?68+((j*37+f.num*13)%21)+s*(80+(f.num*53+j*87)%580):((j*87-92)*s*spread-(f.slow&&!f.target?30:0))),Y=cy-(f.grip?((j*21+f.num*11)%28)-14+s*((f.num*119+j*177)%480-215):0)-(196+(j*59+f.num*13)%160)*s+620*s*s;
 debris+=tr(X,Y,g('rotate('+(s*570+j*52)+') scale('+v*Math.min(1,(540-ft)/160)+')',j===0&&!f.target?'<use href="#gpu" transform="scale(.48) translate(-48 -10)"/>':'<path d="M-9 -5L0 -11L9 -5V5L0 11L-9 5Z" fill="#ffcb45" stroke="#302238" stroke-width="2.5"/><path d="M-4 -4H4M0 -4V5" stroke="#fff" stroke-width="3"/>'))
 }
 }
 $('scene').setAttribute('transform','translate('+Math.round(shakeX*1.095)/1.095+' '+Math.round(shakeY*1.095)/1.095+')');drawLayer23('effects',art);drawLayer23('debris',debris);
 drawLayer23('kickStars04',kickStars04)
}
// 13 版。把动作姿势、公共脸、服装和手持道具分开。所有坐标按场景像素计算。
const styles12={"punch":["王八拳"],"dive":["飞扑"],"leg":["抱腿"],"card":["扔卡"],"call":["信号员"],"shield":["举箱"],"dummy":["白模"]}
const dark12='#0c091e'
const outline12=(d,c,w=2.45)=>'<path d="'+d+'" stroke="'+dark12+'" fill="'+c+'" stroke-width="'+w+'"/>'
const solid12=(d,c=dark12)=>'<path d="'+d+'" fill="'+c+'"/>'
const oval12=(X,Y,w,h,c,sw=0)=>'<ellipse cx="'+X+'" cy="'+Y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+dark12+'" stroke-width="'+sw+'"/>'
const turn12=(X,Y,r,art)=>g('translate('+X+' '+Y+') rotate('+r+')',art)

const head12=faces13
// 流口水时眉眼独立。眼白和外缘分开绘出上眼皮的厚度，平时及命中格仍读原表情。
function downEyes22(narrow=false){
 const brows='<path fill="#906a77" d="M-20 33Q-9 19 10 28Q-7 25 -20 33ZM93 23Q106 14 120 27Q106 20 93 23Z"/>'
 const tip=narrow?-37:-40
 const lid='<path fill="#20192e" d="M'+tip+' -6Q-34 -5 -29 -9C-23 -15 -10 -17 2 -17C21 -17 34 -12 34 1C34 13 22 17 3 17C-14 17 -29 14 -32 4Q-33 -2 '+tip+' -6Z"/>'
 const white='<path fill="white" d="M-25 2C-25 -6 -13 -8.5 3 -8.5C18 -8.5 28 -6 28 2C28 11 17 12.5 3 12.5C-12 12.5 -25 11 -25 2Z"/>'
 const eye=(side,mat)=>'<g data-slot="eye'+side+'" transform="'+mat+'">'+lid+white+'</g>'
 // 帽衫的两侧鬓发贴脸，略收眼尾，留出发梢和眼白之间的间隙。
 const near=narrow?'translate(-2 67) rotate(-6) scale(.83 .965)':'translate(-6 64) rotate(-6) scale(.95 1.05)'
 const far=narrow?'translate(97 57) rotate(6) scale(-.79 .945)':'translate(103 56) rotate(6) scale(-.885 1.015)'
 return '<g data-face-part="vacant">'+brows+eye('L',near)+eye('R',far)+'</g>'
}
const makeDown22=narrow=>head12[0].split('<g data-slot="browL"')[0]+
 downEyes22(narrow)+
 '<path d="M27 96Q25 82 43 87Q48 90 56 86Q75 83 76 96Q78 111 62 104Q50 101 42 105Q25 109 27 96Z" fill="#ff97ae" stroke="#4c213f" stroke-width="3"/><path d="M40 102Q44 118 37 138C29 158 54 158 51 141L52 103" fill="#bae9ff" stroke="#478199" stroke-width="2"/></g>'
const downFace12=makeDown22(false)

// 画面前后景与残像不能共用 SVG id。
const scoped12=(s,id)=>s.replace(/ id="([^"]+)"/g,' id="q'+id+'_$1"').replace(/url\(#([^)]+)\)/g,'url(#q'+id+'_$1)')

function hold06(n,v){
 if(!n.startsWith('抓')||!carried)return v
 const i=+n.slice(1),p=i>0&&i<=9?1+(i-1)%3:0
 const id=p>1?[1,5,7][Math.floor((i-1)/3)]+p-2:0
 const f=id||(carried.hp===0?-1:carried.red08?9:0)
 // 由旧抓取的颈后锚点定位整个白模，头部与站姿共用同一像素比例。
 const content=agentView13(carried,'held',p===1&&!f&&airCels03.has(carried)?10:f)
 const root='<g data-held="'+carried.id+'">'+g('translate(145.886 417.1) scale('+(scale15/agentSize)+') translate(13 149)',content)+'</g>'
 if(p===3){const k=v.lastIndexOf(A69.目标);if(k>=0)v=v.slice(0,k+A69.目标.length)+'</g></g>'}
 return v.replace(A69.目标,()=>root)
}
function cleanGhost12(svg){
 if(held69!==1)return svg
 const begin=svg.indexOf('<g data-held=')
 if(begin<0)return svg
 let depth=0
 for(const part of svg.slice(begin).matchAll(/<g[ >]|<\/g>/g)){
   depth+=part[0][1]==='/'?-1:1
   if(!depth)return svg.slice(0,begin)+svg.slice(begin+part.index+4)
 }
 return svg
}
// 颈点 / 躯干角，头，远脚，近脚，远手，近手。末两数是肘膝控制点。
const poses12={
 curbWatch06:[[1,-96,2],[-3,-136,4],[-21,-6,-3],[21,-6,5],[-37,-57,-32,-78],[40,-73,53,-78]],
 curbFold06:[[7,-82,9],[5,-122,4],[-36,-6,-7,-20,-38],[39,-6,16,22,-42],[-44,-62,-27,-49],[61,-72,42,-57]],
 curbPush06:[[9,-88,-7],[-3,-132,-9],[-29,-18,30,-18,-38],[57,-31,28,38,-35],[-43,-94,-18,-65],[65,-55,44,-65]],
 curbLift06:[[-2,-98,2],[-5,-141,-2],[-57,-35,21,-44,-31],[37,-14,-17,7,-21],[-74,-81,-49,-73],[67,-89,47,-99]],
 curbStar06:[[1,-97,-4],[-2,-142,0],[-48,-23,14,-21,-31],[55,-27,-19,32,-42],[-78,-112,-45,-78],[81,-123,63,-92]],
 curbCurl06:[[-2,-95,6],[4,-137,4],[-37,-42,38,-41,-28],[48,-59,55,25,-28],[-67,-81,-32,-67],[64,-68,37,-84]],
 // 提起来以后四肢被动垂下，只有脸随每次出拳换帧。
 held:[[0,-106,-2],[-13,-149,0],[-11,-7,-6,-12,-33],[10,-7,3,9,-35],[-23,-50,-27,-69],[21,-47,24,-76]],
 rest:[[0,-99,-2],[-5,-140,11],[-21,-6,-1], [22,-6,4],[-37,-53,-31,-73],[31,-49,34,-75]],
 walkA:[[-7,-96,-11],[-11,-136,8],[-36,-6,1,-25,-30],[33,-13,22,17,-23], [8,-60,4,-74],[-29,-70,7,-49]],
 walkB:[[0,-100,-4],[-6,-140,13],[18,-20,32,-21,-38],[-12,-6,1,-8,-29],[-35,-64,-25,-74],[33,-64,33,-70]],
 walkC:[[-8,-96,-10],[-14,-135,8],[34,-14,31,15,-22],[-35,-6,0,-27,-30],[-48,-78,-40,-65],[54,-74,39,-85]],
 walkD:[[1,-101,1],[-5,-141,14],[7,-6,0,10,-28],[6,-17,23,-27,-41],[-31,-57,-24,-66],[36,-57,42,-75]],
 // 地面受击始终只有这两格。两脚之一保留原地线，头不跟着身体做镜像。
 hitA:[[14,-94,16],[19,-133,-3],[-22,-6,5,-7,-31],[28,-10,-8,11,-36],[36,-58,1,-59],[69,-66,56,-83]],
 hitB:[[6,-87,9],[8,-126,5],[-26,-10,22,-25,-38],[21,-6,0,12,-32],[-48,-70,-33,-73],[66,-86,54,-63]],
 wind:[[13,-93,13],[12,-134,14],[-31,-6,0,-31,-26],[28,-6,0,14,-34],[-30,-91,-16,-64],[54,-94,52,-73]],
 fistA:[[-14,-90,-14],[-18,-132,3],[-37,-6,0,-40,-31],[44,-6,0,23,-36],[-88,-87,-55,-87], [19,-83,46,-86]],
 fistB:[[-22,-91,-23],[-26,-133,6],[-37,-6,0,-40,-30],[45,-6,0,31,-29],[-38,-70,-54,-58],[-81,-101,-35,-66]],
 gasp:[[-12,-85,-15],[-24,-121,-2],[-25,-6,-4,-41,-29],[22,-6,3,-1,-26],[-33,-42,-28,-51],[20,-40,16,-55]],
 coil:[[-2,-70,-14],[-16,-109,2],[-26,-6,1,-48,-27],[28,-6,2,-6,-25],[29,-41,19,-67],[62,-51,42,-61]],
 fly:[[-17,-54,-72],[-45,-89,9],[74,-42,-47,35,-47],[76,-23,-63,47,-32],[-102,-52,-77,-45],[-80,-40,-39,-38]],
 flat:[[-18,-24,-81],[-52,-50,7],[70,-19,-78,43,-21],[77,-10,-75,39,-7],[-110,-20,-63,-21],[-31,-11,-5,-10]],
 latch:[[4,-34,-78],[-16,-66,5],[96,-16,-18,73,-33],[86,-10,-12,63,-12],[-66,-35,-39,-27],[-64,-16,-14,-12]],
 throwA:[[13,-98,16],[18,-140,27],[-47,-6,-5,-31,-33],[20,-6,9,-9,-26],[-56,-99,-27,-99],[72,-118,52,-69]],
 throwB:[[-20,-88,-23],[-29,-129,6],[-38,-6,-3,-42,-26],[46,-14,28,23,-27],[26,-72,-6,-66],[-87,-92,-46,-83]],
 drawFlare:[[-6,-81,-8],[-13,-121,8],[-19,-6,0,-40,-23],[22,-6,2,5,-38],[-29,-62,-50,-40],[34,-60,35,-73]],
 flare:[[-3,-91,-12],[-24,-135,1],[-24,-6,-2,-48,-29],[48,-6,6,28,-31],[-22,-79,-58,-53],[49,-141,43,-106]],
 flareUp:[[-4,-96,-7],[-26,-139,-5],[-24,-6,-2,-48,-29],[48,-6,6,28,-31],[-21,-85,-59,-57],[44,-156,42,-115]],
 // 侧边跑入。踏地、送膝、腾空，交换前后手脚。
 enterA:[[-17,-90,-21],[-26,-129,7],[-34,-6,-1,-36,-32],[39,-39,59,2,-21],[37,-73,19,-59],[-57,-81,-25,-53]],
 enterB:[[-16,-94,-22],[-26,-133,7],[11,-6,14,-16,-27],[-6,-30,7,-44,-58],[18,-58,18,-61],[-35,-65,-3,-43]],
 enterC:[[-19,-98,-24],[-31,-135,3],[45,-22,31,14,-30],[-48,-22,-13,-44,-48],[-69,-90,-44,-61],[42,-81,18,-58]],
 enterD:[[-17,-90,-21],[-26,-129,7],[39,-39,59,2,-21],[-34,-6,-1,-36,-32],[-59,-84,-30,-54],[37,-72,20,-62]],
 enterE:[[-16,-94,-22],[-26,-133,7],[-6,-30,7,-44,-58],[11,-6,14,-16,-27],[-36,-62,-28,-58],[-8,-70,16,-54]],
 enterF:[[-19,-98,-24],[-31,-135,3],[-48,-22,-13,-44,-48],[45,-22,31,14,-30],[43,-80,20,-58],[-67,-83,-32,-48]],
 guard:[[0,-95,-8],[-14,-136,9],[-29,-6,0,-23,-38],[43,-6,0,33,-34],[-115,-51,-74,-80],[25,-51,58,-62]],
 stagger:[[18,-95,24],[29,-132,30],[-32,-6,-4,-15,-33],[27,-6,0,7,-34],[-36,-121,-34,-71],[86,-114,63,-78]],
 loft:[[1,-84,34],[22,-120,37],[-43,-8,28,-39,-18],[-16,-7,12,-40,-21],[-51,-64,-39,-73],[30,-32,15,-63]]
}
const putPoint12=([X,Y,a],i,j)=>[X+i*Math.cos(a*Math.PI/180)-j*Math.sin(a*Math.PI/180),Y+i*Math.sin(a*Math.PI/180)+j*Math.cos(a*Math.PI/180)]

const layer13=(name,art)=>art?'<g data-part="'+name+'">'+art+'</g>':''
const fill13=(d,c)=>solid12(d,c)
const edge13=(d,c,ink,w=2.15)=>'<path d="'+d+'" stroke="'+ink+'" fill="'+c+'" stroke-width="'+w+'"/>'
const oval13=(x,y,rx,ry,c,ink='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+w+'"/>'
const limb13=(d,c,w)=>'<path d="'+d+'" stroke-width="'+w+'" fill="none" stroke="'+c+'"/>'
const bare13={
 name:'白模',line:'#3a415c',face:'#fff',arm:'#fff',leg:'#fff',shoe:'#fff',hand:'#fff',
 torso:()=>g('translate(0 0) scale(.316)',edge13(bodyForm13,'#fff','#3a415c',6.5)),
 foot:()=>g('translate(0 -3.5) scale(-.379 .35)',edge13(footForm13,'#fff','#3a415c',5.9))
}
const wardrobe13={bare:bare13}
function addOutfit13(key,pieces){
 if(!/^[a-z][a-z0-9_]+$/.test(key)||wardrobe13[key])throw Error('试穿名称无效或重复')
 wardrobe13[key]={...bare13,...pieces}
}
const juniorEyes02=__json("art/agents/eyes.json")
const juniorTrim03=__json("art/agents/fit.json")
// 旧身体动作保留，只有头部轮廓使用 03 同一个站姿模板。
// 折叠和跌倒时后发沿地面展开，反应眼与受击线用 02 的动作表。
function portraitLock03(q,pose,face,id,transform,impact,expr){
 const row=juniorTrim03[id]
 const [ax,ay,z,le,ly,re,ry,mx,my,hasRear]=row
 const hurt=face>=1&&face<=8,down=face<0||/down|knock|outCold|daze|flat/i.test(pose)
 const shut=q.eyesClosed05||/blink|close/.test(pose)||face===9
 const upset=/wind|pull|fastball|fist|enter|guard|throw|coil|[pP]arkMad/.test(pose)
 const notice=!!q.shocked05||/parkBrake|gasp/.test(pose)
 const laugh=/call|yell|Wave/.test(pose),dm=down||hurt&&!(face%2)
 const angry=upset&&!shut&&!down&&!hurt
 const ink='#100d25',skin=id===22?'#a8735f':'#ffdbb8'
 const oval=(x,y,rx,ry,col=skin,e='none',w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" stroke="'+e+'" stroke-width="'+w+'"/>'
 const path=(d,c=ink,w=1.9)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const pivot=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>'
 const reacting=hurt||shut||down||notice
 let detail=id===37?'<path d="M42 127Q64 132 77 140L81 148Q64 147 43 136L39 132Z" fill="#ffdbb8"/><path d="M42 135Q63 148 84 149" fill="none" stroke="#100d25" stroke-width="4"/>':''
 if(reacting||angry){
  for(const [x,y,s] of [[le,ly,-1],[re,ry,1]]){
   const shape=dm?oval(0,0,7,4.1,'#fffdf7',ink,1.6):hurt?path(s<0?'M-5 -5L4 .5L-5 4':'M5 -5L-4 1L5 4',ink,2.3):shut?path('M-5 0Q0 3 5 0',ink,2.05):oval(0,0,6.45,6.8,'#fffdf7',ink,1.65)
   const brows=angry?path(s<0?'M-6 -8L5 -5':'M-5 -5L6 -8',ink,1.9):''
   detail+=pivot(x,y,'<g transform="scale('+(1/z)+')">'+(reacting?oval(0,0,7.6,7.8)+shape:'')+brows+'</g>')
  }
 }
 if(reacting||angry||laugh){
  const lip=notice&&!down&&!hurt?oval(0,0,2.9,3.2,'#f99b9a',ink,1.45):expr
  detail+=pivot(mx,my,'<g transform="scale('+(1/z)+')">'+oval(0,.1,5.6,3.05)+lip+'</g>')
 }
 if(q.eggJoy16){
  if(pose==='parkHop')for(const [x,y] of [[le,ly],[re,ry]]){
    detail+=pivot(x,y,'<g transform="scale('+(1/z)+')">'+oval(0,0,7.8,7.9)+path('M-5 2Q0 -5 5 2',ink,2.3)+'</g>')
  }
  detail+=pivot(mx,my,'<g transform="scale('+(1/z)+')">'+oval(0,0,7,4.2)+'<path d="M-5 -1Q0 1 5 -1Q4 5 0 5Q-4 5 -5 -1Z" fill="#e87183" stroke="#1b112a" stroke-width="1.55"/></g>')
 }
 const a=pose==='flat'?-7:down?0:pose==='rest'&&!q.streetTrim03?-10:hurt?[-6,1,11,4,-12,3,12,5][face-1]:0
 const head=id===25?5:id
 const art='<use href="#jr03-J'+head+'-0"/>'
 const knee=pose==='flat'||pose==='fly'||pose==='latch'||/^a05_(7_leg_live_[0123]|22_dive_live_[0123])_/.test(pose)
 const anchor='scale('+z+') translate('+(-ax+6/z)+' '+(-my+(knee?13:id===10?28:27)/z)+')'
 const wrap=(key,p)=>'<g data-jrhead02="'+id+'" data-jrhead03="'+id+'" data-part="'+key+'" transform="'+transform+' rotate('+a+')">'+p+'</g>'
 const sway=/walk|enter|wind|curb|held|gasp|park/i.test(pose)?(pose.endsWith('A')?2.4:pose.endsWith('C')?-2.3:1.65):0
 const spin=hurt?-a*.23:sway
 const loc=transform.match(/^translate\(([-.\d]+) ([-.\d]+)/),lowPose=id===13&&((loc&&+loc[2]>-135)||pose==='coil'||/^a05_13_/.test(pose))
 const bend=id===15&&(pose.includes('_live_')||pose.includes('_recover_0'))
 const tuck=lowPose?' translate(0 -25)':bend?' rotate(-36 109 85)':''
 const inner=id===13?'<path d="M122 125Q133 176 151 199L143 195Q171 246 158 282L142 287Q120 257 97 187L77 159Z" fill="#211f33" stroke="#100d25" stroke-width="3.6"/>':''
  function lock(x,c){return '<path d="'+x+'" fill="'+c+'" stroke="#100d25" stroke-width="4"/>'}
 const wisp=id===3||id===22||id===23?lock('M139 113Q156 149 172 159Q199 175 168 216Q174 193 156 177Q136 165 118 142Z',id===22?'#353047':id===23?'#79aafa':'#fffcf6'):
 id===15?lock('M139 114Q135 164 179 211Q175 181 155 120Z','#cdcce4'):id===7?lock('M128 129Q160 149 178 180Q194 202 170 224Q178 193 144 178L107 137Z','#262339'):
 id===33?lock('M58 135Q65 159 49 188Q31 216 26 233Q19 192 40 165Z','#362d43'):id===34?lock('M111 113Q148 155 147 207L142 213Q137 199 128 196L102 142Z','#82c1ff'):''
 const back=knee&&hasRear?wrap('backHair','<g transform="translate(0 -1)">'+fold03(id)+'</g>'):hasRear?wrap('backHair','<g transform="'+anchor+tuck+' rotate('+spin+' '+ax+' '+(my+8)+')">'+wisp+inner+'<g clip-path="url(#lowJ03-'+id+')">'+art+'</g></g>'):''
 function fold03(n){
   const col={24:'#fffcf6',18:'#d8d9ec',20:'#522e71',15:'#cdcce4',13:'#232239',14:'#bd81e4',3:'#fffcf6',22:'#353047',23:'#79aafa',9:'#c19af6',7:'#262339',6:'#e4e2ff',2:'#362944',8:'#e3e3fa',28:'#fff1dd',32:'#5859c5',33:'#362d43',34:'#82c1ff'}[n]||'#393857'
   return '<path fill="'+col+'" stroke="#100d25" stroke-width="3" d="M-41 -6Q-62 15 -55 30Q-50 40 -59 43Q-45 48 -39 42Q-12 48 24 45C56 44 70 32 82 42Q102 51 111 36Q107 40 99 34Q110 34 115 23Q99 34 89 20C78 5 70 1 46 -5Z"/><path d="M26 40Q51 21 78 33M84 20Q92 33 99 34" stroke="#100d25" stroke-width="1.3" fill="none"/>'
 }
 const front=wrap('expression','<g transform="'+anchor+'"><g clip-path="url(#hiJ03-'+id+')">'+art+'</g>'+detail+'</g>'+impact)
 return {rear:back,top:front}
}

function drawHead02(q,pose,face,ident,transform,impact){
 const cfg=juniorEyes02[ident]
 if(!cfg)return
 const [left,right,sy,slant,offset]=cfg
 const a=[left,right],dark='#100d25',cheek='#fddbb8',angry=/wind|pull|fastball|fist|enter|guard|throw|coil|[pP]arkMad/.test(pose)
 const close=q.eyesClosed05||/blink|close/.test(pose)||face===9
 const KO=face<0||/down|knock|outCold|daze|flat/i.test(pose)
 const hurt=face>=1&&face<=8
 const svg=(d,c=dark,w=1.95)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const p=(x,y,t,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+t+'</g>'
 const oval=(rx,ry,color,edge='none',w=1.55)=>'<ellipse rx="'+rx+'" ry="'+ry+'" fill="'+color+'" stroke="'+edge+'" stroke-width="'+w+'"/>'
 const isBig=!!q.shocked05||pose==='parkBrake',dizzy=KO||face===8||face===6||face===2||face===4
 const mx=(left+right)/2
 let mask='',eyes=''
 for(let i=0;i<2;i++){
   const s=i?1:-1,y=sy+s*slant
   const eye=dizzy?oval(7.2,4.2,'white',dark,1.65):hurt?svg(i?'M5 -5L-4 1L5 4':'M-5 -5L4 1L-5 4',dark,2.45):close?svg('M-5 0Q0 3 5 0',dark,2.15):oval(5.15+(isBig?1.4:0),5.75+(isBig?1.7:0),'#fffefa',dark,1.75)
   const brow=angry&&!hurt&&!KO&&!close?svg(i?'M-5 -5L6 -9':'M-6 -9L5 -5',dark,1.9):''
   eyes+=p(a[i],y,eye+brow,(dizzy?3:0)*s)
 }
 const mouth=KO?'<path d="M-6 2Q-7 -3 -4 -3H4Q7 -3 6 2Q4 4 0 2Q-4 4 -6 2Z" fill="#f397a3" stroke="#532747" stroke-width="1.35"/><path d="M2 1Q3 6 1 9Q2 12 5 11Q7 11 6 8L5 2" fill="#9be6fd" stroke="#33466b" stroke-width="1.15"/>':
 hurt?oval(dizzy?4:5,dizzy?2.6:4.5,'#f3999a',dark,1.5):
 angry?svg('M-3 1Q0 -2 3 1',dark,1.45):
 isBig||/call|yell|Wave/.test(pose)?oval(2.35,2.6,'#ef9b92',dark,1.4):
 [3,22,38,7,14,17,12,32,33,34,16,8,4,31].includes(ident)?svg('M-3.5 -.7Q-2 2.3 0 0Q2 2.3 3.5 -.7',dark,1.4):
 [13,37,23,15,2,20,30].includes(ident)?svg('M-2 -.3L2 .05','#612e44',1.38):svg('M-2.7 -.6Q0 2.1 2.7 -.6',dark,1.3)
 const mouthY=sy+offset
 if(juniorTrim03[ident])return portraitLock03(q,pose,face,ident,transform,impact,mouth)
 const art='<use href="#jh02-'+ident+'"/>'
 if(pose==='flat'&&ident===27)transform='translate(0 -5) '+transform
 const r=pose==='flat'?-7:KO?0:pose==='rest'?-9:hurt?[-6,1,11,4,-12,3,12,5][face-1]:0
 const wrap=(part,s)=>'<g data-jrhead02="'+ident+'" data-part="'+part+'" transform="'+transform+' rotate('+r+')">'+s+'</g>'
 const drag=/walk|pace|enter|wind|jump|hop|hit|fall|curb|held|fastball/i.test(pose)
 const turn=KO?0:hurt?-r*.22:drag?(pose.endsWith('A')?2.4:pose.endsWith('C')?-2.4:2):0
 const spread={3:['#fffdf7','#ded9fa'],4:['#ffd484','#e9974c'],6:['#eceafd','#c6c8ee'],7:['#231f38','#393452'],9:['#b68ee7','#7454a6'],22:['#302e48','#1b182b'],23:['#a4bef0','#697fb9'],28:['#fff1dd','#e1bda7']}[ident]
 const fallen=(pose==='flat'||pose==='latch'||pose==='fly'||/^a05_(7_leg_live_[23]|22_dive_live_3)_/.test(pose))&&spread
 const [c1,c2]=spread||[]
 const locks=fallen?'<path fill="'+c1+'" stroke="#100d25" stroke-width="3" d="M-41 -6Q-62 15 -55 30Q-50 40 -59 43Q-45 48 -39 42Q-12 48 24 45C56 44 70 32 82 42Q102 51 111 36Q107 40 99 34Q110 34 115 23Q99 34 89 20C78 5 70 1 46 -5Z"/><path fill="'+c2+'" d="M-50 17Q-54 35 -45 38Q-51 33 -50 17M19 39Q51 15 82 33Q52 23 38 39ZM62 8Q87 20 92 31Q78 18 62 8"/><path d="M26 40Q51 21 78 33M84 20Q92 33 99 34" stroke="#100d25" stroke-width="1.3" fill="none"/>':''
 const rear=fallen?wrap('backHair',locks):wrap('backHair','<g transform="rotate('+turn+' 0 20)" clip-path="url(#hairlow02-'+ident+')">'+art+'</g>')
 const top=wrap('expression','<g clip-path="url(#hairhi02-'+ident+')">'+art+'</g>'+eyes+p(mx,mouthY,mouth)+impact)
 return {rear,top}
}
function headParts13(q,h,face,pose,S){
 // 试穿层跟随头心和受力方向，表情仍来自已确认的独立命中、收拳和回正格。
 const flip=pose==='flare'||pose==='flareUp'
 // 右摆拳的脸稿自带朝右的偏移。以肩线为基准移动整颗头，耳侧发束、眼泪与速度线使用同一个局部坐标。
 const rightSwing=face===5||face===6
 const xOffset=rightSwing?(pose==='hitA'?-16:pose==='hitB'?-11:pose==='held'?-5:0):0
 const [h0,hy,hr]=h
 const hx=h0+xOffset
 const transform='translate('+hx+' '+hy+') '+(flip?'scale(-1 1) ':'')+'rotate('+(flip?(pose==='flare'?24:31):hr)+')'
 const frame=face<0?(S.downFace||downFace12):head12[face]
 const inkFrame=S.faceInks?S.faceInks(frame):frame
 // 这两格先定义遮罩。保留白色遮罩，肤色仅填入脸的轮廓，后发就不会透到脸上。
 const solidMask=face===5||(face===7)
 const skin=inkFrame.replace(solidMask?/<path fill="#fff"/i:/fill="(?:white|#fff)"/i,(solidMask?'<path ':'')+'fill="'+S.face+'"').replace(/stroke="#0c091e"/i,'stroke="'+S.line+'"')
 let faceArt=face===0&&S.mouth?skin.replace(/(<g data-slot="mouth"[^>]*>).*?(<\/g>)/,'$1'+S.mouth+'$2'):skin
 faceArt=parkExpression(q,pose,face,faceArt)
 const impact=[1,3,5,7].includes(face)
 const expression=g('scale(.49217) translate(-128 -119)',scoped12(faceArt,q.id))
 const marks=impact?g('scale(.49217) translate(-128 -119)',scoped12(accents08[(face-1)/2],q.id)):''
 const who02=Number(q.id05??(/^p\d+$/.test(q.outfit)?q.outfit.slice(1):q.id));if(juniorEyes02[who02])return drawHead02(q,pose,face,who02,transform,marks)
 const [sx,sy,r,mirror,scaleY,dy,sw]=face<=0||face===9?[0,0,face<0?-10:-17,-1,1,0,1]:
   face<=2?[0,0,-16,-1,.86,-22,1.05]:
   face<=4?[10,0,28,1,.8,-72,1.1]:
   face<=6?[12,0,-25,-1,.78,-73,1.1]:[14,-2,-4,-1,.56,-136,1.05]
 const lifted=(face===7||face===8)&&S.upHair
 const hair=(name,part)=>{
   if(lifted&&name==='fringe')part=S.upHair
   if(lifted&&name==='headwear')part=S.upWear
   if(!part)return ''
   const full=name==='backHair'||lifted
   const orient='translate('+sx+' '+sy+') rotate('+r+') scale('+(mirror*.317*sw)+' .317) translate(0 '+(full?0:dy)+') scale(1 '+(full?1:scaleY)+')'
   return layer13(name,g(orient,typeof part==='function'?part({pose,face,impact}):part))
 }
 return {
   rear:g(transform,hair('backHair',S.backHair)),
   top:face===0&&[21,36].includes(q.id05)?g(transform,plate08(q,pose,hair('headwear',S.headwear))):g(transform,layer13('expression',expression)+hair('fringe',S.fringe)+hair('headwear',S.headwear)+layer13('impact',marks))
 }
}
const keys03=__json("art/agents/poses.json")
const strike03=__json("art/agents/strikes.json")
// 全身格由同一组原画描出。近身受击沿用旧的前后两拍表情，落地姿势不复用腾空层。
function juniorFace03(id,k,face,rec){
 const [tx,ty,s,deg,mx,my,turn,eyes,mouth]=rec
 if(!face||eyes.length!==2||k!==7&&k>4)return ''
 const ink='#100d25',skin=id===22?'#a8735f':'#ffdbb8'
 const lift=face<0||face>0&&face<9&&face%2===0,close=face===9
 const put=(x,y,a,v)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+v+'</g>'
 const path=(d,t=3.3,c=ink,fill='none')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const oval=(x,y,c,edge='none',w=0)=>'<ellipse rx="'+x+'" ry="'+y+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'"/>'
 let art=''
 for(let i=0;i<2;i++){
  const [x,y,rx,ry]=eyes[i],side=i?1:-1
  art+=put(x,y,turn,oval(rx+4.5,ry+4.7,skin)+(close?path('M-7 0Q0 4 7 0',3.35):lift?oval(Math.max(9,rx*1.38),Math.max(4.5,ry*.59),'#fffefc',ink,2.75):path(i?'M7 -6L-6 0L7 6':'M-7 -6L6 0L-7 6',4.6)))
 }
 const mx2=mx-(mouth-my)*Math.sin(turn*Math.PI/180)
 const lips=face<0?path('M-9 3Q-10 -4 -5 -4L5 -4Q10 -4 9 3Q7 6 0 3Q-7 6 -9 3Z',2.1,'#532747','#ef96a3')+path('M-1 1Q1 7 0 12C-1 18 9 19 8 12L6 2',1.7,'#35315c','#8edfff'):
 close?path('M-3 0H3',2.1):oval(lift?6:7,lift?3.6:6.3,'#f4999f',ink,2)
 return art+put(mx2,mouth,turn,oval(9,5,skin)+lips)
}
function jrFrame03(id,k,face=0){
 if(id===25)id=5
 const rec=keys03[id]?.[k]
 if(!rec)return ''
 const [x,y,z,r]=rec
 return '<g data-junior03="'+id+'" data-key03="'+k+'" transform="scale('+z+') rotate('+r+') translate('+(-x)+' '+(-y)+')"><use href="#jr03-J'+id+'-'+k+'"/>'+juniorFace03(id,k,face,rec)+'</g>'
}
