const faces=[];
const by=id=>document.getElementById(id),N=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const G=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>', P=(d,f,l='none',w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+l+'" stroke-width="'+w+'"/>',B=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>',O=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>',T=(x,y,str,size,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-family="Consolas, monospace" font-weight="bold" fill="'+col+'">'+str+'</text>'
const navy='#162b43', gold='#ffc363', ice='#8dece1'
const k='#393045',p=(d,f,l=k,w=4)=>P(d,f,l,w),line=(d,l=k,w=4)=>P(d,'none',l,w)
const sky=B(-700,-280,3000,840,'#9bd6ed')+P('M-170 177L211 147Q236 108 314 128Q325 83 407 99Q462 25 537 66Q617 53 639 108Q704 84 725 116L1140 147L941 160L778 158L745 174L310 176Z','#fff6d9')+P('M61 198L528 140L475 161L584 155L461 188Z','#fff6d9')
const skyline=P('M-600 275Q-242 31 18 167Q245 45 537 220Q747 92 1052 213Q1200 113 1695 191V419H-600Z','#a3b898')+P('M-600 309L-38 219L0 235Q264 112 544 258Q838 152 1083 253L1806 174V450H-600Z','#749891')+N(26,i=>G(i*86-451,229+i*31%69,.75,P('M0 0L78 -4L122 17V138H0Z','#b9bbac')+P('M-6 4L31 -17L75 -19L128 17L70 5Z','#847984')+B(17,21,33,28,'#7d9997')))
const inkBough04=(function inkBough04(P){
 const ink='#0c091e'
 const leaf=(dark,face,glow,low=false)=>{
  const darkLine=ink
  if(low)return P('M-125 10Q-123 -19 -94 -18Q-98 -37 -67 -48L-72 -56Q-48 -63 -32 -55Q-14 -78 16 -64Q37 -73 59 -48L70 -51L69 -41Q93 -42 103 -17L99 -14Q122 -10 126 14Q120 11 111 11Q106 38 72 37Q60 57 32 48L26 55Q-18 64 -42 40L-56 48L-55 40Q-88 44 -96 27Q-116 28 -125 10Z',darkLine)+
    P('M-122 9Q-119 -17 -90 -15Q-96 -34 -63 -46L-68 -55Q-48 -60 -31 -51Q-16 -76 17 -60Q35 -71 58 -45L67 -48L65 -37Q93 -39 100 -18L93 -11Q116 -10 122 10L108 7Q104 34 71 32Q57 53 27 40L23 49Q-13 56 -42 36L-51 41L-50 34Q-85 41 -94 23Q-109 25 -122 9Z',dark)+
    P('M-122 9Q-119 -17 -90 -15Q-96 -34 -63 -46L-68 -55Q-48 -60 -31 -51Q-16 -76 17 -60Q35 -71 58 -45L67 -48L65 -37Q93 -39 100 -18L88 -19Q74 1 52 -7L58 1Q44 9 24 -1Q15 16 -17 12L-13 18Q-35 18 -49 8L-57 14L-60 6Q-77 17 -93 1Q-108 1 -122 9Z',face)+
    (glow?P('M-84 -24Q-76 -35 -58 -38L-44 -35L-57 -34L-51 -29Q-66 -33 -84 -24M-33 -42Q-27 -49 -19 -47Q-22 -41 -33 -42Z',glow):'')
  return P('M-122 8Q-132 -12 -112 -31L-103 -31L-109 -42Q-99 -49 -84 -45Q-78 -69 -57 -63L-48 -57Q-34 -81 -14 -72Q-9 -87 16 -79Q38 -76 44 -57Q72 -69 86 -39L98 -43L95 -28Q120 -27 119 -9Q131 -3 119 16L126 26Q111 36 95 33Q88 59 53 50L49 58Q32 61 19 50Q0 73 -41 54L-56 61L-55 54Q-79 56 -90 33Q-114 35 -122 8Z',darkLine)+
   P('M-118 8Q-130 -11 -111 -29L-99 -27L-105 -41Q-96 -46 -81 -42Q-79 -64 -58 -61L-48 -53Q-33 -78 -12 -69Q-4 -87 18 -76Q36 -74 42 -53Q72 -65 85 -35L94 -39L91 -25Q115 -25 115 -7Q127 -3 114 17L121 24Q106 33 92 28Q82 53 51 45L47 53Q33 53 18 45Q-4 68 -39 49L-51 55L-50 49Q-80 52 -88 28Q-110 31 -118 8Z',dark)+
   P('M-118 8Q-130 -11 -111 -29L-99 -27L-105 -41Q-96 -46 -81 -42Q-79 -64 -58 -61L-48 -53Q-33 -78 -12 -69Q-4 -87 18 -76Q36 -74 42 -53Q72 -65 85 -35L94 -39L91 -25Q115 -25 115 -7L108 -10Q104 2 91 5L95 12Q72 18 57 8Q48 24 25 12L31 20Q7 29 -16 10Q-39 27 -69 6L-64 15Q-84 18 -101 4Z',face)+
   (glow?P('M-78 -35Q-70 -55 -56 -49Q-66 -46 -68 -39L-65 -37ZM-46 -40Q-36 -64 -10 -61L-26 -52L-18 -49Q-36 -50 -46 -40M-10 -41L2 -49L-1 -41Z',glow):'')
 }
 const bark=(light='#c78853',body='#855043')=>
  P('M-77 7Q-28 -12 -30 -34Q-18 -87 -26 -129Q-32 -161 -67 -193L-119 -224L-147 -288L-111 -271L-95 -239L-44 -212L-60 -265L-42 -331L-29 -270L-5 -210L23 -266L33 -349L64 -372L48 -263L20 -201Q72 -211 97 -261L116 -308L137 -317L128 -261L197 -307L170 -262L110 -218L95 -193Q25 -155 21 -126Q17 -69 37 -21L80 7L24 3L14 8L-11 2L-51 9L-38 1Z',ink)+
  P('M-53 1Q-26 -10 -26 -36Q-16 -85 -23 -129Q-30 -162 -62 -195L-115 -227L-139 -280L-113 -268L-98 -236L-38 -204L-57 -266L-43 -319L-33 -270L-5 -201L28 -266L36 -346L59 -362L44 -264L13 -194Q74 -202 101 -261L118 -305L130 -309L122 -253L189 -300L166 -265L104 -221L90 -196Q21 -158 17 -129Q10 -65 33 -18L64 2L23 -2L13 3L-10 -4L-37 4L-29 -4Z',body)+
  P('M13 2Q-4 -22 -6 -68L4 -43Q-2 -118 8 -146Q36 -186 83 -207L104 -221L90 -196Q21 -158 17 -129Q10 -65 33 -18L64 2L23 -2ZM-22 -162Q-39 -190 -98 -236L-38 -204L-48 -227L-7 -176L-17 -180Z M-5 -201L28 -266L36 -346L59 -362L44 -264L0 -177Z','#4f3445')+
  P('M-51 -1Q-25 -11 -26 -36Q-16 -85 -23 -129L-31 -157Q-1 -142 -11 -108L-13 -113Q-8 -72 -22 -31L-16 -38Q-24 -11 -51 -1M-103 -222L-63 -201L-44 -184L-66 -197Z',light)+
  P('M-27 -5Q-11 -15 -11 -47Q-8 -20 -19 -9ZM-3 -108Q-7 -143 15 -160Q-2 -141 -3 -108M16 -87L28 -34L14 -75Z M89 -211L67 -189L71 -195Z M-42 -202L-69 -224L-47 -211Z',ink)
 const tuft=(c,a)=>P('M-53 3L-40 -4L-58 -25Q-38 -23 -29 -15Q-28 -33 -42 -42Q-24 -42 -12 -23L-3 -49Q7 -36 7 -21Q13 -34 30 -36L21 -19L53 -26L35 -6L57 1L-7 6Z',ink)+
   P('M-44 0L-35 -3L-51 -21Q-37 -20 -26 -9Q-25 -32 -36 -39Q-24 -37 -12 -18L-3 -44Q5 -33 4 -12Q16 -33 26 -33L16 -14L46 -23L30 -5L46 -1L-6 1Z',c)+
   P('M-32 -30L-11 -12L-5 -36L-2 -16L-4 -19L2 -5L15 -20L11 -6L30 -14L21 -3H-24Z',a)
 return {leaf,bark,tuft}
})(P)
function leaves(x,y,s,shade,mid,lit){
 return G(x,y,s*1.21,inkBough04.leaf(shade,mid,mid==='#78954b'&&lit?'#abc063':'',s<.93))
}
function tree(x,y,s){
const a=(x,y,s)=>leaves(x,y,s,'#416557','#81a94f','#cee279')
return G(x,y,s,O(0,0,109,8,'#897769')+a(-118,-243,.87)+a(116,-251,.96)+p('M-60 0Q-22 -8 -27 -83L-47 -179L-123 -249L-96 -251L-42 -212L-54 -300L-22 -310L-1 -208L34 -249L68 -318L89 -302L56 -235L129 -264L132 -247L61 -205Q7 -178 16 -103L23 -35L34 -12L74 2L21 -2L-16 3Z','#876049')+P('M-44 -4Q-13 -10 -16 -90L-35 -184L-94 -235L-24 -190L-38 -258L-3 -178L41 -224L11 -180L0 -141L10 -57L-2 -66L4 -15L29 -3L-5 -13Z','#bb8653')+line('M-21 -25Q-5 -57 -20 -110M-4 -124L-11 -155L15 -188M40 -231L54 -249','#583d3c',3)+a(-95,-322,1.13)+a(112,-333,1.28)+a(-30,-396,1.53)+a(-8,-291,.79))
}
function cafe(x,y,hue,label){
let glass=N(4,j=>G(19+j*116,0,1,p('M0 206H103V345H1Z','#446073')+P('M4 265L98 221V258L6 307ZM33 305L97 267V274Z','#688f99')+line('M52 208V347M1 247L103 245',k,6)+B(4,332,96,12,'#efb971')+O(25,230,8,9,'#ffde8d')))
return G(x,y,1,p('M0 370L-4 89L474 73L493 372Z',hue)+P('M1 114L479 98V132L3 146Z','#60354438')+p('M-12 85L486 65L488 89L-13 109Z','#ffedb0')+line('M-9 115L479 98',k,4)+glass+p('M7 132L476 116L484 182L7 192Z','#365759')+T(61,169,label,38,'#fff3bc')+(x===-7?N(2,j=>G(j*115+145,0,1,N(8,i=>B(i*10,332-(i*13%22+17),8,i*13%22+17,['#c67051','#ecc079','#89a38a','#e7a474'][i%4]))+B(-6,332,90,6,k))):'')+P('M12 198H484L485 283L16 249Z','#3b233866')+N(13,j=>G(j*38,0,1,p('M1 182H39L40 223Q23 244 -1 222Z',j%2?'#ffebbb':x<10?'#397674':'#d25b45',k,2)+P('M4 185H36L32 207H0Z',j%2?'#fff6d2':x<10?'#6ea593':'#fa8361')))+line('M-3 209L493 208',k,3)+B(0,356,489,14,'#604750'))
}
const umbrella=(x,y,s)=>G(x,y,s,line('M0 -166V0M-32 1H34',k,7)+p('M-118 -110L-30 -155L2 -162L105 -121L122 -99Q88 -85 68 -103Q36 -79 7 -99Q-22 -83 -53 -103Q-85 -90 -118 -110Z','#db5442')+P('M-51 -106L-3 -159L10 -102Q-19 -85 -51 -106M14 -155L67 -105Q85 -91 114 -100Z','#fff1c6')+line('M-46 -50L-55 0M-29 -48L-25 1M-62 -84L-52 -39H-20M47 -52L56 1M33 -51L32 0M68 -84L55 -44H24',k,6)+p('M-46 -60H41V-49H-46Z','#f4ae63'))

const twist=(d,s)=>'<g transform="'+d+'">'+s+'</g>'
const outline=(d,f,w=5)=>p(d,f,'#30273d',w)
const canopy=(x,y,z,i=0)=>G(x,y,z,twist('rotate('+[-7,15,-21,6][i]+') scale(1 '+[.77,.93,.68,1.16][i]+')',leaves(0,0,1,'#34584d',['#6f984a','#83a343','#5d8848','#78954b'][i],'#c8d66b')))
function oak(x,y,s){
 return G(x,y,s,P('M-190 -12L49 -18L115 -6L206 -5L98 6L-29 9Z','#755b5a66')+canopy(-133,-246,.72,1)+canopy(105,-243,1.12,2)+inkBough04.bark('#d19758','#9f654d')+canopy(-173,-252,.79,0)+canopy(-66,-324,.96,3)+canopy(126,-330,1.11,1)+canopy(231,-254,.55,0)+canopy(67,-274,.88,0)+canopy(-125,-238,.46,1))
}
function sapling(x,y,s){
 return G(x,y,s,O(7,1,68,5,'#887068')+P('M-34 0L-10 -11Q32 -112 17 -185L-35 -234L-26 -245L20 -205L9 -290L26 -298L41 -187L88 -239L95 -227L44 -158Q36 -87 13 -9L52 2L11 6L-2 1Z','#0c091e')+
 P('M-20 -3L-7 -9Q35 -112 20 -187L-30 -234L-26 -240L24 -199L13 -288L22 -292L38 -179L87 -233L90 -228L39 -160Q33 -87 8 -8L33 0L9 1L-2 -4Z','#96593c')+P('M-8 -7Q36 -114 20 -187L26 -178Q38 -144 11 -66L15 -68L-4 -13Z','#eeb468')+
 canopy(76,-225,.5,2)+canopy(-14,-242,.59,1)+canopy(19,-301,.61,3)+canopy(93,-298,.37,0))
}
const records=G(-356,0,1,outline('M-1 359L-14 123L53 92L365 128L362 371Z','#c97055')+outline('M-15 135L-27 113L48 77L374 114L379 144L51 110Z','#f6b86c')+outline('M40 165L344 186L353 350L51 345Z','#516471')+P('M55 271L229 187L282 193L64 314ZM205 268L347 209L344 226Z','#88a6aa')+line('M112 169L119 347M265 187L276 348M47 234L343 245',k,8)+twist('rotate(6 180 126)',outline('M57 107L330 96L334 168L64 165Z','#ffe09a')+T(121,149,'RECORDS',43,'#71383d')+O(58,122,62,62,k)+O(58,122,24,24,'#df644e')+O(58,122,6,6,'#ffe6ae')+line('M10 122Q10 84 50 75M79 160L98 143','#758093',4)))
const book=G(18,0,1,outline('M-13 359L-4 60L41 62L49 29L162 32Q196 -4 243 30L420 21L421 68L454 70L440 359Z','#d78e59')+P('M6 66L51 68L56 36L170 39Q196 7 247 39L409 28L409 59L270 66L21 102Z','#f1c579')+outline('M443 100L528 167L529 323L438 353Z','#96584d')+line('M451 146L523 192M453 152L495 179','#673c40',3)+outline('M14 160L425 142L415 328L18 339Z','#3f515f')+P('M30 278L303 164L358 160L22 316ZM210 307L418 200L417 216Z','#60878b')+line('M181 197L176 339M20 243L410 225M301 207L301 331',k,8)+N(2,j=>G(j*157+35,0,.98,N(11,i=>twist('rotate('+(i%4===0?-9:1)+' '+i*12+' 330)',B(i*12,330-(i*31%32+26),10,i*31%32+26,['#bf6650','#edaa5b','#a09973','#e8c88c'][i%4])))+B(-7,332,146,8,k)))+outline('M321 359L320 194L409 183L401 362Z','#637875')+outline('M333 210L395 206L391 277L333 284Z','#abbfa8',3)+O(336,309,5,6,'#ffc24c')+outline('M-7 111L438 89L469 186Q236 202 -33 187Z','#28585d')+P('M-1 117L428 98L447 147L-17 170Z','#548d79')+N(6,j=>G(14+74*j,0,1,P('M0 115L29 113L31 162L-14 166Z','#ebd69d')))+line('M-25 169Q87 171 194 161T455 151',k,4)+twist('rotate(-4 245 89)',outline('M60 63L376 53L388 108L53 117Z','#ffe4a4',5)+T(83,100,'PAPER & INK',41,'#533444'))+line('M33 351L304 343','#773e39',6))
const diner=G(875,0,1,outline('M-26 347L-18 148L38 115L398 126L440 341Z','#f2b675')+outline('M12 190L397 186L410 325L17 334Z','#456275')+P('M22 251L143 201L207 211L21 307ZM250 299L402 214L403 260L276 316Z','#668889')+line('M72 201L66 332M218 199L231 330M321 201L339 333M17 259L406 249',k,7)+outline('M-41 185Q-35 103 30 99L397 89L450 170L452 203Q226 224 -44 206Z','#ac4643')+P('M-35 179Q-29 112 29 105L392 96L440 169L38 184Z','#e16a4b')+line('M-36 185Q137 198 444 174','#ffe693',9)+twist('rotate(-4 208 163)',G(102,120,.8,line('M31 1Q-1 -7 2 24Q4 50 30 37M56 0C35 -2 29 43 56 42C77 42 80 3 56 0ZM88 41L85 1L114 2M88 20L108 19M127 42L126 3L154 1M129 19L147 20M193 1L166 3L169 42L196 40M170 20L188 19M238 3L209 2L208 42L238 39M210 21L230 20','#fff0b9',7)))+G(340,127,.8,outline('M-55 -32Q-4 -45 42 -31Q61 -46 73 -27Q88 3 39 11Q32 34 -5 33Q-50 35 -55 -32Z','#fff1c7')+O(-6,-29,43,10,'#713b32')+line('M44 -18Q70 -30 57 -11L43 -5M-59 32Q-2 56 50 29',k,6)+line('M-16 -48Q-6 -65 -17 -70T-11 -99M4 -47Q18 -60 9 -73','#fff9dd',7)))
const pole=G(539,350,1,outline('M-8 4L-26 -266L-12 -265L12 4Z','#88604c',3)+line('M-59 -235L20 -244M-50 -247L-49 -233M7 -247L7 -239',k,6))
const wire=line('M-1280 42Q-543 231 92 63Q417 211 490 104Q959 184 1577 -8M-1280 52Q-543 244 92 72Q417 240 549 107Q975 218 1577 -8','#473646',3)
const block=B(-2200,346,5100,123,'#d7be93')+P('M457 364L578 298L689 301L903 358Z','#979392')+leaves(580,289,.57,'#507262','#8aaf62','#c8ce7e')+leaves(765,303,.87,'#42645a','#729751','#becc74')+wire+pole+cafe(-970,0,'#e2ab77','  REPAIR')+records+book+cafe(1295,0,'#9baa76','  TOYS')+diner+umbrella(1157,381,.87)
const planter=x=>G(x,396,1,leaves(2,-52,.52,'#3a6352','#638d47','#bcd562')+p('M-72 -41H76L64 0H-57Z','#b65740')+p('M-77 -46L79 -49V-33H-77Z','#ed935b')+P('M-49 -30H-15L-9 -6H-40Z','#df7750'))

const chalk=G(1021,388,.82,outline('M-39 0L-29 -106L33 -110L54 0H41L27 -59L19 -2H5L6 -17L-24 -13L-27 0Z','#b06c42')+outline('M-24 -96L24 -100L14 -29L-29 -24Z','#2b4844',3)+line('M-16 -76L14 -81M-12 -67L6 -69M-14 -40L-7 -57L3 -46L-3 -41Z','#fff1c5',3))
function tuft(x,y,s){return G(x,y,s*1.2,inkBough04.tuft('#638449','#adbd57'))}
const signs=oak(-1140,386,.89)+sapling(-688,399,.74)+sapling(45,388,.71)+oak(702,392,.86)+sapling(1518,394,.92)+tuft(660,394,.47)+tuft(761,395,.3)+tuft(-1149,391,.65)+planter(501)+chalk+twist('rotate(5 1309 395)',G(1316,386,.63,p('M-6 0L-8 -196H9L7 0Z','#6c756a')+p('M-74 -199L-29 -250H35L80 -207L81 -147L38 -105H-32L-75 -151Z','#854f47')+p('M-74 -199L-29 -250H35L80 -207L81 -168L58 -179L48 -167L16 -184L-6 -183L-31 -203L-74 -188Z','#3a384e54')+line('M-67 -197L-26 -243H33L73 -203V-150L36 -112H-30L-68 -154Z','#b59974',3)+T(-54,-161,'STOP',43,'#c4ae8c')))
const rail=B(-2200,401,5000,33,k)+P('M-2200 403L87 403L282 405L530 402L737 405L891 402L1183 406L1520 403H2560V420H-2200Z','#f1d49e')+N(31,i=>G(-2150+i*145,0,1,P('M0 420L146 419L145 430H0Z',i%9<3?'#c7584a':'#aa8372')+line('M1 419L'+(8+i*11%32)+' 403M2 420V430','#766257',2)))
const road=B(-2200,434,5100,390,'#a39493')+P('M-1900 434H2300V451L1733 447L1268 462L982 454L454 462L-129 452L-1900 464Z','#787483')+N(21,i=>G(i*209-2100,0,1,P('M0 655L73 654L69 658L86 654L126 653L115 664L36 663L30 660L17 664L-8 665Z','#edd398')+N(10,j=>G(j*37%187,(j*117+i*71)%236+449,1,P('M0 0L16 -2L11 2H1Z',j%2?'#897f84':'#bbafaa')))))+N(6,i=>G(i*643-1894,0,1,P('M-190 443L-140 456L-21 466L-46 477L94 498L116 493L89 485L149 489L168 476L128 461L204 460L234 434Z','#655b744a')+G(0,i*29%70-31,1,P('M17 595L49 576L94 571L107 562L128 565L99 580L117 594L88 578L52 582Z','#776e78'))))+P('M-2200 698L1900 696V860H-2200Z','#635864')+B(-2100,705,4110,90,'#d8bf97')




const use=(s,tr='')=>'<use href="#a'+s+'" transform="'+tr+'"/>',layer=(id,v='')=>'<g id="'+id+'">'+v+'</g>',set=(id,t)=>by(id).setAttribute('transform',t),put=(id,v)=>by(id).innerHTML=v,move=(id,x,y=0,s=1)=>set(id,'translate('+x+' '+y+') scale('+s+')')
const leaf='M990 302L1132 302Q1153 303 1169 323L1272 450Q1278 472 1260 641H994Z'
const clips='<defs><clipPath id="pane">'+P('M1003 308H1122Q1150 307 1169 331L1251 439H1007Z','black')+'</clipPath><clipPath id="hole"><path clip-rule="evenodd" d="M0 0H2172V724H0Z'+leaf+'"/></clipPath><clipPath id="panel">'+P(leaf,'black')+'</clipPath></defs>'
const van=O(1080,711,810,34,'#131c3766')+layer('cab')+use('base')+[665,1381].map(x=>G(x,621,1,'<g transform="scale(1 .92)">'+layer('w'+x,use('tire','translate(-130 -130)'))+'</g>')).join('')+layer('body',layer('pile',use('cargo'))+'<g clip-path="url(#pane)">'+layer('pass',use('girl','translate(1102 410) scale(.615) translate(-404 -248)'))+'</g>'+layer('cut')+layer('shell',use('shell')))
const panel=P('M991 302L974 315V640L993 644Z','#414968',navy,6)+P('M988 448H1272L1260 640H992Z','#8894ac',navy,5)+'<g clip-path="url(#panel)">'+use('shell')+'</g>'+P('M995 635L992 305L1130 305Q1154 305 1166 324L1270 449','none',navy,9)
put('stage',clips+layer('view',sky+layer('far',skyline)+layer('mid',inkBrush04(block,'mid'))+layer('near',inkBrush04(signs+rail+road))+layer('world',layer('skid')+layer('car',van)+layer('curb06',layer('curbShade06',O(0,0,54,7,'#1a123c45')+O(0,0,36,4,'#130d264d'))+layer('roadKid06')+layer('curbWind06'))+layer('dust')+layer('shadow',O(348,579,87,11,'#101d3477'))+layer('backdoor',panel)+__text("art/stage/curb.svgpart")+layer('hero')+layer('door',panel)+layer('impact')))+layer('hud'))
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),on=(id,a)=>by(id).style.display=a?'':'none'
function spark(x,y,r){return G(x,y,r,N(9,i=>'<g transform="rotate('+i*40+')">'+P('M-5 18L0 '+(i%2?49:76)+'L6 20Z','#ffe48d',navy,2)+'</g>')+O(0,0,15,15,'white'))}
function smoke(x,y,u){return u<0||u>1?'':'<g opacity="'+(1-u)**1.5+'">'+N(11,i=>O(x+(i-5)*(9+u*36),y-9-u*(16+i*13%43),6+(i*7%9)+17*u,6+u*14,'#fff1cd'))+'</g>'}
// 第 23 格是前保险杠与路肩相遇的一瞬。用同一条车速曲线反推鞋底横坐标。
const curbHit06=23/24
const curbX06=452-430*(1-curbHit06/1.95)**3+397+43-1500*(1-curbHit06/1.95)**1.65
function curbPass06(t){
 const f=Math.floor(t*24+1e-7),age=t-curbHit06
 const root=by('curb06')
 if(f<7||f>=43){if(root.style.display!=='none')root.style.display='none';return}
 if(root.style.display)root.style.display=''
 const u=Math.max(0,age-1/24)
 const x=curbX06+Math.min(1,Math.max(0,age*24))*40+u*1520+250*u*u
 const h=u*(1450-456*u)
 const y=513
 const z=1-.65*ease(u/.48),blink=f===23||f===24
 const key=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,3,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24][f],body=by('roadKid06')
 if(body._frame!==key){
  body._frame=key;body.setAttribute('data-lead03',["G定-0","G起-0","G起-1","G起-2","G起-3","G起-4","G起-5","G起-6","G翻-0","G翻-1","G翻-1","G翻-2","G翻-3","G翻-4","G起-7","G翻-5","G翻-6","G翻-7","G翻-7","G翻-0","G翻-1","G翻-2","G翻-3","G翻-4","G起-7"][key])
  body.setAttribute('stroke-linejoin','round');body.setAttribute('stroke-linecap','round')
  body.innerHTML=__json("art/agents/launch.json")[key]
 }
 set('roadKid06','translate('+x+' '+(y-112-h)+') scale('+z+')')
 const shade=by('curbShade06')
 shade.setAttribute('opacity',Math.max(0,1-u*2.7))
 move('curbShade06',x,y,Math.max(.24,1-u*1.6))
 const wind=by('curbWind06'),mark=blink?1:f>=25&&f<34?2:0
 if(wind._f!==mark){
  wind._f=mark
  wind.innerHTML=blink?spark(0,0,1):wind._f===2?'<path fill="#fff4cc" stroke="none" d="M-83 41Q-121 78-146 124Q-130 78-83 41M-58 81Q-79 134-110 165Q-88 135-58 81M-98 19L-149 62L-126 38Z"/>':''
 }
 if(blink)move('curbWind06',x-43,452,Math.max(.28,.77-5.8*age))
 else if(wind.firstChild)move('curbWind06',x,y-112-h,z*(.64+.41*clamp(u*5)))
}
function show(t,sub05=false){
 const a=clamp(t/1.95),scroll=1500*(1-a)**1.65,shift=135*ease((t-3.8)/1.4),drive=1100*Math.max(0,t-3.65)**2
 const x=452-430*(1-a)**3+drive,y=332,z=1+.31*ease((t-1.8)/.64)-.31*ease((t-3.55)/1.35),u=(sub05?Math.floor(t*24+1e-7)/24:t)-3.25,shake=u>=0&&u<.18?Math.sin(u*86)*(1-u/.18)*11:0
 set('view','translate('+(640+shake)+' 360) scale('+z+') translate('+(-640+213*(z-1)+198*ease((t-.15)/1.1)*(1-ease((t-1.8)/.65))-183*ease((t-1)/.38)*(1-ease((t-1.4)/.74)))+' -360)')
 for(let [id,f] of [['far',.14],['mid',.81],['near',1],['world',1]])move(id,(scroll-shift)*f)
 move('car',x-scroll-1125*.55,y-341*.55,.55);if(!sub05)on('car',drive<1600)
 let wheel=(x-scroll)/51
 for(let w of [665,1381])set('w'+w,'rotate('+wheel*57.2958+')')
 let rock=t<1.95?Math.sin(t*31)*2.6:Math.sin((t-1.95)*29)*12*Math.exp(-(t-1.95)*7)
 if(u>0)rock+=Math.sin(u*40)*10*Math.exp(-u*9)
 move('body',0,rock);move('cab',0,rock);if(!sub05)put('cab',use(t>=2.24&&t<3.45?'turn':'cab'))
 set('pile','rotate('+(rock*.31+4*Math.sin(Math.PI*clamp((t-1.47)/.49))-5*ease((t-3.65)/.45))+' 603 451)')
 let open=clamp((t-2.36)/.14)-clamp((t-3.18)/.07)
 if(!sub05){on('pass',t<2.5);put('cut',open?P('M990 438H1269L1255 637H993Z','#182740',navy,6)+P('M994 468L1103 499L1220 535L1255 612H996Z','#35435c',navy,4):'')
 by('shell').setAttribute('clip-path',open?'url(#hole)':'none')}
 for(let id of ['door','backdoor']){
 if(!sub05)on(id,open>0&&((id==='door')===(t<3.08)))
 set(id,'translate('+(452-1125*.55)+' '+(332-341*.55)+') scale(.55) translate(1272 451) matrix('+(1-.3*open)+' '+(-.22*open)+' '+(-.06*open)+' '+(1+.05*open)+' 0 0) translate(-1272 -451)')
 }
 curbPass06(t)
 if(sub05){
  if(t>=2.5&&t<2.75){
   const body=by('hero').firstElementChild,q=clamp((t-2.50)/.22)
   if(body)body.setAttribute('transform','translate('+(348+79*(1-q))+' '+(580-63*(1-q)-18*Math.sin(q*Math.PI))+')')
  }
  return
 }
 put('skid',t>1.36?P('M-90 537H'+(Math.min(x,452)-253-scroll)+' M304 537H'+(Math.min(x,452)+141-scroll),'none','#26375199',8):'')
 put('dust',smoke(185,537,(t-1.56)/.65)+smoke(348,582,(t-2.72)/.37)+smoke(187,537,(t-3.78)/.8))
 on('shadow',t>=2.5)
 let q=clamp((t-2.50)/.22),f=Math.floor(t*24)/24
 let stance=t<2.72?'跨出':t<2.81?'着地':t<2.92?'起身':t<3.08?'j4':t<3.165?'右摆1':t<3.39?'右摆2':t<3.49?'右摆3':t<4.41?'j4':t<4.84?'j1':t<4.94?'j2':t<5.12?'j3':'j4'
 let j=stance[0]==='j',s=.88*(t>5.13?1+.009*Math.sin(f*6):1)
 put('hero',t<2.5?'':G(348+79*(1-q),580-63*(1-q)-18*Math.sin(q*Math.PI),1,use(stance,'scale(.88 '+s+') '+(j?'translate(-152 -279) scale(.5)':'translate(-242 -319) scale(.5)'))))
 put('impact',u>=0&&u<.09?spark(493,438,1.14):t>=4.94&&t<5.02?spark(365,491,.78):'')
 put('hud','')
}

const white='#fff9f0'
const q=(d,f,w=4)=>P(d,f,'#211931',w),ink2='#211931',l=(d,w=3,c=ink2)=>line(d,c,w),rot=(a,v,x=0,y=0)=>twist('rotate('+a+' '+x+' '+y+')',v)
const edge=(x,y)=>y+Math.max(0,x-1030)**2/2240
function curve(y,end=2310){return 'M1030 '+y+'Q'+((end+1030)/2)+' '+y+' '+end+' '+edge(end,y)}
const corner='<defs><clipPath id="bend"><rect x="1000" y="396" width="1460" height="580"/></clipPath></defs><g clip-path="url(#bend)">'+P(curve(396)+'L2260 1530H1022V396Z','#d7be93')+P(curve(434)+'V1600H1006V434Z','#a39493')+P(curve(698)+'V1600H1014V698Z','#d8bf97')+l(curve(698),7,'#55475b')+P(curve(434,1370)+'L1370 496Q1200 454 1030 454Z','#44364a4f')+P('M922 433H1036Q1124 433 1202 447L1180 451L1204 457L1081 453L1096 458L992 455L955 451Z','#787483')+l(curve(417),34,k)+l(curve(411),15,'#f1d49e')+l(curve(425),11,'#c7584a')+P('M1003 403L1044 404L1072 405L1056 419L1004 419Z','#f1d49e')+P('M999 419L1057 419L1056 430L999 430Z','#aa8372')+l('M1055 430L1056 419L1068 404',2,'#766257')+N(6,i=>G(1040+i*169,edge(1040+i*169,657),1,rot(Math.atan(i*169/1120)*57.3,P('M0 0L110 4L118 13L1 9Z','#ffdd85'))))+N(6,i=>G(1370+i*27,edge(1370+i*27,448),1,P('M0 0L17 6L-33 189L-58 181Z','#f7ead0')))+P('M1090 549L1160 554Q1230 558 1275 593L1290 577L1311 628L1243 615L1257 603Q1215 579 1166 577L1087 571Z','#fff1bf')+N(5,i=>G(1130+i*135,edge(1130+i*135,404),1,l('M-3 0L24 -36',2,'#ae8977')))+''+l('M1600 483L1823 440M1703 556L1874 520',3,'#b99475')+'</g>'
const bendSign=G(1019,379,.77,l('M0 0L-7 -160',11,k)+l('M-1 0L-8 -160',4,'#b1b3a1')+P('M-79 -163L-6 -231L68 -164L-3 -89Z','#725047')+q('M-80 -167L-9 -235L61 -166L-8 -96Z','#e0ad56',4)+l('M-68 -168L-10 -225M-50 -147L-39 -137',3,'#f1c979')+P('M35 -149L45 -155L37 -144L19 -127L25 -139Z','#b57d43')+P('M-38 -133V-176Q-38 -190 -24 -190H-10V-205L28 -181L-10 -157V-171H-20V-133Z',k))
const gate=G(1672,386,1,q('M-8 0L-16 -192L5 -194L10 0Z','#995f42')+rot(-5,q('M-92 -189L52 -184L105 -149L55 -114L-91 -117Z','#397568')+T(-77,-138,'PARK',38,'#fff0ad')+P('M49 -173L85 -149L48 -129L60 -148Z','#ffdf8d')))
const exitFrame=112
