// Run from a checkout with Playwright installed. Set SITE to preview locally.
// Visit the whole Games menu in ONE mobile tab, including a return trip.
import {webkit,chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.env.SITE || 'https://oanarinaldi.com/'
const browser=process.env.CHROME ? await chromium.launch({channel:'chrome'}) : await webkit.launch()
const pages = [
 ['gamesbio'], ['throughlife','.loud'], ['dragon-wings','#watch'],
 ['samurai-legends','#watch','#trailer video'], ['eight-horizons','#watch','#trailer video'],
 ['antique-road','#trailer button','#trailer video'], ['racing-speed','.watch'], ['afterlight','.loud'],
 ['chronicles',null,'#trailer video'], ['above-the-shadows','.ats-watch','dialog video']
]
try {
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:2})
 p.setDefaultTimeout(15000)
 await p.addInitScript(()=>{
  const blobs=new Set()
  const create=URL.createObjectURL,revoke=URL.revokeObjectURL
  URL.createObjectURL=b=>{const url=create.call(URL,b);if(b.type.startsWith('video/'))blobs.add(url);return url}
  URL.revokeObjectURL=url=>{blobs.delete(url);return revoke.call(URL,url)}
  window.checkRelease=()=>{
   // Test synchronously before the browser discards the old JS context.
   dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))
   const all=[...document.querySelectorAll('video')]
   const still=all.filter(v=>!v.paused||v.hasAttribute('src')||v.film||v.srcObject||v.querySelector('source[src]'))
   const report={name:location.pathname,total:all.length,left:still.length,blobs:blobs.size}
   dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))
   return report
  }
 })
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 let previous
 for(const [name,button,selector='#film'] of [...pages,pages[3],pages[0]]){
  const start=Date.now()
  if(previous){
   const report=await p.evaluate(()=>window.checkRelease())
   assert.equal(report?.name,'/'+previous+'.html')
   assert.equal(report.left,0,previous)
   assert.equal(report.blobs,0,previous)
   console.log('Released',report.total,previous)
  }
  await p.goto(new URL(name+'.html',base).href,{waitUntil:'domcontentloaded',timeout:30000})
  previous=name
  if(name==='gamesbio')continue
  const player=p.locator(selector).first()
  if(button)await p.locator(button).first().tap()
  else{
   await player.scrollIntoViewIfNeeded()
   await player.evaluate(v=>{v.muted=true;v.play().catch(()=>{})})
  }
  await p.waitForFunction(sel=>{
   const v=document.querySelector(sel)
   return v&&!v.paused&&v.currentTime>.42&&v.duration>32
  },selector)
  assert.equal(await p.evaluate(()=>[...document.querySelectorAll('video')].filter(v=>!v.paused).length),1,name)
  console.log(name,Date.now()-start,'ms',await player.evaluate(v=>v.currentSrc.split('/').pop()))
 }
 await p.goBack({waitUntil:'domcontentloaded'})
 await p.locator('#watch').tap()
 await p.waitForFunction(()=>{const v=document.querySelector('#trailer video');return !v.paused&&v.currentTime>.6})
 console.log('Back and replay passed')
 // WebKit can refill every previously played video if only paused.
 // Exercise the gallery, then leave the entire strip in the same document.
 for(const player of await p.locator('#films video').all()){
  await player.scrollIntoViewIfNeeded()
  await player.evaluate(v=>{v.muted=true;v.play().catch(()=>{})})
  await p.waitForFunction(v=>v.currentTime>.2&&!v.paused,await player.elementHandle())
 }
 await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight))
 await p.waitForFunction(()=>[...document.querySelectorAll('video')].every(v=>v.paused&&!v.buffered.length&&!v.readyState))
 const first=p.locator('#films video').first()
 await first.scrollIntoViewIfNeeded()
 await p.waitForFunction(v=>!!v.getAttribute('src'),await first.elementHandle())
 await first.evaluate(v=>{v.muted=true;v.play().catch(()=>{})})
 await p.waitForFunction(v=>v.currentTime>.65&&!v.paused,await first.elementHandle())
 assert.deepEqual(errors,[])
 console.log('All gallery buffers released and first clip replayed')
}finally{await browser.close()}
