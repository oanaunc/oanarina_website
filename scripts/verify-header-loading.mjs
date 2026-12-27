// Reproduce pageshow during the first range request, even on a fast local server.
import {webkit} from 'playwright'
import assert from 'node:assert/strict'
const browser=await webkit.launch()
try {
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 await p.addInitScript(()=>{
  window.filmsReady=0
  document.addEventListener('filmready',e=>{
   if(e.target.matches('.motion-video'))window.filmsReady++
  },true)
  const fetchRange=window.fetch
  window.fetch=function(url,options){
   const result=fetchRange.call(window,url,options)
   if(!window.delayed && String(url).includes('maple-tall.mp4')){
    window.delayed=true
    dispatchEvent(new PageTransitionEvent('pageshow'))
   }
   return result
  }
 })
 await p.goto(new URL('samurai-legends.html',process.env.SITE||'https://oanarinaldi.com/').href)
 await p.waitForFunction(()=>window.filmsReady>0,null,{timeout:45000})
 await p.waitForFunction(()=>window.filmsReady>1||document.querySelector('.motion-video').readyState>=2)
 assert.deepEqual(await p.evaluate(()=>[window.delayed,window.filmsReady]),[true,1])
 console.log('One playable header despite pageshow during download')
}finally{await browser.close()}
