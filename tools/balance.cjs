// Denge ölçümü: otomatik oyuncu bir bölümü farklı stratejilerle oynar, kurtarılan yumurtayı yazar.
// Kullanım: LVL=5 RUNS=2 S=none,raptors,mixed,smart,smartup [SPEC=a|b|mix] node tools/balance.cjs
//   none: dino yok (kaybetmeli) · raptors: yalnız raptor · mixed: plan sırasıyla yerleştir · smart: + meteor/kükreme/tuzaklar
//   smartup: 5 dinodan sonra önce yükselt · SPEC: 3. seviyedeki dinoya 4. seviye uzmanlığı al (spec olan bölümlerde)
// Kural: dino koymayan kaybeder, akıllı oyuncu kazanır; yeni birimler eski stratejilerin sonucunu bozmamalı.
const {chromium}=require('playwright');const LVL=+process.env.LVL||2;const fs=require('fs');
const COST={compy:70,raptor:60,trex:120,stego:90,pachy:100,trike:140,brachio:220,ptera:130,mosa:140};
const BOT=`(strategy)=>{const D=__dd,G=D.G;G.running=true;G.paused=true;let acc=0;const COST=${JSON.stringify(COST)};
 const P3={none:[],landonly:[[1,'raptor'],[2,'raptor'],[9,'trike'],[3,'stego'],[0,'raptor'],[4,'trex'],[7,'pachy'],[8,'ptera'],[6,'raptor'],[5,'raptor']],
  mixed:[[1,'raptor'],[2,'raptor'],[13,'mosa'],[9,'trike'],[12,'mosa'],[3,'stego'],[8,'ptera'],[10,'mosa'],[4,'trex'],[0,'raptor'],[7,'pachy'],[6,'raptor']]}; P3.smart=P3.mixed; P3.mixed2=[[1,'raptor'],[2,'raptor'],[9,'trike'],[3,'stego'],[12,'mosa'],[8,'ptera'],[13,'mosa'],[4,'trex'],[0,'raptor'],[7,'pachy'],[10,'mosa'],[6,'raptor']]; P3.smart2=[[1,'raptor'],[2,'raptor'],[3,'stego'],[12,'mosa'],[9,'brachio'],[8,'ptera'],[0,'trike'],[13,'mosa'],[4,'trex'],[7,'pachy'],[10,'mosa'],[6,'raptor']];
 const P4={none:[],raptors:[[1,'raptor'],[2,'raptor'],[3,'raptor'],[4,'raptor'],[0,'raptor'],[6,'raptor'],[7,'raptor'],[5,'raptor']],
  mixed:[[1,'raptor'],[2,'raptor'],[3,'trike'],[10,'ptera'],[4,'stego'],[0,'raptor'],[11,'brachio'],[6,'trex'],[9,'ptera'],[5,'raptor']]}; P4.smart=P4.mixed;
 const P5=${process.env.OLD?1:0}?{none:[],raptors:[[0,'raptor'],[1,'raptor'],[5,'raptor'],[3,'raptor'],[2,'raptor'],[4,'raptor'],[6,'raptor'],[7,'raptor']],
  mixed:[[0,'raptor'],[1,'raptor'],[3,'raptor'],[12,'mosa'],[8,'ptera'],[2,'trike'],[5,'stego'],[9,'trex'],[11,'mosa'],[4,'raptor'],[6,'raptor'],[7,'trike']]}
  :{none:[],raptors:[[0,'raptor'],[1,'raptor'],[4,'raptor'],[3,'raptor'],[2,'raptor'],[5,'raptor'],[8,'raptor']],
  mixed:[[0,'raptor'],[1,'raptor'],[7,'mosa'],[6,'ptera'],[3,'stego'],[4,'raptor'],[8,'trike'],[2,'raptor'],[5,'raptor']]}; P5.smart=P5.mixed; P5.smartup=P5.mixed; P5.mixedup=P5.mixed;
 const P6={none:[],raptors:[[3,'raptor'],[4,'raptor'],[1,'raptor'],[5,'raptor'],[6,'raptor'],[13,'raptor'],[0,'raptor'],[2,'raptor']],
  mixed:[[3,'raptor'],[4,'raptor'],[7,'mosa'],[1,'trike'],[5,'raptor'],[8,'ptera'],[6,'stego'],[11,'mosa'],[10,'brachio'],[13,'trex'],[2,'raptor'],[9,'ptera']],
  landonly:[[3,'raptor'],[4,'raptor'],[1,'trike'],[5,'raptor'],[6,'stego'],[13,'trex'],[10,'brachio'],[0,'raptor'],[2,'raptor'],[8,'ptera']]}; P6.smart=P6.mixed;
 const P7={none:[],raptors:[[2,'raptor'],[5,'raptor'],[0,'raptor'],[3,'raptor'],[1,'raptor'],[4,'raptor'],[6,'raptor'],[7,'raptor']],
  mixed:[[2,'raptor'],[5,'raptor'],[0,'raptor'],[3,'raptor'],[9,'mosa'],[1,'trike'],[4,'stego'],[11,'mosa'],[12,'ptera'],[8,'brachio'],[13,'ptera'],[6,'trex'],[7,'pachy'],[10,'mosa']]}; P7.smart=P7.mixed;
 const P8={none:[],raptors:[[1,'raptor'],[4,'raptor'],[0,'raptor'],[3,'raptor'],[2,'raptor'],[5,'raptor'],[11,'raptor'],[12,'raptor']],
  mixed:[[1,'raptor'],[4,'raptor'],[0,'stego'],[3,'raptor'],[2,'trike'],[5,'raptor'],[6,'brachio'],[11,'trex'],[12,'pachy'],[9,'ptera'],[10,'ptera'],[7,'raptor'],[8,'raptor']]}; P8.smart=P8.mixed;
 const P9={none:[],raptors:[[1,'raptor'],[3,'raptor'],[4,'raptor'],[5,'raptor'],[2,'raptor'],[0,'raptor'],[6,'raptor']],
  mixed:[[1,'raptor'],[3,'raptor'],[4,'raptor'],[5,'trike'],[2,'stego'],[10,'mosa'],[8,'ptera'],[7,'brachio'],[0,'raptor'],[9,'ptera'],[6,'trex'],[11,'mosa']]}; P9.smart=P9.mixed;
 const P10={none:[],raptors:[[1,'raptor'],[2,'raptor'],[3,'raptor'],[4,'raptor'],[5,'raptor'],[6,'raptor'],[0,'raptor'],[7,'raptor']],
  mixed:[[1,'raptor'],[7,'raptor'],[5,'raptor'],[2,'trike'],[8,'raptor'],[11,'ptera'],[6,'stego'],[4,'raptor'],[9,'mosa'],[12,'ptera'],[13,'brachio'],[0,'trex'],[3,'pachy'],[10,'mosa']]}; P10.smart=P10.mixed;
 const plan=(${LVL}===10?P10:${LVL}===9?P9:${LVL}===8?P8:${LVL}===7?P7:${LVL}===6?P6:${LVL}===5?P5:${LVL}===4?P4:${LVL}===3?P3:{none:[],raptors:[[4,'raptor'],[5,'raptor'],[6,'raptor'],[3,'raptor'],[2,'raptor'],[7,'raptor'],[1,'raptor'],[0,'raptor']],
  mixed:[[4,'raptor'],[5,'raptor'],[3,'trike'],[9,'ptera'],[6,'stego'],[2,'raptor'],[11,'brachio'],[10,'ptera'],[7,'trex'],[0,'raptor']],
  smart:[[4,'raptor'],[5,'raptor'],[3,'trike'],[9,'ptera'],[6,'stego'],[2,'raptor'],[11,'brachio'],[10,'ptera'],[7,'trex'],[0,'raptor']]})[strategy.plan];
 for(let i=0;i<60*240&&!G.over;i++){acc+=1/60;
  if(acc>0.5){acc=0;
   const UP=strategy.plan.endsWith('up')&&G.dinos.length>=5, upOne=()=>{const c=G.dinos.filter(d=>d.level<3).sort((a,b)=>a.level-b.level)[0];if(!c)return false;D.upgrade(G.slots.findIndex(s=>s.dino===c));return true;};
   const SP=${JSON.stringify(process.env.SPEC||'')};
   const d3=SP&&G.dinos.find(d=>d.level===3);
   if(UP&&d3){const k=SP==='mix'?({raptor:'b',stego:'a',trike:'a',ptera:'b',mosa:'b'})[d3.type]||'a':SP;D.spec(G.slots.indexOf(d3.slot),k);}
   else if(UP&&G.dinos.some(d=>d.level<3)){upOne();}
   else if(false){const d=G.dinos.find(d=>d.level===3);const k=SP==='mix'?({raptor:'b',stego:'a',trike:'a',ptera:'b',mosa:'b'})[d.type]||'a':SP;D.spec(G.slots.indexOf(d.slot),k);}
   else for(const [si,t] of plan){const s=G.slots[si];if(!s.dino){if(G.amber>=COST[t])D.place(si,t);break;}}
   if(strategy.plan!=='none'&&plan.every(([si])=>G.slots[si].dino)){for(const d of G.dinos){if(d.level<3)D.upgrade(G.slots.indexOf(d.slot));}}
   if(strategy.plan.startsWith('smart')){
     const boss=G.enemies.find(e=>e.def.boss&&e.tunnel<=0); const live=G.enemies.filter(e=>e.tunnel<=0); const lead=live.reduce((p,q)=>!p||q.s/q.route.len>p.s/p.route.len?q:p,null);
     if(G.meteorT<=0&&(boss||(lead&&lead.s/lead.route.len>0.8))){const t=boss&&boss.s/boss.route.len>0.5?boss:lead;if(t)D.castMeteor(t.x,t.y);}
     if(G.roarT<=0&&lead&&lead.s/lead.route.len>0.85)D.roar();
     if(D.stableTap&&D.LV.stable&&G.stableCd<=0&&live.filter(e=>e.y<D.LV.stable.yMax).length>=4)D.stableTap();
     for(const t of G.traffic){const cx=t.zone?t.zone[0]:t.x,cy=t.zone?t.zone[1]:t.y,R=t.zone?t.zone[2]:t.kind==='catapult'?(t.range||300):Math.max(70,t.r||0);if(t.cd<=0&&(live.filter(e=>e.s>=e.route.lead&&Math.hypot(e.x-cx,e.y-cy)<R).length>=3||live.some(e=>e.def.boss&&Math.hypot(e.x-cx,e.y-cy)<Math.max(t.r||32,t.zone?R:0))))D.trafficTap(t);}}
   if(strategy.early&&G.enemies.length===0&&G.waves.some(w=>!w.started)&&G.time>12)document.getElementById('next').click();
  }
  D.step(1/60);}
 return {win:G.over&&G.eggs>0,eggs:G.eggs,time:+G.time.toFixed(1),kills:G.kills,dinos:G.dinos.map(d=>d.type.slice(0,2)+d.level).join(' '),amber:G.amber,leaks:(G.leaks||[]).join(' ')};}`;
(async()=>{const b=await chromium.launch();
 for(const s of (process.env.S||'none,raptors,mixed,smart').split(',').map(p=>({plan:p}))){
  const res=[];
  for(let r=0;r<(+process.env.RUNS||2);r++){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
   
   await p.goto(process.env.FILE||('file://'+require('path').resolve(__dirname,'..','dist','index.html')));await p.waitForTimeout(800);await p.evaluate((l)=>__dd.startLevel(l),LVL);await p.waitForTimeout(200);
   const out=await p.evaluate(`(${BOT})(${JSON.stringify(s)})`);if(errs.length)out.errs=errs;res.push(out);await p.close();}
  console.log(JSON.stringify(s),'\n  '+res.map(r=>JSON.stringify(r)).join('\n  '));}
 await b.close();})();
