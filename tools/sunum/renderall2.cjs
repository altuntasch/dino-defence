const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
const D='/tmp/claude-0/s/066565066745/scratchpad/sunum/frames2';fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
await p.goto('http://127.0.0.1:8766/tmp/claude-0/s/066565066745/scratchpad/sunum/compose2.html');await p.waitForTimeout(1000);
for(let f=0;f<1800;f++){await p.evaluate((t)=>render(t),f/30);await p.screenshot({path:`${D}/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});if(f%300===0)console.log(f);}
await b.close()})();
