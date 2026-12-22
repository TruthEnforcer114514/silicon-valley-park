// 两套试穿件只验证不同轮廓，均不指向具体模型娘或固定反抗方式。
;(()=>{
 const berry=dark12,indigo=dark12,peach='#fff0e8'
 const lilac='#c9a4ea',paper='#fffaf6',shade='#966abe',gold='#ffca54'
 const p=(d,c=paper,w=2.68)=>edge13(d,c,berry,w)
 const m=(d,c=paper,w=2.68)=>edge13(d,c,indigo,w)
 const fit=(source)=>source.replaceAll('#472b43',berry).replaceAll('#f6f4fb','#d6b4f4').replaceAll('#e1dfed','#ae84d5').replaceAll('#c9c6dd','#966abe').replaceAll('#877990','#855e9c').replaceAll('stroke-width="4"','stroke-width="8.7"').replaceAll('stroke-width="3.6"','stroke-width="8.4"').replaceAll('stroke-width="3"','stroke-width="6.6"')
 const prev=hair01.front.lastIndexOf('<path')
 const fitHair=(val)=>g('translate(-247 -242)',fit(val))
 const clip=fitHair(hair01.front.slice(prev)).replaceAll('#fffdfa',gold)
 addOutfit13('hood',{downFace:makeDown22(true),
   name:'短发帽衫',labelTop:95,line:berry,arm:'#eed5ff',leg:'#523d69',hand:peach,face:peach,handBorder:2.6,limbBorder:2.7,sleeveWidth:18,legWidth:15,
   backHair:fitHair(hair01.back),
   fringe:fitHair(hair01.front.slice(0,prev).replace(/<path [^>]*fill="#(?:fffdfa|fff)"[^>]*\/>/g,'')),
   headwear:clip,
   upHair:p('M-10 -157C-18 -225 96 -219 102 -176C131 -244 -32 -262 -34 -167Z','#d6b4f4',7.8)+
    p('M-188 18Q-213 -31 -179 -85Q-190 -72 -209 -91Q-178 -92 -166 -120C-131 -177 -54 -197 -10 -168Q55 -200 126 -144Q169 -108 178 -57Q183 -25 203 -28Q194 -10 174 -16Q186 19 153 44Q164 31 148 -8L130 -32Q147 -24 145 -70L109 -99Q96 -66 67 -68Q74 -84 50 -96Q34 -119 26 -125Q10 -100 -7 -98Q0 -111 -10 -118Q-31 -82 -59 -78L-50 -99Q-75 -101 -90 -81Q-112 -68 -135 -74Q-132 -54 -147 -32L-153 15Q-171 2 -172 -17Z','#d6b4f4',8.7)+
    fill13('M-190 -73Q-187 -39 -171 -47L-159 -13L-150 -61L-138 -87Q-166 -69 -157 -120ZM-125 -87Q-78 -88 -56 -127L-62 -102Q-90 -72 -125 -87ZM62 -133Q116 -97 122 -118Q121 -103 142 -84L110 -108L83 -88ZM161 -83L157 -43L181 -32Z','#ae84d5'),
   upWear:g('translate(0 -48) rotate(-9)',clip),
   mouth:edge13('M-14 -3C-13 7 -3 7 0 -1C4 6 13 6 14 -4','none',berry,3.7),
   torso:()=>p('M-22 37L-24 54Q-16 59 -1 56L0 52L2 57Q14 59 23 55L22 37Z','#573b74')+
     p('M-17 1Q-25 10 -22 26Q-28 37 -23 48Q-2 54 23 48Q27 41 22 26Q25 7 13 1L0 -4Z','#eed5ff')+
     fill13('M-23 41Q0 48 23 41L22 47Q-1 53 -22 47Z','#ccabe5')+
     limb13('M2 13L3 49M-14 39L-10 31H11L16 39L14 42H-14Z','#a780bc',1.45),
   accessory:()=>p('M-20 13Q-35 6 -23 -4Q-10 -5 1 4Q23 -10 26 5L20 14L6 10L2 15Q-8 8 -20 13Z',lilac)+
     limb13('M-5 12V21M10 11V21',shade,1.5)+p('M2 9L7 15L3 21L-2 15Z',gold,1.45),
   sleeve:({base,pin})=>base+pin(.81,p('M-10 -2Q0 -5 10 -2L9 3Q-1 1 -9 4Z',lilac,1.7)),
   stocking:({base,pin})=>base+pin(.66,p('M-8 -3Q0 -1 8 -3V2Q1 5 -8 2Z',paper,1.4)),
   foot:()=>p('M-13 0Q-11 -5 -5 -5L-1 -8L7 -7Q11 -4 10 5Q-4 8 -14 4Z',lilac)+
     limb13('M-12 2H8M-4 -3L1 -2',paper,1.7)
 })
 // 第二套独立的发包、齐刘海、蝴蝶结与裙摆，使用相同头心、肩肘和鞋底定位。
 const green='#7ee0d9',deep='#288b99',dark='#2b476c',coral='#ff7880',ice='#d8fff4'
 const a=(d,c=green,w=8.8)=>m(d,c,w)
 const bun=g('translate(-144 -83) rotate(-18)',a('M-28 38C-89 25 -69 -53 -21 -55C12 -81 72 -39 50 15Q37 49 -28 38Z')+
    fill13('M-51 -31Q-33 11 41 -17Q23 38 -22 36Q-63 26 -51 -31Z',deep)+
    a('M-45 2Q-22 40 32 36L38 49Q-27 58 -52 10Z',coral,6.7))
 const rear=bun+g('translate(265 -10) scale(.79 .79)',bun)+a('M-153 66Q-192 -16 -142 -97Q-83 -181 24 -160Q148 -149 161 -40Q192 79 136 120L143 102Q81 167 -28 139Q-119 163 -149 114L-147 129Q-181 109 -166 38Z',deep)
 const bangs=a('M-143 110Q-177 84 -169 -6Q-167 -144 -35 -162Q95 -184 148 -92Q175 -43 157 51L143 38L136 2L106 10L90 -23L90 13Q70 21 41 14L20 -32L16 11Q-15 22 -44 16L-56 -4Q-65 29 -67 60L-76 111L-101 91L-95 126Q-123 120 -134 65Z')+
    fill13('M-154 74Q-168 -35 -111 -85Q-145 -3 -107 90L-122 68L-123 51L-138 29L-143 94Z',deep)+
    fill13('M-52 -30L-39 10L11 6L17 -39L3 1L-32 3ZM39 -4L48 10L88 7L86 -33L76 1ZM112 -18L120 2L136 -5L141 -39L132 -17Z','#58c3c1')+
    limb13('M-56 -4L-59 -40M19 -31Q12 -68 -2 -83M90 -23Q89 -51 77 -63M-103 92Q-121 66 -104 5','#348c9e',3.6)
 const flower=a('M-110 -57L-75 -70L-68 -49L-95 -38L-81 -11L-101 -3L-116 -29L-136 -17L-146 -36L-125 -47L-137 -67L-118 -76Z',coral,5.7)+oval13(-108,-41,9,10,paper,indigo,4)
 addOutfit13('sailor',{
   name:'双髻水手服',labelTop:77,line:indigo,arm:paper,leg:'#334160',hand:peach,face:peach,handBorder:2.6,limbBorder:2.7,sleeveWidth:15,legWidth:14,
   backHair:rear,fringe:bangs,headwear:flower,
   upHair:a('M-156 7Q-193 -78 -130 -135Q-68 -194 21 -170C111 -172 172 -121 178 -29L160 -9L147 -61L112 -89L101 -67L56 -78L39 -111L30 -84L-25 -84L-44 -103L-52 -78L-113 -75L-126 -57L-129 -22Z')+
     fill13('M-154 -82L-136 -41L-125 -94L-106 -82L-83 -94L-95 -110Q-131 -88 -154 -82ZM-41 -119L-24 -94H19L26 -126L2 -101H-20Z','#58c3c1'),
   upWear:g('translate(-5 -66)',flower),
   mouth:edge13('M-11 -2Q0 8 11 -4','none',indigo,3.7),
   torso:()=>m('M-19 28L-30 52Q-1 62 30 52L20 27Z',dark)+
     limb13('M-19 50L-14 40M-7 54L-5 41M6 54L6 41M18 51L15 41','#6081a0',2)+
     limb13('M-26 50Q0 57 26 50',green,1.35)+
     m('M-16 -2Q-27 3 -19 24L-21 37Q-2 41 21 37L18 21Q26 5 17 -2Z',paper)+
     m('M-20 31Q-7 34 20 31L21 37Q1 42 -21 37Z',dark,1.7),
   accessory:()=>m('M-21 2L0 21L20 4L11 -3L-10 -4Z',dark)+limb13('M-15 4L0 16L14 4',ice,1.6)+
     m('M-4 15L-12 12L-10 24L-3 21L-6 31L0 28L6 30L3 21L10 24L12 11L4 15Z',coral,1.7)+oval13(0,17,3.7,3.7,'#ffe49c',indigo,1.45),
   sleeve:({base,pin})=>base+pin(.74,m('M-8 -4H8V5H-8Z',dark,1.4)+limb13('M-6 -.3H6',green,1.5)),
   foot:()=>m('M-13 0Q-10 -5 -3 -4L7 -8Q11 -5 10 4Q2 7 -13 5Z','#31516b')+fill13('M-10 0L-2 -2L1 1H-10Z',green)+limb13('M-10 3H8',ice,1.4)
 })
 // 共用小克的脸沿墨线，不改变各自的嘴型和表情位置。
 for(const key of ['hood','sailor'])wardrobe13[key].faceInks=(frame)=>wardrobe13.apricot.faceInks(frame)
})()

// 白模试装，仅短发小 小克。衣装、表情、敌方行动互不依赖。
;(()=>{
 // 与鲸鲸统一墨线。头发仅用橘色和内侧发束的暗橘色。
 const ink=dark12,deep='#25203a',body='#29263d',dark='#1f1b32',gold='#ffc875',hot='#ea692d'
 const skin='#ffebd7',paper='#fffdf4',pale='#ffe6ad'
 const shape=(d,c,w=8)=>edge13(d,c,ink,w),p=(d,c,w=2.75)=>edge13(d,c,ink,w),f=fill13,l=limb13
 const wrap15=s=>g('matrix(-.592 .058 .032 .55 311.45 -280.5)',s)
 const apricot='#ff933f',shadow='#db5427'
 const lock=(d,c=apricot,w=15.5)=>edge13(d,c,ink,w)
 // 统一外轮廓。发束分缝用收尖的色块，耳侧和后颈的暗部只留一档。
 const rear=wrap15(lock('M251 445C275 178 429 168 559 189C743 170 800 268 838 426C938 509 924 593 847 628Q870 595 870 558Q850 622 808 651Q827 616 808 582Q749 708 649 696L613 682Q487 740 374 694Q303 692 282 648Q268 689 227 668Q265 657 238 572Z',shadow,16))
 // 眉心主束与两侧鬓发共用轮廓，随白模的头部旋转。
 const left21='M566 183C473 119 351 177 278 280C224 354 192 359 156 334Q167 375 221 379C166 399 142 462 177 507Q170 448 228 425Q197 459 217 502Q165 546 135 502Q141 551 209 548Q130 626 216 651Q175 605 243 541Q235 652 334 707Q293 669 295 621Q327 666 357 663'
 const temple21='C286 622 250 526 307 429C286 494 278 556 318 599C296 515 371 494 390 408'
 const swept21='C286 616 252 514 307 429Q289 491 335 535C324 472 368 463 390 408'
 const sweep21='C543 430 598 464 648 489Q644 466 626 435Q654 489 689 508'
 const curl21='Q675 608 588 640Q627 653 673 609'
 const shortCurl21='Q691 593 628 612Q645 624 673 609'
 const right21='C614 668 616 708 647 737C621 653 730 668 722 577Q745 616 709 655Q779 627 751 554Q801 617 742 681Q819 659 798 536Q848 597 811 664Q899 612 854 505Q904 558 873 611C1005 541 860 495 842 420C810 368 814 260 716 198Q644 154 566 183Z'
 const part21=f('M469 265C455 247 431 248 388 305Q431 265 469 265ZM474 261Q504 221 575 290Q518 250 474 261Z M505 374Q493 315 471 278Q504 313 521 369Z M299 427Q319 384 352 350Q323 394 309 448Z M382 417C376 349 427 297 447 281Q394 348 398 414Z M626 452Q594 383 528 311Q600 372 634 430Q646 451 648 481Z M681 498Q713 518 749 499Q727 524 682 519Z',ink)
 const warmth21=f('M248 368Q344 308 387 229Q344 323 248 368ZM383 231Q429 188 496 194Q444 205 383 231ZM553 210Q622 181 698 275Q634 214 553 210ZM266 489Q243 566 292 622Q253 598 266 489ZM816 519Q854 584 825 640Q838 580 816 519ZM588 326Q671 403 734 404Q655 427 588 326ZM325 477Q329 383 404 311Q352 373 325 477Z',shadow)
 const tuft16=lock('M565 210C539 133 447 114 389 149C473 80 627 92 565 210Z',apricot,15.5)
 const fringe21=(side,center,curl,fork)=>wrap15(lock(left21+side+center+sweep21+curl+right21,apricot,16.3)+warmth21+part21+f(fork,ink)+tuft16)
 const calm21=fringe21(temple21,'C398 474 420 526 460 549Q450 526 450 503Q468 547 492 565C525 506 537 426 513 368',curl21,'M452 520Q430 470 428 440Q426 483 456 530Z')
 // 直拳和摆拳的发梢随头抬起，留出表情和眼泪。收拳仍用同一格。
 const tossed21=fringe21(swept21,'C403 462 420 486 453 497Q446 482 446 467Q464 494 494 511C521 466 528 414 513 368',shortCurl21,'M450 482Q429 446 426 412Q426 462 451 488Z')
 const band15=lock('M779 319L892 332L868 384L888 435L837 427L859 527L814 506L790 570L760 469L724 396Z','#29263d',13.6)+lock('M764 394L798 399L814 534L790 519L759 552Z',paper,10.8)+f('M832 342L873 350L834 370ZM826 445L844 491L830 482Z',gold)
 const blossom=Array.from({length:10},(_,i)=>g('rotate('+(i*36-12)+')',lock('M-17 -23Q-32 -46 0 -84Q29 -43 16 -24Z',i%2?'#ef9437':'#ffc466',9.4)+f('M-6 -30L0 -71L6 -34Z',paper))).join('')
 const flower=wrap15(band15+tr(766,354,flowerArt08=blossom+oval13(0,0,37,37,paper,ink,9.2)+oval13(0,0,26,26,hot)+f('M0 -25Q-3 -3 -24 0Q-2 2 0 24Q3 2 23 0Q4 -3 0 -25Z',paper)))
 // 上勾拳抬脸，远侧露额，鬓发从眼角外侧绕到日芒发夹下。
 const crown21=lock('M-29 -208C31 -240 94 -224 146 -187Q201 -150 232 -182Q224 -149 180 -151C228 -136 242 -110 233 -92Q219 -122 171 -121Q226 -27 253 -74Q236 -36 161 -79Q180 -26 110 4Q135 -40 92 -95Q90 -78 76 -74Q85 -114 54 -139C56 -111 41 -91 19 -83L23 -98Q16 -87 4 -81C-13 -104 -16 -119 -12 -146Q-42 -113 -94 -108Q-88 -115 -83 -120Q-103 -109 -121 -111Q-124 -76 -103 -52Q-128 -57 -142 -81Q-147 -62 -133 -32Q-196 -54 -182 -96Q-217 -71 -174 -22Q-215 -31 -212 -77Q-239 -49 -226 -34C-280 -73 -233 -119 -187 -158C-171 -208 -97 -242 -29 -208Z',apricot,9)
 const split21=f('M5 -183Q31 -201 55 -171Q31 -189 5 -183Z M2 -183Q-12 -197 -52 -171Q-15 -186 2 -183Z M26 -175Q57 -156 59 -131L49 -133Q47 -156 26 -175ZM1 -176Q-12 -159 -8 -136L-16 -142Q-16 -163 1 -176Z M-87 -124Q-52 -130 -20 -168Q-40 -134 -87 -116Z M22 -94Q33 -109 35 -125L21 -103Z',ink)
 const color21=f('M164 -148Q120 -194 70 -192Q108 -185 164 -148ZM-39 -195Q-92 -210 -123 -171Q-76 -200 -39 -195ZM-40 -168Q-71 -147 -107 -146Q-72 -137 -40 -168ZM151 -41Q159 -72 131 -106Q144 -79 136 -63Q126 -81 122 -85Q144 -51 123 -13Q141 -21 151 -41ZM-195 -118Q-250 -85 -235 -58Q-245 -84 -195 -118Z',shadow)
 const tuft18=lock('M-29 -196Q8 -255 103 -238C42 -285 -68 -266 -29 -196Z',apricot,8.6)
 const up=crown21+split21+color21+tuft18
 const band=p('M-11 0L-10 -1L-1 1L8 -2L10 5Q-3 9 -11 5Z',body,1.8)+l('M-9 3Q-2 6 8 3',gold,1.5)
 const volume=p('M-10 -13L9 -13L9 11L-6 13L-10 11Z','#6b3431',1.9)+
    p('M-9 8L8 7L10 10L-6 12Q-10 12 -9 8Z',pale,1.25)+l('M-6 -11V6M6 -10L6 4',gold,.94)+
    f('M0 -9L1 -5L5 -5L2 -2L4 2L0 0L-3 2L-2 -2L-5 -5L-1 -5Z',gold)+f('M3 9L5 9L6 16L4 14L2 16Z',hot)
 const book=g('scale(1.11 1.13)',volume)
 // 每格单独定下左摆、右摆、中心下垂和前片偏移。单位是未缩放的躯干坐标。
 const hems={
  held:[-34,69,33,68,78,-2],rest:[-41,66,40,66,75,0],
  walkA:[-51,56,37,67,73,-4],walkB:[-35,63,35,60,71,-2],walkC:[-49,57,42,65,74,-3],walkD:[-33,62,41,66,73,4],
  hitA:[-34,68,43,54,70,5],hitB:[-42,55,42,54,63,-1],wind:[-41,65,42,57,72,5],
  fistA:[-47,52,36,66,69,-7],fistB:[-47,48,42,69,68,-7],gasp:[-45,48,35,58,64,-8],coil:[-46,40,34,51,55,-8],
  fly:[-33,57,37,62,70,6],latch:[-27,62,24,59,68,-1],flat:[-24,63,20,59,69,0],
  throwA:[-37,71,40,61,75,5],throwB:[-48,47,44,67,67,-6],
  drawFlare:[-44,49,38,54,62,-4],flare:[-51,52,43,68,68,-7],flareUp:[-50,55,45,70,72,-4],
  enterA:[-44,47,45,51,65,-2],enterB:[-44,44,37,55,66,-6],enterC:[-52,38,50,66,65,-11],
  enterD:[-45,49,43,47,64,-5],enterE:[-42,45,37,55,65,-8],enterF:[-52,39,52,64,65,-12],
  guard:[-47,58,43,65,72,-2],stagger:[-33,71,47,53,72,9],loft:[-43,59,36,53,67,5],
  throwArc:[-42,51,38,52,66,-11],throwCurl:[-43,44,38,46,58,-9],
  stream:[-38,68,31,67,78,-3],tumble:[-35,50,40,55,65,4],windNear:[-42,42,37,47,54,-4],windFar:[-36,43,39,46,55,2],fastball:[-39,48,39,48,57,0]
 }
 function skirtCell([L,A,R,B,D,C]){
   const XY=(u,t,z=0)=>{
     let k=u<0?-u:u
     const h=D+(u<0?A-D:B-D)*k*k
     const x=C*(1-k)+k*(u<0?L:R)
     return [Math.round(18*u+(x-18*u)*t),Math.round(27+(h-27)*t+z)].join(' ')
   }
   const P=(...a)=>XY(...a)
   let fold='M'+P(-1,1)+'Q'+P(-.97,1,5)+' '+P(-.8,1,4)
   for(let j=-8;j<8;j+=2)fold+='Q'+P((j+1)/10,1,9)+' '+P((j+2)/10,1,4)
   fold+='Q'+P(.98,1,5)+' '+P(1,1)+'L18 25H-18Z'
   let u=P(-1,1),v=P(1,1)
   const hem=(a,b,z=0)=>'Q'+P((a+b)/2,1,z-(a-b)**2*(D-(a<0?A:B))*.24)+' '+P(b,1,z)
   return p(fold,paper,2.64)+
    p('M-18 24Q'+P(-.95,.57)+' '+u+hem(-1,0)+hem(0,1)+'Q'+P(.95,.51)+' 18 24Z',dark)+
    l('M'+P(-.94,1,-4)+hem(-.94,-.45,-4)+' M'+P(.58,1,-4)+hem(.58,.94,-4),gold,1.45)+
    p('M-9 25L'+P(-.61,1)+hem(-.61,0,1)+hem(0,.45,0)+'L6 25Z',paper,1.75)+
    f('M-6 32L'+P(-.26,.9)+'L'+P(-.42,.9)+'Z M0 34L'+P(.2,.88)+'L'+P(.05,.95)+'Z','#edceb9')+
    p('M6 25L13 25L'+P(.71,1,-1)+hem(.71,.34)+'L'+P(.29,1,-4)+'Z',hot,1.7)+l('M'+P(.38,1,-5)+'L'+P(.63,1,-5),gold,1.35)+
    p('M-19 25Q'+P(-1,.4)+' '+P(-.94,.65)+'Q'+P(-.56,.56)+' -8 24Z M12 25Q'+P(.7,.52)+' '+P(.96,.53)+'L18 25Z',paper,1.58)
 }
 const skirts=Object.fromEntries(Object.entries(hems).map(([k,v])=>[k,skirtCell(v)]))
 function stockings({pose,side,w,atT}){
   const ch=poses12[pose][0],[X,Y]=atT(1),[lo,hL,hi,hR,h]=hems[pose]
   const ang=ch[2]*Math.PI/180,c=Math.cos(ang),s=Math.sin(ang)
   const ex=(X-ch[0])*c+(Y-ch[1])*s
   const k=ex<0?Math.max(lo+12,ex*.69-3):Math.min(hi-12,ex*.69+3)
   const j=Math.max(32,(ex<0?hL:hR)-10)
   const a=putPoint12(ch,side*8,34),b=putPoint12(ch,k,j),m=putPoint12(ch,(k+ex)*.5,j+(h-j)*.42)
   const d='M'+a.join(' ')+'L'+b.join(' ')+'Q'+m.join(' ')+' '+X+' '+Y
   return l(d,ink,w+5.45)+l(d,'#f4dfcf',w)
 }
 function dress({pose}){
   const skirt=skirts[pose]
   return skirt+p('M-18 -5Q-25 8 -20 17L-18 28Q0 34 18 28L21 12L16 -4Z',paper)+
    p('M-19 20Q-1 24 19 19L20 29Q3 35 -19 30Z',body,1.8)+
    oval13(-13,25.5,1.6,1.6,gold)+oval13(10,25.5,1.6,1.6,gold)
 }
 const shoulders=p('M-14 -5L-15 2L-24 11L-25 17Q-16 19 -6 8L0 10L10 16L20 16L27 12Q27 4 16 -2Z',paper,2.3)+l('M10 11L16 13L24 10','#f5a55d',1.5)
 const cape=shoulders+
  p('M-7 5L-14 16L-5 14L0 19L3 14L9 15L3 4Z',deep,1.5)+
  p('M-3 -2L3 2L1 8L-4 10L-9 6L-8 1Z',hot,1.6)+oval13(-3,4,2.7,2.7,gold)
 // 裁线埋在本格的深色镶边里，沿裙角伸到轮廓外。对整条腿和鞋生效。
 function underHem(pose,id,ch,legs){
   const [L,A,R,B,D,C]=hems[pose],key='hem'+id+'_'+pose
   const d='M-165 '+A+'L'+L+' '+(A-1)+'Q'+(L*.52+C*.48)+' '+(D-3)+' '+C+' '+(D-3)+'Q'+(R*.52+C*.48)+' '+(D-3)+' '+R+' '+(B-1)+'L165 '+B+'V170H-165Z'
   return '<defs><clipPath id="'+key+'"><path transform="translate('+ch[0]+' '+ch[1]+') rotate('+ch[2]+')" d="'+d+'"/></clipPath></defs><g clip-path="url(#'+key+')">'+legs+'</g>'
 }
 function ankles(pose,lf,ln){
   const heel=[32,-23,48,0,-48]
   if(pose==='enterB')return [lf,heel]
   if(pose==='enterE')return [heel,ln]
   if(pose==='walkD')return [lf,[-9,-11,21,-5,-32]]
   if(pose==='windFar')return [[-42,-32,-21,-42,-63],[29,-36,12,12,-78]]
   return [lf,ln]
 }
 const shoes=p('M-14 2Q-13 -5 -4 -5L5 -10L9 -7L10 4Q-1 7 -14 5Z',body)+p('M-6 -5L-2 -1L3 -5L6 -8L1 -9Z',paper,1.22)+l('M-10 2H6',gold,1.1)
 // 头部正侧各格的原始倍率不同，保持眉、嘴、眼心和挨打褶线的位置。
 function faceInks16(frame){
   return frame.replace(/stroke="#(?:100d23|472b43|36213b|4c213f)"/gi,'stroke="'+ink+'"')
    .replace(/stroke="#0c091e" stroke-width="(6\.7|4\.3|6\.3|4|3|5)"/g,
     (_,n)=>'stroke="'+ink+'" stroke-width="'+({'6.7':9.1,'4.3':5.85,'6.3':10.8,4:5.95,3:4,5:6.25})[n]+'"')
 }
 addOutfit13('apricot',{
   name:'短发小 小克',labelTop:78,line:ink,arm:paper,leg:'#f4dfcf',face:skin,hand:skin,sleeveWidth:16.5,legWidth:14,limbBorder:2.72,handBorder:2.6,faceInks:faceInks16,
   backHair:({face})=>face===7||face===8?rear+shape('M-187 -64Q-164 -163 -61 -172Q46 -219 138 -121L98 4L-145 -1Z',shadow,7.8):rear,fringe:({face})=>face>0&&face<7?tossed21:calm21,headwear:flower,upHair:up,upWear:g('translate(-21 -85) scale(.92 .92)',flower),
   torso:dress,stocking:stockings,ankles,underHem,accessory:({pose})=>cape+turn12(pose==='held'?-7:pose==='flat'?-4:-10,Math.min(39,hems[pose][4]-21),pose.startsWith('enter')?8:pose==='flat'?-6:14,book),
   sleeve:({base,pin})=>base+pin(.74,band),foot:()=>shoes
 })
})()

// 试穿只改当前个体的外观。追加试装可在注册表中增加一个条目。
let houseLook13='apricot', roster13=''
const looks13=Object.keys(wardrobe13),lookOrder13=['bare','apricot','hood','sailor','mix']
function spawnLook13(id){
 return houseLook13==='mix'?looks13[1+(id-1)%(looks13.length-1)]:houseLook13
}
const wear13=$('wear13'),pick13=$('pick13')
function selectWhole13(){pick13.value='*';roster13=''}
function wearNow13(key){
 const all=pick13.value==='*'
 if(key==='mix'&&!all)return
 if(all)houseLook13=key
 for(const q of team)if(all||String(q.id)===pick13.value)q.outfit=all?spawnLook13(q.id):key
 cacheArt12.clear()
 paint()
}
function chooseLook13(k){
 if(!/^[1-9]$/.test(k))return false
 const name=lookOrder13[+k-1]
 if(!name)return false
 wearNow13(name);return true
}
for(const [idx,key] of lookOrder13.entries()){
 const btn=document.createElement('button')
 btn.dataset.fit=key
 btn.innerHTML='<kbd>'+(idx+1)+'</kbd>'+(key==='mix'?'交替试穿':wardrobe13[key].name)
 btn.onclick=()=>{wearNow13(key);btn.blur()}
 wear13.insertBefore(btn,wear13.querySelector('small'))
}
function syncFits13(){
 const live=team.filter(q=>q.hp>0||q===carried)
 const now=live.map(q=>q.id+':'+q.role+(q===carried?'*':'')).join('|')
 if(roster13!==now||!roster13&&pick13.options.length>1){
   roster13=now
   const old=pick13.value
   pick13.replaceChildren(new Option('全场及增援','*'),...live.map(q=>new Option(String(q.id).padStart(2,'0')+' · '+styles12[q.role][0]+(q===carried?'　拎着':''),q.id)))
   pick13.value=live.some(q=>String(q.id)===old)?old:'*'
   if(cacheArt12.size>384)cacheArt12.clear()
 }
 const all=pick13.value==='*'
 const current=all?(live.every(q=>q.outfit===spawnLook13(q.id))?houseLook13:null):live.find(q=>String(q.id)===pick13.value)?.outfit
 for(const b of wear13.querySelectorAll('button')){
   const on=String(b.dataset.fit===current)
   if(b.getAttribute('aria-pressed')!==on)b.setAttribute('aria-pressed',on)
   b.disabled=!all&&b.dataset.fit==='mix'
 }
}
pick13.onchange=()=>{pick13.blur();syncFits13()}

// 拎打与落地 20。横向与纵深分开，世界时钟只驱动敌方、飞行物和落地。
const attacks12={
 punch:{wind:490,live:405,end:720,reach:127,depth:34,range:126,walk:.156,hp:60,tip:'抡三下只算一次。抢先出拳，或后撤等它抡空。'},
 dive:{wind:680,live:440,end:1030,reach:292,depth:32,range:365,walk:.17,hp:64,tip:'起跳后不转弯。移出红线，趁它趴着时抓。'},
 leg:{wind:590,live:340,end:790,reach:180,depth:30,range:220,walk:.202,hp:48,tip:'贴腿后按 U 反拎，或点 L 直接回旋。'},
 card:{wind:920,live:210,end:1120,reach:1000,depth:32,range:970,walk:.104,hp:44,tip:'卡飞到拳程内按 J 打回去，也可以上下走开。'},
 call:{wind:1950,live:340,end:1180,reach:0,depth:0,range:1200,walk:.1,hp:56,tip:'举起红色信号弹时可打断。升空后拦不住增援。'},
 shield:{wind:730,live:250,end:1010,reach:178,depth:38,range:214,walk:.113,hp:76,tip:'正面一拳打落箱子，再 U 拾取、J 砸回。也能直接 U 抢。'},
 dummy:{hp:9999,tip:'按住 J 近身连打，中途点 U 转抓，长按 L 甩人，松手投出。'}
}
