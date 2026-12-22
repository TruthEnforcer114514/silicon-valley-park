'use strict'
// 原创按键短音。先落一记短低脉冲，高声部 G–D–G 上跳，音尾八度闪回。无采样。
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process')
if(!process.argv[2])throw Error('请使用 node tools/music.mjs')
const out=path.resolve(process.argv[2])
fs.mkdirSync(out,{recursive:true})
const rate=48000,signal=new Float32Array(rate*.37)
const tau=Math.PI*2
function beep(t,d,m,v,width,bend=0,damp=1){
 let ph=0
 for(let i=0;i<d*rate;i++){
  const j=Math.round(t*rate)+i,u=i/rate,k=u/d
  const h=440*2**((m-69)/12)*(1+bend*Math.exp(-u*110))
  ph+=h/rate
  const sig=(ph%1<width?1-width:-width)*.94+.18*Math.sin(ph*tau)
  signal[j]+=sig*v*Math.min(1,u/.0012,(d-u)/.006)*Math.exp(-k*damp)
 }
}
beep(0,.066,55,.4,.49,1.85,3.1)
beep(0,.046,79,.59,.25,-.18,.58)
beep(.046,.044,86,.55,.28,-.1,.58)
beep(.09,.135,91,.64,.38,-.06,1.44)
beep(.094,.116,79,.36,.5,.02,1.75)
beep(.212,.143,91,.25,.26,0,2.7)
beep(.225,.14,86,.15,.5,0,2.85)
for(let i=0;i<signal.length;i++)signal[i]=Math.tanh(1.22*signal[i])
function encode(f,args,input){
 const p=spawnSync('ffmpeg',['-loglevel','error','-n',...args,'-ar','48000','-ac','1','-c:a','libopus','-b:a','112k',path.join(out,f+'.ogg')],{windowsHide:true,input})
 if(p.status)throw Error(p.stderr.toString())
}
encode('start09',['-ar','48000','-ac','1','-f','f32le','-i','pipe:0','-af','lowpass=f=8800'],Buffer.from(signal.buffer))
