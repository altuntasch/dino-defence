const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///tmp/claude-0/s/066565066745/scratchpad/sunum/music.html');
for(const [th,name] of [[1,'m1'],[7,'m7'],[3,'m3']]){const b64=await p.evaluate(([th])=>renderMusic(th,61,4.5,56.5),[th]);fs.writeFileSync('/tmp/claude-0/s/066565066745/scratchpad/sunum/'+name+'.wav',Buffer.from(b64,'base64'));console.log(name,'ok');}
await b.close()})();
