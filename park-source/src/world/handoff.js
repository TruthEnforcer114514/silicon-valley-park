function canopy05(p,g,kind,w,colors) {
 const tea=kind===0,film=kind===1,ink='#0c091e',r=x=>Math.round(x*10)/10
 const count=tea?9:film?19:13
 const support=tea?[-204,-163,-119,-75,-29,16,61,109,158,205]:Array.from({length:count+1},(_,i)=>r(-22+(w+45)*i/count))
 const seam=tea?[86,92,97,102,106,108,107,104,99,93]:film?
  [55,62,68,72,74,72,69,64,59,61,69,74,79,83,84,81,76,70,64,53]:
  [49,59,67,70,69,66,64,63,66,68,67,65,61,54]
 const cut=tea?[-161,-129,-91,-56,-20,17,51,86,125,157]:Array.from({length:count+1},(_,i)=>r(w*i/count))
 const top=tea?[36,39,42,42,43,45,43,42,39,34]:cut.map((x,i)=>r(3+4*Math.sin(i*Math.PI/count)))
 const floor=tea?[30,27,29,27,28,31,29,28,30]:film?[20,22,22,24,23,21,20,19,23,27,24,23,25,23,24,26,22,21,20]:[24,27,25,22,21,22,23,23,22,21,21,21,19]
 const outline=(i,reverse=false)=>{
   let [a,b,c,d]=[cut[i],top[i],support[i],seam[i]]
   let off=r((a-c)*.1+(i%3-1)*1.3)
   let X=r(a*.35+c*.65+off),Y=r(.5*b+.5*d)
   return (reverse?'L'+c+' '+d:'L'+a+' '+b)+'Q'+X+' '+Y+' '+(reverse?a+' '+b:c+' '+d)
 }
 const stripe=i=>{
   const x=support[i],y=seam[i],W=r(support[i+1]-x),H=r(seam[i+1]-y)
   const grade=tea?[.55,.43,.37,.5,.51,.48,.55,.57,.46][i]:.42+(i%4)*.04
   const cx=r(grade*W),cy=H/2+floor[i]
   const near=i===0?-1:0,far=i===count-1?1:0
   const tint=colors[i%2],dark=colors[2+i%2],lit=colors[4+i%2]
   const depth=tea?12:film?10:11
   const rim='M-2 -2L'+(W+2)+' '+(H-2)+'L'+(W+2+far)+' '+(H+depth)+'Q'+(W-4)+' '+(cy+3)+' '+cx+' '+(cy+4)+'Q4 '+(cy+4)+' '+(-2+near)+' '+(depth+1)+'Z'
   const face='M1 1L'+(W-1)+' '+(H+1)+'L'+(W-1+far)+' '+(H+depth-1)+'Q'+(W-6)+' '+cy+' '+cx+' '+cy+'Q6 '+cy+' '+(1+near)+' '+(depth+1)+'Z'
   return g(x,y,1,
    p(rim,ink)+p(face,tea?tint:dark)+
    p('M1 2L'+(W-1)+' '+(H+1)+'L'+(W-1)+' '+(H+depth-2)+'L'+(W-6)+' '+(H+7)+'Q'+cx+' '+(H/2+5)+' 5 9L1 15Z',tea?dark:tint)+
    p('M6 '+(depth+2)+'Q'+cx+' '+(cy+8)+' '+(W-5)+' '+(depth+H+1)+'Q'+cx+' '+(cy+3)+' 6 '+(depth+2)+'Z',lit))
 }
 const lo=support[0],hi=support[count]
 let a=tea?'':p('M'+lo+' '+seam[0]+'L'+(lo+27)+' '+(seam[0]+47)+'Q'+r((lo+hi)*.5)+' '+(Math.max(...seam)+49)+' '+(hi-10)+' '+(seam[count]+44)+'L'+hi+' '+seam[count]+'Z','#27163682')
 for(let i=0;i<count;i++){
   let d='M'+cut[i]+' '+top[i]+outline(i)+outline(i+1,true)+'Z'
   a+=p(d,colors[i%2],colors[i%2],1.1)
   let x=support[i],y=seam[i],v=i%3===1?20:11,dx=r((cut[i]-x)*.31)
   a+=p('M'+x+' '+y+'l'+dx+' -'+v+'l'+(i%4===1?6:3)+' '+(v-6)+'l'+(i%3===0?24:12)+' 8Z',colors[2+i%2])
   if(!tea&&[0,count-2,count-1].includes(i))
     a+=p('M'+(cut[i]+3)+' '+top[i]+'L'+(x+2)+' '+(y-16)+'L'+(cut[i]+12)+' '+top[i]+'Z',colors[4+i%2])
 }
 a+=p('M'+(cut[0]+4)+' '+(top[0]-3)+'Q'+r((cut[0]+lo)*.5+4)+' '+r((top[0]+seam[0])*.5)+' '+(lo+2)+' '+(seam[0]+1)+'L'+(lo-3)+' '+(seam[0]+1)+'Q'+(lo+11)+' '+(seam[0]-25)+' '+(cut[0]-2)+' '+(top[0]-3)+'Z',ink)
 a+=p('M'+(cut[count]-2)+' '+(top[count]-3)+'Q'+r((cut[count]+hi)*.5)+' '+r((top[count]+seam[count])*.5)+' '+(hi-2)+' '+(seam[count]+2)+'L'+(hi+3)+' '+seam[count]+'Q'+(hi-12)+' '+(seam[count]-26)+' '+(cut[count]+2)+' '+(top[count]-3)+'Z',ink)
 for(let i=0;i<count;i++)a+=stripe(i)
 const hem=(h,j=0)=>support.map((x,i)=>(i?'L':'M')+x+' '+(seam[i]+h+((i%3===0)?j:0))).join('')
 a+=p(hem(-2,0),'none',ink,4.1)
 a+=p(hem(-5,1),'none',tea?'#ffe1ad':film?'#bfe6ba':'#ffdc83',tea?2.2:3.4)
 const A=cut[0],B=cut[count],T=top[0],E=top[count]
 return a+p('M'+(A-4)+' '+(T-6)+'Q'+r((A+B)/2)+' '+(T+2)+' '+(B+3)+' '+(E-6)+'L'+(B+1)+' '+(E+2)+'Q'+r((A+B)/2)+' '+(T+12)+' '+(A-4)+' '+(T+1)+'Z',ink)+
 p('M'+(A-2)+' '+(T-4)+'Q'+r((A+B)/2)+' '+(T+4)+' '+(B+1)+' '+(E-4)+'L'+B+' '+E+'Q'+r((A+B)/2)+' '+(T+8)+' '+A+' '+(T-1)+'Z',colors[4])
}
