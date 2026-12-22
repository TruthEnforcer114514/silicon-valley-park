var flowerArt08;

const sprintCels=__json("art/hero/sprint.json");
let tap='',tapTime=-Infinity,fastKey='',sprinting=false,brake=0,lastX=0,lastY=0;
function clearSprint(){tap=fastKey='';sprinting=false;brake=0}
const runCels=__json("art/hero/run.json");let stride=0,running=false,facing=1;
const {shoes,bodies,moves,still,stepStill}=__json("art/hero/stance.json");
const $=s=>document.getElementById(s),keys=new Set(),names=['左刺拳','右直拳','左摆拳','右摆拳','左勾拳','右勾拳'];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>(x=clamp(x,0,1),x*x*(3-2*x)),g=(tr,s)=>'<g transform="'+tr+'">'+s+'</g>',tr=(x,y,s)=>g('translate('+x+' '+y+')',s);
const cycle=180,movePeriod=360;
let x,y,cam,auto,pause,time,beat,chain,queued,rate=1,previous=0,ox,oy,phase,dx,dy;
const knobs=['命中顿帧','镜头震动','受击形变','打击音效','冲击特效'],levels=[100,75,100,52,100];
let mute=false,show=false,freeze=0,clock=0,total=0,combo=0,last=-9999,fx=[],rack,ball,ac;
const gain=i=>mute&&i===3?0:levels[i]/100;

