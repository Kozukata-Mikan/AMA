"""Browser-only visual stress check. Serve repository root via HTTP first.
python -m pip install playwright
python scripts/pan-59.py http://127.0.0.1:8908 [--gaze] [--chrome ...]
"""
import argparse, json
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('origin')
parser.add_argument('--chrome')
parser.add_argument('--gaze',action='store_true')
parser.add_argument('--software',action='store_true')
parser.add_argument('--sizes',nargs='+',type=int,default=[500,1000,3000,5000])
args=parser.parse_args()
root=args.origin.rstrip('/')+'/tactical-map/'
with sync_playwright() as pw:
    flags=['--enable-unsafe-swiftshader','--use-angle=swiftshader'] if args.software else []
    browser=pw.chromium.launch(executable_path=args.chrome,args=flags)
    p=browser.new_page(viewport={'width':1440,'height':840},locale='ja-JP')
    p.set_default_timeout(120000)
    errors=[]
    p.on('pageerror',lambda err: errors.append(str(err)[:240]))
    for n in args.sizes:
        p.goto(root)
        sid=p.evaluate("""async n=>{
          const {createSimulation}=await import('./simulation-store.js?v=visual-support-bridge-1');
          const {source,ship}=await import('../tests/fixtures.mjs');
          const s=source();s.name='第七艦隊　海峡警戒';
          s.instances=Array.from({length:n},(_,i)=>{
            const a=ship('FF-'+i,'ally',i%100*5.7-280);
            a.y=(Math.floor(i/100)-n/200)*10;a.heading=i*17%360;return a});
          localStorage.setItem('ama.quality','low');
          localStorage.setItem('ama.signal','off');
          return createSimulation(s,()=>({valid:true}))
        }""",n)
        p.goto(root+'simulation.html?id='+sid)
        p.wait_for_selector('.cd-rail')
        p.wait_for_timeout(900)
        if args.gaze:
            p.set_viewport_size({'width':960,'height':600})
        for q in (['low','standard','high'] if args.gaze else ['focus']):
            if args.gaze:
                # Select the same device preference as the menu before opening the receiver.
                assert p.evaluate("async q=>(await import('./visual-settings.js')).setQualityTier(q)",q)
                p.locator('#viewMode').click()
                p.wait_for_function("""q=>document.querySelector('#tacticalSurface canvas[data-units]')?.dataset.quality===q &&
                  document.querySelector('#gazeHud')?.dataset.center""",arg=q)
                p.wait_for_timeout(500)
            x,y=p.evaluate("""()=>{const svg=document.getElementById('map');
             if(document.querySelector('#gazeReceiver[open]'))return [innerWidth/2,innerHeight/2];
             for(let y=119;y<innerHeight-105;y+=30)for(let x of [Math.floor(innerWidth/2)+1,178,292,innerWidth-198]){
              const e=document.elementFromPoint(x,y);
              if(svg.contains(e)&&!e.closest('[role=button], .ml-overlay, .unit'))return [x,y]
             }throw Error('No open map space')
            }""")
            p.mouse.move(x,y)
            p.mouse.down()
            target='#gazeLens' if args.gaze else '#map'
            assert p.evaluate("s=>document.querySelector(s).hasPointerCapture(1)",target)
            stats=p.evaluate("""async ([x,y,n,target])=>{
               const surface=document.querySelector(target),vt=document.querySelector('#viewport');
               const hud=document.querySelector('#gazeHud'),cameraBefore=hud?.dataset.center;
               const raf=()=>new Promise(r=>requestAnimationFrame(r));
               const nums=[],initial=vt.getScreenCTM().e;
               for(let i=0;i<=n;i++){
                 surface.dispatchEvent(new PointerEvent('pointermove',{pointerId:1,clientX:x+i*5,clientY:y,bubbles:true,button:0,buttons:1}));
                 nums.push(await raf());
               }
               return {before:initial,delta:vt.getScreenCTM().e-initial,cameraBefore,cameraAfter:hud?.dataset.center,
                ms:Math.round(nums[n]-nums[0]),fps:+(1000*n/(nums[n]-nums[0])).toFixed(1),
                peak:Math.round(Math.max(...nums.slice(1).map((t,i)=>t-nums[i]))),
                units:document.querySelectorAll('#unitLayer .unit').length,
                gl:{...document.querySelector('#tacticalSurface canvas[data-backend]')?.dataset}}
            }""",[x,y,10 if args.gaze else 64,target])
            p.mouse.up()
            p.wait_for_timeout(400)
            after=p.evaluate("document.querySelector('#viewport').getScreenCTM().e")
            print(json.dumps(dict(stats,n=n,quality=q,after=after)),flush=True)
            assert abs(stats['before']+stats['delta']-after)<.1
            # The observation camera must leave the tactical map stationary.
            assert abs(stats['delta']-(0 if args.gaze else 320))<.1
            if args.gaze:
                assert stats['gl']['quality']==q
                assert stats['cameraBefore']!=stats['cameraAfter']
                p.locator('#gazeExit').click()
                p.wait_for_selector('#tacticalSurface canvas',state='detached')
        assert not errors,errors
    browser.close()
