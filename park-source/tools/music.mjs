// Optional score rendering. Writes fresh files under dist and never changes the game audio.
import { mkdirSync, mkdtempSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'

const root=fileURLToPath(new URL('..',import.meta.url))
const scores={
  title:['titleStem08'], start:['start09'], park:['park13'], river:['river13'],
  bosses:['shutter12','dragon12'], learn:['fastLearn20'], locked:['locked13'],
  sunset:['parkStem06'], layer:['sunStem06']
}
if(process.argv.slice(2).some(a=>a!=='--compare')) throw Error('用法 node tools/music.mjs [--compare]')
const compare=process.argv.includes('--compare')
const ff=spawnSync('ffmpeg',['-hide_banner','-encoders'],{windowsHide:true,encoding:'utf8'})
if(ff.status!==0 || !/\blibopus\b/.test(ff.stdout)) throw Error('合成配乐需在 PATH 中安装含 libopus 的 FFmpeg。普通构建无需安装。')
const dist=join(root,'dist')
mkdirSync(dist,{recursive:true})
const dir=mkdtempSync(join(dist,'music-'))
console.log('输出目录 dist/'+dir.slice(dist.length+1))
function decode(file) {
  const r=spawnSync('ffmpeg',['-nostdin','-v','error','-i',file,'-f','s16le','-c:a','pcm_s16le','-'],
    {windowsHide:true,maxBuffer:128*1024*1024})
  if(r.status!==0) throw Error(r.stderr?.toString()||String(r.error))
  return createHash('sha256').update(r.stdout).digest('hex')
}
let same=0, count=0
for(const [script,tracks] of Object.entries(scores)) {
  const dest=script==='learn'?join(dir,tracks[0]+'.ogg'):dir
  const run=spawnSync(process.execPath,[join(root,'score',script+'.cjs'),dest],{stdio:'inherit',windowsHide:true})
  if(run.status!==0) throw run.error || Error('合成失败 '+script)
  for(const name of tracks) {
    ++count
    if(!compare) continue
    const file=name+'.ogg'
    const hash=decode(join(dir,file))
    const ok=hash===decode(join(root,'audio',file))
    if(ok) ++same
    console.log(file,ok?'采样相同':'采样不同',hash)
  }
}
if(compare) {
  console.log('解码后相同的音轨 '+same+'/'+count)
  if(same!==count) process.exitCode=1
}
