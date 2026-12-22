// 以鲸鲸的睁眼、压眉、抿嘴为准。眼白从上眼线内缘起，虹膜上下分色，远眼缩窄。
// 不按衣服名给 小克 分派脸，同款短装还要穿在两位子智能体身上。
function leadName05(q){
 const id=q.id05
 if(id===11||id===35)return 'twinCat'
 if(id===21)return 'dragon'
 if(id===36)return 'apricot'
 return ''
}
function leadFace05(q,pose,art){
 const who=leadName05(q),cat=who==='twinCat',dragon=who==='dragon'
 const ink='#0c091e',F=fill13,P=(d,c,w)=>edge13(d,c,ink,w)
 const iris=cat?[['#293578','#65cbff'],['#6b286b','#ff83c8']]:dragon?[['#0e4e66','#34e3c5']]:[['#7e3020','#ffad36']]
 const stern=pose==='wind'||pose==='coil'||pose==='parkMad'||pose==='guard'||pose==='fistB'
 const blank=q.leadPhase05==='break'||pose==='gasp'||pose==='parkBrake'
 const look=pose==='parkWave'||pose==='parkHop'
 const eyesClosed=q.eyesClosed05
 const eye=i=>{

  if(!cat){
   // 对照鲸鲸站姿的两只眼。上睑长 31/19，虹膜宽 15/10，只有瞳底受光，贴着脸色留出眼尾。
   const near=!i,cl=!dragon,blink=eyesClosed
   const deep=cl?'#873333':'#443d78',pool=cl?'#ffa64e':'#a89de4',edge=cl?'#391932':'#191531'
   const h=cl?54:55,hh=blank?1.12:stern?.94:1
   const body=blink?F('M-66 -10Q-12 9 44 -12Q33 14 -21 11Q-52 10 -66 -10Z',ink):
    P(near?'M-31 -17L32 -17Q36 33 4 36Q-31 37 -31 -17Z':'M-30 -16L29 -16Q34 34 0 35Q-33 34 -30 -16Z',deep,4.5)
    +F(cl?'M-27 12Q-2 -2 28 9Q24 31 4 33Q-20 34 -27 12Z':'M-27 11Q-1 0 28 11Q23 31 2 33Q-19 34 -27 11Z',pool)
    +F('M-17 25Q1 19 14 28Q0 36 -17 25Z',cl?'#ffcd80':'#dfdbff')
    +`<circle cx="15" cy="-2" r="${near?5.2:5.7}" fill="#fffdf5"/>`
    +F(near?'M-83 -28Q-47 -26 45 -27L46 -9Q-22 -11 -74 -7L-84 -10L-76 -14L-88 -22L-77 -21Z':'M-51 -26Q18 -26 66 -28L74 -25L64 -16L72 -16L60 -8Q10 -10 -50 -8Z',ink)
   return `<g data-slot="eye${i?'R':'L'}" data-eye="${blink?'closed':'lead'}" data-iris="${who}" transform="translate(${near?-9:93} ${h-(i?1:0)}) rotate(${(cl?-1:1)*(near?1:-1)}) scale(${near?1:.706} ${hh})">${body}</g>`
  }
  const [top,low]=iris[i]||iris[0]
  const k=stern?7:blank?-8:look?-5:0
  const tilt=(stern?9:cat?-3:dragon?2:0)*(i?-1:1)
  const lid=eyesClosed?F('M-53 -3Q-2 18 42 -7Q7 31 -45 12L-61 3L-49 4Z',ink):
   P('M-49 -13H44C44 16 24 31 -1 31Q-41 31 -49 -13Z','#fffdf4',4.4)
   +F('M-26 -13H23V3C22 21 13 29 -1 29Q-26 28 -26 5Z',top)
   +F('M-23 15Q-3 -1 20 13Q16 28 -2 28Q-17 28 -23 15Z',low)
   +'<circle cx="7" cy="-4" r="3.8" fill="#fffdf4"/>'
   +F(i?'M-53 -22Q-13 -24 57 -19L52 -14L60 -14L48 -7L-51 -9Z':'M-60 -24Q-28 -20 50 -23L49 -8L-48 -7L-61 -15L-51 -14Z',ink)
  return `<g data-slot="eye${i?'R':'L'}" data-eye="${eyesClosed?'closed':'lead'}" transform="translate(${i?105:-5} ${54+k-i*2}) rotate(${tilt}) scale(${i?.69:.98} ${stern?.86:blank?1.13:1})">${lid}</g>`
 }
 const mouth=blank?P('M-9 0Q-9 -8 0 -8Q11 -8 10 0Q9 9 0 9Q-8 9 -9 0Z','#9e453b',3.5):
  F(cat?'M-15 -2Q-7 4 0 -2Q8 3 15 -3Q10 7 0 3Q-10 8 -15 -2Z':stern?'M-10 1Q-1 -7 10 0V4Q-1 1 -10 5Z':look?'M-12 -2Q-1 4 12 -3Q0 10 -12 -2Z':'M-8 -2H8V3H-8Z','#a65340')
 const face=P('M-142 1C-142 -89 -85 -142 9 -142C110 -142 158 -73 155 6C154 85 119 123 53 128C-27 133 -135 102 -142 1Z','#ffdab4',10)
 const brows=cat?'<g data-slot="browL">'+F('M-43 -4Q-4 -11 20 8Q-13 -1 -43 1Z','#9c593a')+'</g><g data-slot="browR">'+F('M85 5Q108 -11 133 -5Q105 -3 86 11Z','#9c593a')+'</g>': '<g data-slot="browL">'+F('M-67 -15Q-47 -21 -24 -12Q-41 -15 -67 -11Z',dragon?'#706a87':'#af5535')+'</g><g data-slot="browR">'+F('M81 -10Q103 -22 117 -15Q102 -17 82 -6Z',dragon?'#706a87':'#af5535')+'</g>'
 return `<g id="head" data-hero="${who}" transform="translate(128 119) rotate(-17) scale(-.644 .644)">${face}${brows}${eye(0)}${eye(1)}<g data-slot="mouth" transform="translate(54 98)">${mouth}</g></g>`
}
let costumeHead05
;(()=>{
 const ink='#0c091e',f=fill13,p=(d,c,w=10)=>edge13(d,c,ink,w),line=(d,c,w=4)=>limb13(d,c,w)
 const mirror=v=>g('scale(-1 1)',v)
 // 肤色、手指与脸沿取同一套色。不修改角色的受击表情与泪花。
 for(const skin of Object.values(wardrobe13)){
  skin.line=ink;skin.face=skin.hand='#ffdab4'
 }
 // 三种刘海都给近眼留出横向开口。发束绕过上眼缘，在鼻梁处落尖。
 const cat='#a577ed',violet='#633cad',white='#fffdf4',blue='#a9b9f2',orange='#ff8939',rust='#cb461c'
 const catCut=p('M-126 105Q-181 92 -166 39Q-196 -7 -155 -87C-117 -156 -44 -183 14 -164C125 -174 194 -60 155 55L148 21Q143 60 136 71Q149 -3 97 -57Q112 -20 126 -4Q100 -10 76 -32Q75 32 43 57L47 29Q11 11 2 -45Q-12 -5 -50 16Q-43 0 -43 -23Q-75 35 -51 79L-71 64Q-62 90 -34 97Q-85 116 -108 67L-96 107Q-124 100 -134 84Z',cat)
  +f('M-147 -29Q-151 59 -120 78L-126 34Q-106 73 -79 91Q-106 60 -86 -2L-110 21L-114 -10L-131 17ZM-27 -93Q24 -155 85 -104Q18 -140 -27 -93ZM27 -50Q57 -8 53 33Q61 -23 27 -50Z',violet)
  +f('M-43 -24Q-31 -71 2 -89Q-40 -55 -43 -24ZM2 -45L7 -70L6 -41ZM76 -32Q65 -79 30 -89Q59 -70 76 -32Z',ink)
  +p('M9 -158Q-45 -173 -53 -211C-4 -185 68 -253 60 -180Q39 -209 -2 -185Q13 -175 21 -168',cat,8)
 const catEar=p('M-157 -50Q-190 -135 -171 -209Q-92 -189 -43 -113Z',cat)
   +p('M-145 -95Q-162 -135 -156 -178L-91 -132Z','#ff9fc1',6)
   +f('M-144 -97L-155 -149L-132 -128L-136 -152L-104 -123Z',white)

 // 面向画面左。太阳花下的鬓发单独卷起，中心刘海掠过两眼之间，左右两束压眉。
 const dragonCut=p('M-139 86C-190 43 -179 -47 -145 -88Q-113 -152 -36 -156Q25 -178 92 -143C151 -119 179 -60 166 -6Q160 47 146 69Q147 2 118 -36Q120 6 116 18L112 -5Q97 17 71 24Q82 8 80 -34Q73 4 37 59L29 43L27 47Q-2 18 -10 -40Q-42 -2 -94 12Q-85 2 -85 -9C-98 28 -84 67 -48 83L-76 86L-48 98Q-96 111 -123 65L-126 87L-138 54Z',white)
   +f('M-164 -14Q-169 31 -138 61L-137 20L-121 47Q-132 3 -113 -50Q-133 -37 -143 -11Q-148 -69 -113 -110Q-156 -79 -164 -14ZM-80 -2Q-36 -37 -19 -76Q-33 -35 -80 -2ZM-3 -49Q5 0 33 38Q-4 9 -3 -49ZM76 -79Q100 -38 84 10Q109 -46 76 -79ZM134 -69Q162 -19 148 35Q178 -27 134 -69Z','#cec9f3')
   +f('M-97 12Q-105 -44 -42 -97Q-95 -40 -89 6ZM-9 -40Q-6 -84 17 -103Q-1 -73 -2 -39ZM82 -29Q72 -65 48 -88Q73 -76 82 -29ZM128 12Q126 -56 100 -78Q126 -62 128 12Z','#39294c')
   +p('M-20 -152Q2 -194 67 -181Q34 -174 8 -145Q-2 -151 -20 -152Z',white,8)
 const sunCut=p('M-145 73C-176 50 -174 -6 -157 -43Q-150 -132 -54 -154Q2 -175 63 -150C137 -133 137 -57 187 -64Q180 -48 147 -43Q166 -21 173 10Q159 2 149 -12Q177 53 134 83L142 58Q133 80 112 85Q139 50 131 -19Q117 7 84 21Q94 3 88 -31Q81 21 37 53L36 40L31 47Q-1 17 -4 -37Q-38 -2 -96 2L-77 -9Q-100 -6 -112 11Q-109 64 -63 78Q-79 83 -96 74Q-64 94 -74 118Q-85 139 -104 119Q-86 122 -91 108C-99 85 -157 106 -137 23Z',orange)
  +p('M144 7C151 48 147 52 162 72C188 105 161 138 129 120Q115 111 125 99Q128 117 144 111Q152 106 139 81Q125 55 144 7Z',orange,7)
  +f('M-147 -57Q-171 43 -146 48L-134 2Q-149 70 -105 87Q-124 64 -121 23Q-121 -12 -111 -53Q-127 -48 -140 -21Z M-87 80Q-60 98 -79 117Q-68 96 -99 81Z M-84 -12Q-27 -34 -2 -79Q-18 -36 -84 -12ZM3 -51Q6 -5 35 34Q5 15 3 -51ZM74 -84Q104 -51 89 14Q114 -36 74 -84ZM130 -54Q120 -84 98 -102Q126 -88 146 -56L136 -54Q163 -39 164 -8ZM144 40Q143 66 131 74Q150 88 150 101Q167 84 144 66Z',rust)
  +f('M-127 14Q-128 -54 -70 -84Q-116 -46 -119 15ZM-104 -8Q-59 -21 -35 -56Q-45 -28 -104 -8ZM-6 -28Q-5 -81 22 -102Q0 -73 1 -28ZM84 -26Q69 -70 35 -81Q73 -78 84 -26ZM126 -5Q124 -45 99 -64Q125 -56 126 -5Z',ink)
  +p('M-25 -151C-54 -192 -21 -209 32 -204Q77 -199 98 -155Q62 -186 2 -181Q-8 -178 -10 -155Z',orange,8)
  +f('M-30 -166Q-30 -201 26 -199Q-16 -194 -18 -165Z',rust)
 const pick=(a,info)=>typeof a==='function'?a(info):a
 const bangs={
  twinCat:catEar+mirror(catEar.replace('#ff9fc1','#65d9ff'))+catCut,
  dragon:dragonCut,apricot:sunCut
 }
 // 角色身上的发饰与仰头动作仍从原来的专用层取。小克 本体保留长发。

 // 长发以三组不同的外轮廓跟随，肩下发束伸到裙边。抬手和急停时外束先飞起，内束拖后。
 const rear=p('M-163 12Q-157 -169 -13 -164Q150 -164 161 -26Q186 57 123 102Q109 175 77 226L64 207Q41 251 -7 265Q-115 256 -144 137Z',rust)
 const fall=p('M-89 -112Q-166 -80 -159 47C-144 162 -148 249 -223 277Q-205 291 -171 285Q-189 311 -212 322Q-135 337 -89 282L-96 312Q-37 291 -18 223L-6 77Z',orange)
  +f('M-132 41Q-126 221 -197 275Q-146 267 -124 224Q-133 286 -183 316Q-127 311 -93 253L-92 273Q-62 241 -57 157Z',rust)
  +f('M-93 153Q-93 233 -139 264Q-84 236 -93 153Z',ink)
 const cast=p('M-86 -86Q-157 -63 -158 21C-156 139 -242 210 -348 157Q-345 192 -305 211Q-330 222 -372 210C-324 283 -209 262 -165 227Q-177 251 -217 273Q-118 283 -51 154L-25 61Z',orange)
  +f('M-129 24Q-143 215 -309 184Q-241 227 -166 154Q-200 219 -329 233Q-216 261 -151 188L-162 214Q-77 153 -68 91Z',rust)
  +f('M-163 108Q-190 166 -261 175Q-192 180 -163 108Z',ink)
 const drag=p('M-130 -77Q-190 45 -122 143C-86 200 -144 289 -177 319Q-135 318 -112 295L-129 340Q-44 316 -34 214L-23 100Z',orange)
   +f('M-116 70Q-78 229 -142 303Q-78 259 -72 178Q-51 234 -92 302Q-23 232 -47 122Z',rust)
 const floor=p('M-153 -34Q-198 74 -298 78Q-277 106 -239 101L-270 119Q-144 145 -82 109Q52 164 208 109L181 97L217 86Q162 97 127 -24Z',orange)
   +f('M-243 92Q-128 90 -83 13L-48 85Q-114 132 -220 111L-185 91Z',rust)
 function longHair(info){
  const {pose,face}=info
  const blown=['enterA','enterB','enterC','enterD','fistB','fistA','throwB','loft','fly','launch'].includes(pose)
  const caught=pose==='held'
  const wind=face===1||face===3||face===5||face===7
  let hair=pose==='flat'?floor+g('scale(1 .48)',rear):
   g('rotate('+(caught?(wind?7:-2):pose==='walkB'?12:pose==='walkD'?-7:pose==='wind'?18:blown?4:12)+')',blown?cast:fall)+
   mirror(g('rotate('+(caught?(wind?6:-8):blown?-9:pose==='walkA'?8:pose==='walkC'?-4:-6)+') scale(.86 .94)',blown||caught?drag:fall))+rear
  return '<g data-hair="apricot-long">'+hair+'</g>'
 }
 costumeHead05=(q,S)=>{
   const who=leadName05(q)
   if(!who)return S
   const before=S.fringe
   const fringe=info=>info.face===0?bangs[who]:pick(before,info)
   return {...S,fringe,headwear:who==='dragon'&&typeof dragonOrnament07==='function'?info=>dragonOrnament07(pick(S.headwear,info),info):S.headwear,backHair:who==='apricot'?longHair:who==='dragon'&&typeof dragonLocks06==='function'?info=>dragonLocks06(info,S.backHair):S.backHair}
 }
})()

;
