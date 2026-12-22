const workers05=(function drawWorkers05(){
 const k='#0c091e',tin='#41425a',paper='#ffefc7',skin='#ffd6a1',faceShadow='#d69367'
 const f=(d,c=k)=>P(d,c),edge=(d,c,w=2.6)=>P(d,c,k,w)
 const layer=(id,s)=>'<g id="'+id+'">'+s+'</g>',flip=s=>'<g transform="scale(-1 1)">'+s+'</g>'
 const hats=['#cf672b','#d44332','#328280','#ad4c43','#63528c','#815582']

 const credit='<g data-people03="workers">'
 function head(j,blink='',sleep=false){
  const source=j===5?3:j,z=j===0?.224:.225
  const [lo,top,cx]=[[40,82,284],[532,82,778],[1027,85,1281],[37,548,273],[529,550,770]][source]
  const keep=(s)=>G(0,-119,z,G(-cx,-top,1,s)), shine=(x,y,r=5)=>O(x,y,r,r,'#fffef6')
  let ink=streetArt03[source]
  if(j===5)ink=ink.replace(/#ca483a/g,'#905780').replace(/#7b392f/g,'#513251')
  let art=G(lo-2,top-2,1,ink), eyes='',shut=''
  const warm='#ffdab2',white='#fff0d2'
  if(j===0||j===1){
   // Hands and blink pivot remain on the original animation tracks.
   if(!j)art+=f('M233 143L256 138L264 125L294 123L302 136L324 135L330 164L242 178Z',white)+O(285,152,17.2,17.4,'#295575')+shine(280,148,4)
   else art+=O(805,156,17.7,17.7,'#ffad2e')+shine(800,150,3.4)
   art+=f(j?'M688 325L772 321L804 352L800 399L701 401ZM821 333L880 321L896 330L898 394L838 399Z':'M207 337L263 321L322 349L314 400L215 396ZM342 325L394 321L412 344L416 388L347 397Z',warm)
   const eye=(x,y,scale,tone,tilt)=>G(x,y,scale,rot(tilt,
    f('M-34 -5Q-31 45 8 43Q41 42 40 -7Z',white)+
    f('M1 -7C0 24 7 41 23 41Q42 40 41 -7Z')+
    f('M6 -5Q5 32 22 35Q36 35 36 -7Z',tone)+
    f('M7 20Q20 12 35 20Q31 37 22 36Q13 36 7 20Z',j?'#7193b3':'#53adc4')+
    shine(16,7,5.4)+f('M-44 -10Q-11 -18 46 -14L48 -2Q-6 -4 -42 3Z')
   ))
   shut=j?f('M704 345Q743 374 787 345Q754 394 704 345ZM835 349Q867 376 893 344Q870 394 835 349Z'):f('M217 346Q258 376 304 345Q266 394 217 346ZM352 345Q383 377 410 344Q389 393 352 345Z')
   eyes=j?eye(740,349,1,'#324566',2)+eye(850,348,.91,'#324566',5):eye(259,348,1,'#284768',1)+eye(366,348,.91,'#284768',4)
   art+=j?f('M711 390L719 383L716 392ZM722 391L731 384L727 393ZM884 393L891 388L889 395Z','#f29c80'):
    f('M222 389L231 381L227 390ZM233 389L241 381L237 391ZM396 390L404 383L401 392Z','#ef9980')
  }else if(j===2){
   if(sleep)art+=f('M1211 339L1265 329L1303 349L1314 409L1221 405ZM1346 337L1396 328L1411 346L1410 405L1350 403ZM1312 414L1349 411L1348 443L1313 441Z',warm)+
    f('M1225 362Q1261 383 1298 360Q1265 405 1225 362ZM1353 362Q1384 383 1404 358Q1389 404 1353 362Z')+O(1332,427,11,14,k)+O(1333,433,6,4,'#ea8576')
   else art+=shine(1268,364,6)+shine(1378,363,6)
  }else if(j===3||j===5){
   art+=f('M261 603L334 600L341 641L268 645Z',white)
   if(j===3)art+=shine(273,820,5.8)+shine(382,820,5.4)+
    f('M278 619L304 611L326 619L325 633L302 639L279 634Z','#a75436')+
    f('M283 620L303 615L321 619L303 623ZM302 625L305 625L304 637L301 637Z',white)
   else art+=f('M204 793L249 782L318 808L310 860L210 868ZM348 790L398 779L415 801L407 861L353 865ZM301 878L351 875L349 904L305 902Z',warm)+
    f('M216 815Q259 783 300 814Q259 803 216 826ZM350 814Q377 789 408 811L407 822Q382 806 350 814ZM308 883Q326 898 347 881Q329 911 308 883Z')+
    O(271,826,16,21,k)+O(383,824,13,20,k)+O(271,836,10,8,'#cb78a4')+O(383,833,8,7,'#cb78a4')+shine(267,818)+shine(380,817)+
    f('M277 620L325 612Q320 622 329 622L331 632L281 639Q286 627 277 630Z','#8c4c77')+f('M286 625L310 621L311 626L288 630Z',white)
  }else if(j===4){
   art+=f('M757 611L830 609L836 648L763 651Z',white)+
    f('M770 626L796 618L814 624L816 638L795 645L773 639Z','#745588')+
    f('M776 626L796 621L811 624L794 629ZM794 632L798 631L797 643L794 643Z',white)+
    f('M760 852L789 812L796 812L767 852ZM893 855L918 815L921 821L900 855Z','#335477')
  }
  return credit+keep(art)+(blink?layer(blink,keep(eyes))+'<g transform="scale(0)" id="shut14'+j+'">'+keep(shut)+'</g>':'')+'</g>'
 }
 const cuff=(x,y,r=0)=>G(x,y,1,rot(r,edge('M-14 -7L8 -9L13 3L-10 8Z',paper,2.5)+f('M-10 4L11 -3L11 1L-10 7Z','#bfa2a4')))

 function hand(x,y,r=0,s=1){
   return G(x,y,s,rot(r,
    f('M-13 4Q-16 -7 -6 -11Q-1 -14 4 -12L8 -10Q14 -10 13 -5Q16 -2 14 2Q15 5 12 8Q11 13 5 13Q-8 16 -13 4Z')+
    f('M-10 3Q-12 -5 -4 -8Q1 -11 5 -9L2 -6L8 -7Q11 -7 10 -4L6 -2L10 -2Q13 0 10 1L5 2L10 3Q12 5 9 6L4 6L9 8Q8 11 1 10Q-8 10 -10 3Z','#ffdab2')+
    f('M-9 4Q2 10 9 8Q6 12 -1 10Q-8 9 -9 4ZM-8 -2L-5 -6L1 -8L-5 -4Z','#edaa7d')))
 }

 function bust(j){
  const vest=j===0?'#2d5272':j===1?'#f9c679':'#333f60',tone=j===1?'#227e7e':hats[j]
  return f('M-48 2Q-51 -34 -26 -43Q-2 -52 27 -42Q46 -34 47 3Z')+
   f('M-45 -2Q-46 -32 -24 -40L17 -42Q41 -40 43 -1Z',tone)+
   f('M-37 -24Q-31 -30 -30 -36L-24 -42L-15 -41L-14 -23L14 -23L19 -41L30 -39L26 -21L35 2H-37Z')+
   f('M-28 -30L-25 -38L-21 -37L-17 -19H16L21 -38L26 -37L22 -20L29 0H-30Z',vest)+
   f('M-21 -37L-11 -25L-3 -28L6 -24L16 -34Z',paper)+
   f('M-16 -12L10 -12L9 -10L-16 -9Z M24 -15L17 -2L29 -1Z',j===1?'#fff2c3':'#5b7594')+
   f('M-44 -14Q-37 -19 -34 -15L-33 0L-45 -2Z M29 -24L40 -11L32 -8Z','#32204d61')+
   O(-19,-20,2.3,2.3,k)+O(19,-20,2.3,2.3,k)+O(-19,-20,1.22,1.22,'#ffca73')+O(19,-20,1.22,1.22,'#ffca73')
 }
 function serve(j){
  const object=j?G(38,-16,1,edge('M-14 7C-16 -7 -4 -25 3 -23Q16 -21 15 -1Q15 15 3 16Q-13 18 -14 7Z','#ffedb5',2.8)+f('M-9 -4Q-6 -17 2 -19Q-2 -12 -2 -5Z','#fff')+f('M7 -18Q18 -3 10 9L0 7Q12 -2 7 -18Z','#edc589')) :
   G(38,-17,1,rot(9,edge('M-14 -24H17V16L-16 18Z','#fff6dc')+f('M-11 -20H14V7L-12 8Z','#4b6d82')+f('M-11 6L12 5L3 -4L-3 1L-6 -4Z','#89aaa2')+O(5,-11,4,4,'#ffd773')))
  return bust(j)+layer('head14'+j,head(j,'eyes14'+j))+
    f('M-39 -6L-31 -13L-21 -8L-19 0L-37 1Z',hats[j])+cuff(-34,-8,15)+hand(-31,-3,8,.93)+
    layer('serve14'+j,edge('M9 -5L15 -14L31 -14L35 -5L25 4Z',hats[j],2.7)+cuff(22,-8,-25)+object+hand(30,-5,-35,1.02))
 }

 function carrier(j){
  const right=j===3
  const shoe=edge('M-29 -16L-11 -13L-10 -1Q-24 2 -40 -1Q-41 -9 -29 -16Z','#24223b',3.1)+
   f('M-37 -6Q-30 -13 -25 -11L-20 -10L-24 -8Z','#96899b')+
   f('M-37 -4Q-30 -2 -12 -4L-12 -2Q-25 0 -37 -2Z','#ffdfa0')+
   f('M-27 -13L-22 -12L-23 -8L-28 -9Z','#eee3ce')
  const legs=O(3,0,40,6,'#41233e47')+shoe+G(-7,0,1,flip(shoe))+
   edge('M-25 -37Q-6 -39 22 -37L24 -20L20 -18L25 -14L8 -11L2 -19L-7 -18L-12 -10L-30 -13L-27 -21Z',tin,3)+
   f('M-23 -33H19L21 -26L9 -24L15 -18L6 -24L-13 -22L-11 -19L-24 -22Z','#242137')+
   f('M-25 -18L-14 -17L-15 -14L-26 -16Z M9 -17L18 -18L21 -16L10 -14Z','#656483')
  // Rest, spread fingers, take weight, toss. The box itself stays on relay16.
  const palm=(x,y,a,open)=>G(x,y,.96,rot(a,
   edge(open?'M-12 4Q-15 -3 -11 -10Q-9 -14 -6 -12L-5 -7L2 -13Q6 -16 8 -11L5 -7L11 -11Q16 -12 15 -7L12 -4Q17 -6 18 -3Q19 1 13 3Q16 5 11 8Q0 14 -12 4Z':'M-12 5Q-16 -11 -7 -11L-4 -7Q7 -13 12 -9Q17 -7 14 -3Q19 0 14 4Q2 15 -12 5Z','#ffdab2',3.6)+
   f('M-10 2Q-2 8 12 3Q2 11 -9 5ZM-6 -7Q-1 -6 0 0Z','#e8a073')+
   f(open?'M5 -7L0 -4L6 -10ZM13 -5L5 -1L13 -7ZM14 3L5 3L14 1Z':'M16 -4L4 -2L14 -6ZM15 1L6 1L15 -1Z')))
  const poses=[
   ['M22 -25Q36 -21 42 -13L48 -18L56 -7Q44 2 28 -3L19 -5Z',45,-11,54,53,-18,-35,0],
   ['M20 -23Q33 -28 40 -21L48 -25L57 -13Q46 -5 39 -5L20 -6Z',48,-18,55,57,-25,-25,1],
   ['M21 -25Q37 -21 40 -13L50 -12L52 2Q41 4 35 3Q25 2 17 -6Z',50,-5,87,62,-6,5,0],
   ['M20 -24Q41 -22 44 -38L57 -31Q49 -4 24 -5Z',48,-30,34,53,-39,-53,1]]
  const arms=poses.map(([d,x,y,a,m,h,b,c],i)=>'<g id="relayArm03'+j+i+'"'+(i?' style="display:none"':'')+'>'+
   edge(d,hats[j],3)+f('M23 -18Q31 -9 39 -10Q33 -7 24 -10Z','#19173566')+cuff(x,y,a)+palm(m,h,b,c)+'</g>').join('')
  const body=G(0,-29,.81,bust(j)+layer('relayLook03'+j,rot(right?5:-5,head(j),0,-36))+hand(-31,-9,9,.94)+arms)
  return right?legs+body:flip(legs+body)
 }
 function tickets(){
  const paw=(x,y,r)=>G(x,y,.92,rot(r,f('M-12 2Q-12 -10 -2 -11Q10 -13 12 0Q13 12 2 12Q-12 13 -12 2Z')+
   f('M-9 1Q-8 -8 -1 -8Q9 -9 9 1Q10 7 5 9L4 3L2 10L-2 10L-4 3L-5 9Q-10 8 -9 1Z','#ffe4a7')+
   f('M-7 -3L-5 2L-3 -4L-1 -1L1 -7L-4 -7Z','#d3823d')))
  return    G(16,227,.93,rot(-7,f('M-34 -42L-12 -33Q-3 -35 9 -33L36 -48L31 -16Q41 18 6 21Q-34 27 -32 -11Z')+
    f('M-30 -36L-13 -30Q4 -31 11 -30L32 -42L27 -14Q31 13 6 17Q-27 20 -29 -10Z','#ffe4a7')+
    f('M-26 -30L-17 -24L-25 -21Z M18 -27L28 -35L26 -23Z','#e37e5c')+
    f('M-11 -30L-9 -16L-2 -21L5 -15L9 -29Z M-28 -8L-21 -3L-26 0Z M28 -10L19 -5L27 -2Z','#d3823d')+
    f('M-17 -11Q-12 -9 -4 -10L-12 -7L-17 -8ZM6 -10Q15 -9 18 -13L18 -9L9 -7Z M-4 -2L3 -2L0 1Z')+
    paw(31,9,-8)+paw(-21,7,14)))
 }

 function packet(x,y,r,id,s=1){
  return G(x,y,s,rot(r,f('M-32 -6L-28 -12L31 -11L32 -3L37 0L-34 2Z')+
   f('M-30 -5L-27 -10L28 -9L29 -4L32 -2L-31 -1Z',['#cd9453','#cfaf8d','#7e9da1'][id%3])+
   f('M-29 -5L30 -7L29 -4L23 -2L-29 -3Z','#ffdb9c')+
   f('M-31 -3L-29 -5L-1 -4Z M8 -10L27 -9L24 -8L7 -8Z','#92503a')+
   f('M17 -10L23 -10L23 -4L20 -6L18 -4Z',['#a3463b','#4c7480','#b75440'][id%3])))
 }
 function bays(){
  const shelved=f('M11 178L221 174L197 200H25Z M271 171L223 213L209 237H240L278 231Z','#395267')+
   f('M23 181H255L246 188L45 191Z M225 212H272L261 222H226Z','#2b394e')
  const sleeping=G(144,233,.58,clerkNatives03.post03(39))+
   packet(215,233,0,0,.9)+packet(208,224,-4,2,.8)+
   edge('M62 211Q54 206 52 211Q49 224 62 224M60 208L82 207L80 232H63Z','#365f70',2.1)+f('M63 210H79L78 213L65 214Z M64 217L67 219L67 227L65 227Z','#8ac1bf')
  const stamp=packet(69,235,0,1,.9)+packet(61,225,-5,2,.9)+packet(126,235,0,2,1.12)+
   f('M83 228L97 219L159 219L168 229L125 230Z','#d8ad7c')+
   layer('sealed05',f('M83 228L97 219L159 219L168 229L125 230Z','#f7d5a4')+O(124,224,7,3,'#b34938')+O(124,224,4,1.5,'#f1b077'))+
   f('M212 235L226 217H265L269 234Z')+f('M218 232L228 220L263 219L265 232Z','#8d5548')+f('M223 228L228 221L261 220L263 227Z','#af3436')+
   clerkNatives03.post03(40)
  const buried=clerkNatives03.post03(41)
  const closed=f('M6 170H277L273 235H8Z','#23293e')+
    f('M8 172H275L271 222L9 229Z','#536071')+
    f('M13 194L265 192L254 195L9 197Z M10 209L274 205L273 208L10 211Z M12 221L269 216L270 219L10 224Z','#384154')+
    f('M24 198L162 196L45 199Z M64 212L148 210L114 212Z M189 196L256 193L247 195Z','#818998')+
    f('M8 178L214 175L145 223L30 228L104 191L92 190L11 221Z','#7da6a822')+
    edge('M7 224L271 219L273 229L7 235Z','#39394a',2)+f('M11 226L270 221L268 223L46 226Z','#737e8a')+
    f('M124 225L130 213L160 212L168 224L160 225L158 219L133 220L132 226Z')+
    f('M127 224L132 215L159 214L164 223L161 223L158 217H132Z','#cca169')+
    G(149,229,1,rot(-11,edge('M-7 0Q-8 -12 0 -12Q8 -11 7 0','#7b6a5e',2)+edge('M-10 -4L9 -5L10 7L-9 9Z','#d39042',2)+f('M-7 -3L3 -3L-7 0Z','#f3c670')+f('M-1 -1L2 0L2 5H-1Z')))
  return N(4,j=>G(12754+295*j,0,1,
   f('M-3 257L0 176Q126 163 285 170L281 260Z','#1b1426')+
   f('M2 257L4 181Q133 170 280 173L278 257Z','#293849')+
   shelved+
   f('M3 169L281 167L281 183L212 178L109 184L4 190Z','#20182a9c')+
   f('M-6 235L42 232L274 232L289 249L-14 250Z M-2 248L280 247L278 262H1Z','#2b1a2c')+
   f('M-5 236L270 235L282 245L-10 247Z','#b57951')+
   f('M0 249L277 248L277 259L1 261Z','#7d4537')+
   f('M-1 236H112L103 238H10L-7 244Z M189 242L269 240L274 243L241 242Z','#e0a86a')+
   f('M38 249L278 247L275 252L94 252Z M3 255L95 260L0 260Z','#4a2837')+
   [sleeping,stamp,buried,closed][j]+
   G(27,192,1,rot([-4,2,-2,-6][j],
    edge('M-17 -12H18L20 11L-20 13L-21 -7Z','#744340',2.4)+
    f('M-19 -6L-15 -11L15 -10L13 -8H-14Z','#b06d47')+
    '<text x="0" y="6" font-size="17" text-anchor="middle" fill="#edba76" font-family="Consolas" font-weight="bold">0'+(j+1)+'</text>'))))
 }
 const bracket=f('M-46 -108L-38 -120L53 -121L60 -101L38 -97L25 -82L16 -65L4 -62L12 -93L-16 -94L-9 -62L-24 -57L-33 -94L-46 -96Z')+
   f('M-41 -108L-33 -116L50 -116L52 -105L29 -100L18 -74L12 -72L18 -98L-23 -100L-15 -72L-21 -73L-29 -98L-42 -100Z','#854f3c')+
   f('M-39 -108L-32 -115H42L-28 -111L-17 -108Z M-22 -100L-19 -85L-28 -100Z','#e59e59')+
   f('M51 -77Q98 -85 105 -111L125 -112L124 -50Q100 -16 53 -5L45 -21Q73 -31 85 -48Q59 -42 38 -46Z')+
   f('M56 -72Q96 -76 108 -107H120V-51Q103 -26 51 -12L50 -18Q79 -28 97 -55L50 -50Z','#3a5862')+
   f('M53 -69Q94 -74 110 -104Q107 -86 94 -80L102 -74L65 -66Z M103 -50L119 -73L118 -57L108 -41L83 -26Z','#719696')+
   f('M105 -109L123 -111L124 -68L110 -65Z')+f('M110 -106L120 -108L120 -72L113 -70Z','#b6784f')+
   O(115,-97,4,4,k)+O(115,-97,2,2,'#eaba75')+O(115,-80,3,3,k)
 const clerkNatives03=(function staffPlates03(cels){
 const item=(name,j,baseX,baseY,z,dx=0,dy=0)=>{
  const [w,h,x,y,id,svg]=cels[name][j]
  return '<g data-plate="'+name+'-'+(j+1)+'" transform="translate('+((x-baseX)*z+dx).toFixed(2)+' '+((y-baseY)*z+dy).toFixed(2)+') scale('+z+')">'+svg+'</g>'
 }
 function stack(id,plates){
  const tag='poseClerk'+id+'-'
  return '<g data-cel-set="'+id+'" data-cel-count="'+plates.length+'"><defs>'+plates.map((v,i)=>layer(tag+i,v)).join('')+'</defs><use id="clerkCel'+id+'" href="#'+tag+'0" data-cel="0"/></g>'
 }
 const row=f=>Array.from({length:8},(_,i)=>f(i))
 function show(id,i){
  const e=by('clerkCel'+id)
  if(e.dataset.cel!==String(i)){
   e.setAttribute('href','#poseClerk'+id+'-'+i);e.dataset.cel=i
  }
 }
 let issueTick=-1e6
 function issue03(v){issueTick=v}
 function counter03(i){
   const n=37+i
   return stack(n,row(j=>item('柜员',i*8+j,[155,469,782,1096][j%4],(i?917:290)+314*(j>>2),.446,1,2)))
 }
 function call03(x,e,k){
  const a=Math.floor(e*24+.001),phase=(k%76+76)%76
  const smile=phase<13?3:phase<19?4:phase<28?5:phase<32?6:phase<45?5:phase<61?4:3
  const l=x+954,d=Math.abs(l)
  let photo=d>=410?0:d<210?smile:l<0?[1,1,7,2,2,3,4,4][Math.floor((410-d)/25)]:[0,1,7,7,2,2,3,4][Math.floor((410-d)/25)]
  let egg=a< -7?smile:a<0?[4,3,2,7,7,0,0][a+7]:a<5?[1,1,7,2,3][a]:a<11?4:a<16?5:a<23?6:a<30?5:a<36?4:a<41?3:a<49?[3,2,2,7,7,1,1,0][a-41]:0
  show(37,photo);show(38,egg)
 }
 function post03(n){
   if(n===39)return stack(39,row(j=>item('打盹探头',j,[157,471,784,1097][j%4],j<4?282:595,.466,2,5)))
   if(n===40)return stack(40,row(j=>{
    const x=[114,472,822,1163,128,487,829,1181][j]
    return item('盖章出纸',j,x,j<4?278:547,.31,124,224+[0,3,13,-1,0,0,0,0][j])
   }))
   return stack(41,row(j=>item('打盹探头',8+j,159+(j%4)*313.5,j<4?879:1193,.414,146,237)))
 }
 function playPost03(v,a){
  const doze=a<30?0:a<43?1:a<51?0:a<60?2:a<65?3:a<70?4:a<78?5:a<80?6:a<87?7:a<91?6:a<95?1:0
  const strike=v<4?[1,2,2,3][v]:v<6?4:v<11?5:v<16?[4,6,6,7,7][v-11]:0
  const peek=v<2?1:v<4?2:v<8?3:v<15?4:v<17?3:v<24?5:v<27?6:v<32?0:v<45?7:1
  show(39,doze);show(40,strike);show(41,peek)
 }
 function ticketClerk03(){
  return stack(44,row(j=>item('盖章出纸',j+8,[285,639,992,1350,284,638,997,1351][j],j<4?785:1052,.408,-118,238)))
 }
 function ticketFrame03(k,tour){
  const d=tour?k+348-2180:k-issueTick
  let q=0
  if(tour&&d>=-5&&d<30)q=[1,1,2,2,3,4,5,6,2,3,4,5,5,6,7,7,0,0,1,1,2,2,2,3,4,5,5,5,6,6,6,7,7,7,0][d+5]
  else if(!tour&&d>=0&&d<26)q=[4,5,6,4,5,6,7,7,0,0,1,1,1,2,2,2,3,4,5,5,5,6,6,7,7,0][d]
  show(44,q)
 }
 const brace=[155,468,781,1094]
 function relay03(j){
   const b=j===4
   const pictures=row(i=>item('双人托箱',i+(b?8:0),brace[i%4],(b?921:294)+(i>>2)*313,.483))
   const art=stack(b?43:42,pictures)
   return O(0,0,45,5,'#3329415e')+(b?flip(art):art)
 }
 // 一次往返的周期同 03。右、左落箱仍在正弦顶点附近。加压手停顿及压膝的短落差。
 function box03(t){
   const half=12*Math.PI,round=2*half
   const phi=((t*24+half*.5+round)%round+round)%round
   const right=phi>=half,dt=phi%half
   const frameA=Math.round(dt),frameB=Math.round(dt-half)
   const cc=k=>k< -11?0:k< -3?1:k<0?2:k<2?3:k<5?4:k<7?5:k<11?6:k<15?7:0
   const v=right?43:42,w=right?42:43
   const target=(who,idx)=> {
     const W=who===42
     const abscissa=[0,0,871,1164,218,554,866,0][idx]-brace[idx%4]
     const top=[0,0,148,192,529,457,433,0][idx]-294-(idx>>2)*313
     const sign=W?1:-1
     return [(W?18395:18653)+sign*(abscissa*.483*(W?1:.91)+24),(W?366:356)+top*.483*(W?1:.91)+(W?6:3),sign*(-4)]
   }
   const qa=cc(frameA),qb=cc(frameB)
   const out=target(v,6),dest=target(w,2)
   let xyz
   if(frameA<=7)xyz=target(v,qa)
   else if(frameB>=-3)xyz=target(w,qb)
   else{
     let u=Math.max(0,Math.min(1,(dt-7)/(half-10)))
     xyz=out.map((a,i)=>a+(dest[i]-a)*u)
     xyz[1]-=204*u*(1-u);xyz[2]+=Math.sin(u*Math.PI*2)*9
   }
   return {v,w,qa,qb,xyz}
 }
 function relayPhase03(t){
   let {v,w,qa,qb}=box03(t);show(v,qa);show(w,qb)
 }
 // 过街：脚底为整人基点，另附握绳手与吸管杯口的逐格实测坐标。
 const walk=[
   ['行人',0,190,317,.622,242,224,229,130],['行人',4,185,638,.622,239,542,218,448],
   ['行人',5,462,638,.622,556,523,515,444],['行人',6,761,638,.622,880,507,813,442],['行人',7,1066,638,.622,1183,506,1116,442],
   ['过街步态',0,183,349,.566,278,224,228,154],['过街步态',1,544,349,.566,640,224,590,154],
   ['过街步态',2,906,349,.566,1002,224,952,154],['过街步态',3,1267,349,.566,1363,224,1313,154],
   ['过街步态',4,177,696,.566,281,571,216,514],['过街步态',5,539,696,.566,649,553,571,512],
   ['过街步态',6,901,696,.566,1015,534,926,499],['过街步态',7,1263,700,.566,1379,514,1288,481],
   ['行人',8,155,970,.622,286,813,210,756],['行人',9,455,975,.622,584,815,506,758],
   ['行人',10,747,970,.622,873,815,794,756],['行人',11,1040,975,.622,1165,815,1087,758],
   ['过街步态',8,174,1055,.566,295,884,199,850],['过街步态',9,535,1055,.566,657,881,561,850],
   ['过街步态',10,897,1059,.566,1018,880,923,846],['过街步态',11,1259,1055,.566,1380,884,1285,850]
 ]
 function walker03(){
  return stack(45,walk.map(([name,i,x,y,z])=>item(name,i,x,y,z)))
 }
 function dog03(){
  return stack(47,[0,1,2,3].map(j=>item('行人',j+12,[158,451,746,1040][j],1192,.417)))
 }
 function pace03(at,x,dx,enter,cross,lead,porch){
   const fast=[13,13,14,14,15,15,16,16],slow=[5,5,6,6,7,7,8,8]
   let q=0
   if(enter>0&&enter<1)q=slow[Math.floor((x-197)/9.5)%8]
   else if(at>=3.18&&at<3.91)q=[1,1,2,2,2,3,3,3,4,4,4,4,17,17,18,18,19,19][Math.floor((at-3.18)*24)]
   else if(at>=3.91&&at<6.64)q=at<6.21?fast[Math.floor((at-3.91)*24)%fast.length]:[19,19,20,20,18,18,19,19,20,20,17][Math.floor((at-6.21)*24)]
   else if(at>=6.64&&at<7.01)q=[12,12,11,11,10,10,9,9,1][Math.floor((at-6.64)*24)]
   else if(at>=7.01&&porch<1)q=slow[Math.floor((x-782)/9.5)%8]
   const dogRun=lead>0&&at<8.4||enter>0&&enter<1
   const dog=dogRun?[0,1,1,2,2,3,3,0][Math.floor(dx/5.5)%8]:at>=2.8&&at<3.2?2:0
   show(45,q);show(47,dog)
   const [,,ox,oy,z,gx,gy,cx,cy]=walk[q]
   return [(gx-ox)*z,(gy-oy)*z,(cx-ox)*z,(cy-oy)*z]
 }
 // 帘后的整手与狐尾在同一张中，包括错拿的钥匙。出入只越过固有的帘边。
 function fox03(){
   return stack('38B',Array.from({length:16},(_,i)=>item('狐尾取钥',i,221+[0,380,760,1140][i%4],[132,386,638,891][i>>2],.69)))
 }
 function rummage03(f){
  let q=f<2?15:f<4?15:f<6?0:f<8?1:f<10?2:f<12?3:f<14?2:f<16?4:f<18?5:f<20?6:f<23?7:f<24?8:f<26?9:f<28?10:f<31?11:f<53?[12,12,13,13,10,11][(f-31)%6]:f<57?14:15
  show('38B',q)
  const offset=f<11?[200,200,165,132,96,63,39,22,11,5,2][Math.max(0,f)]:f<55?0:[1,3,7,16,34,61,91,131,167,195,205][Math.min(f-55,10)]
  return offset
 }
 return {fox03,rummage03,counter03,call03,post03,playPost03,ticketClerk03,ticketFrame03,issue03,relay03,box03,relayPhase03,walker03,dog03,pace03}
})(__json("art/stage/workers.json"))
 return {bays,carrier,tickets,serve,bracket,...clerkNatives03}
})()
