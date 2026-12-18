// Denge ölçümü: otomatik oyuncu bir bölümü farklı stratejilerle oynar, kurtarılan yumurtayı yazar.
// Kullanım: [MODE=hero|endless] [TMAX=sn] LVL=5 RUNS=2 S=none,raptors,mixed,smart,smartup [SPEC=a|b|mix] node tools/balance.cjs
//   none: dino yok (kaybetmeli) · raptors: yalnız raptor · mixed: plan sırasıyla yerleştir · smart: + meteor/kükreme/tuzaklar
//   smartup: 5 dinodan sonra önce yükselt · SPEC: 3. seviyedeki dinoya 4. seviye uzmanlığı al (spec olan bölümlerde)
// Kural: dino koymayan kaybeder, akıllı oyuncu kazanır; yeni birimler eski stratejilerin sonucunu bozmamalı.
const {chromium}=require('playwright');const LVL=+process.env.LVL||2;const fs=require('fs');
const COST={giga:220,bary:130,troo:90,allo:120,micro:110,quetz:170,para:110,ankylo:130,theri:140,carno:130,spino:150,dilo:100,compy:70,raptor:60,trex:120,stego:90,pachy:100,trike:140,brachio:220,ptera:130,mosa:140};
const BOT=`(strategy)=>{const D=__dd,G=D.G;G.running=true;G.paused=true;let acc=0;const COST=${JSON.stringify(COST)};
 const R=(xs)=>xs.map(i=>[i,'raptor']);
 const PL={
  1:{raptors:R([4,7,6,3,2,5,1,0]),mixed:[[4,'raptor'],[7,'raptor'],[3,'stego'],[6,'raptor'],[2,'stego'],[5,'stego'],[1,'raptor'],[0,'raptor']]},
  2:{raptors:R([3,2,1,4,0,5]),mixed:[[3,'raptor'],[2,'raptor'],[8,'ptera'],[6,'ptera'],[1,'stego'],[4,'stego'],[5,'raptor'],[0,'raptor'],[7,'ptera']]},
  3:{raptors:R([1,2,3,0,4,6]),mixed:[[1,'raptor'],[2,'raptor'],[9,'mosa'],[6,'trex'],[7,'mosa'],[3,'raptor'],[5,'ptera'],[0,'raptor'],[4,'raptor'],[8,'mosa']]},
  4:{raptors:R([1,2,3,4,0,5]),mixed:[[1,'raptor'],[2,'raptor'],[8,'trike'],[7,'ptera'],[3,'stego'],[0,'raptor'],[4,'trike'],[6,'ptera'],[5,'raptor']]},
  5:{raptors:R([0,1,4,3,2,5,8]),mixed:[[0,'raptor'],[1,'raptor'],[7,'mosa'],[6,'ptera'],[3,'stego'],[4,'raptor'],[8,'trike'],[2,'raptor'],[5,'raptor']]},
  6:{raptors:R([2,3,4,0,1,7]),mixed:[[2,'raptor'],[3,'raptor'],[5,'mosa'],[4,'trike'],[9,'ptera'],[7,'stego'],[8,'mosa'],[0,'raptor'],[1,'pachy'],[6,'ptera']]},
  7:{raptors:R([1,3,0,2,4]),mixed:[[1,'raptor'],[3,'raptor'],[0,'trike'],[2,'stego'],[5,'mosa'],[4,'brachio'],[6,'mosa'],[8,'ptera'],[9,'ptera'],[7,'mosa']]},
  8:{raptors:R([1,4,0,3,2,5,7,8]),mixed:[[1,'raptor'],[4,'raptor'],[0,'stego'],[3,'raptor'],[2,'trike'],[5,'raptor'],[6,'brachio'],[7,'compy'],[8,'pachy']]},
  9:{raptors:R([1,3,4,5,2,0,6]),mixed:[[1,'raptor'],[3,'raptor'],[4,'raptor'],[5,'trike'],[2,'stego'],[9,'mosa'],[7,'ptera'],[6,'trex'],[0,'raptor'],[8,'ptera']]},
  11:{raptors:R([0,1,2,3,4,5,6]),mixed:[[4,'raptor'],[3,'raptor'],[8,'spino'],[2,'trex'],[0,'raptor'],[6,'trike'],[9,'ptera'],[1,'stego'],[7,'mosa'],[5,'raptor']]},
  12:{raptors:R([1,4,3,6,2,0,5]),mixed:[[1,'raptor'],[4,'dilo'],[3,'dilo'],[6,'raptor'],[8,'mosa'],[2,'trike'],[9,'ptera'],[0,'raptor'],[7,'spino'],[5,'trex']]},
  13:{raptors:R([0,3,4,2,1,5,6,7,8]),mixed:[[4,'raptor'],[3,'raptor'],[0,'dilo'],[2,'trex'],[8,'trike'],[9,'ptera'],[1,'stego'],[5,'para'],[6,'dilo'],[7,'raptor']]},
  14:{raptors:R([3,2,5,1,0,4,6]),mixed:[[3,'dilo'],[2,'ankylo'],[5,'raptor'],[7,'spino'],[1,'raptor'],[8,'ptera'],[4,'trike'],[6,'dilo'],[0,'raptor'],[9,'ptera']]},
  15:{raptors:R([3,1,4,7,2,0,5,6]),mixed:[[3,'theri'],[1,'raptor'],[8,'spino'],[7,'raptor'],[4,'para'],[2,'raptor'],[9,'ptera'],[5,'trike'],[0,'trex'],[6,'theri']]},
  16:{raptors:R([1,2,3,4,5,0,6,7]),mixed:[[1,'carno'],[2,'raptor'],[0,'ankylo'],[3,'ankylo'],[5,'raptor'],[4,'carno'],[8,'ptera'],[6,'trex'],[7,'trike']]},
  17:{raptors:R([1,4,6,5,0,3,7]),mixed:[[1,'raptor'],[4,'theri'],[6,'raptor'],[5,'trike'],[0,'theri'],[8,'ptera'],[3,'para'],[7,'trex'],[2,'raptor']]},
  18:{raptors:R([2,4,6,5,1,0,3]),mixed:[[2,'raptor'],[4,'raptor'],[10,'quetz'],[6,'dilo'],[5,'trike'],[9,'quetz'],[1,'stego'],[0,'raptor'],[3,'trex'],[7,'ptera']]},
  19:{raptors:R([0,1,3,2,5,4,7]),mixed:[[0,'raptor'],[1,'dilo'],[3,'raptor'],[8,'spino'],[9,'quetz'],[2,'trike'],[5,'dilo'],[4,'stego'],[7,'trex'],[6,'raptor']]},
  20:{raptors:R([3,4,1,5,2,0,6]),mixed:[[3,'raptor'],[4,'trike'],[1,'raptor'],[5,'carno'],[8,'quetz'],[2,'ankylo'],[0,'trex'],[6,'ankylo'],[7,'raptor']]},
  21:{raptors:R([1,3,4,0,2,6,7]),mixed:[[1,'allo'],[3,'raptor'],[4,'allo'],[0,'stego'],[6,'trike'],[2,'theri'],[5,'raptor'],[7,'trex'],[9,'raptor']]},
  22:{raptors:R([0,4,2,3,5,6,1]),mixed:[[0,'raptor'],[4,'allo'],[2,'raptor'],[3,'stego'],[5,'trike'],[6,'stego'],[1,'pachy'],[9,'raptor'],[7,'trex']]},
  23:{raptors:R([1,3,0,5,2,4]),mixed:[[1,'raptor'],[3,'dilo'],[7,'micro'],[5,'raptor'],[8,'micro'],[2,'dilo'],[0,'trike'],[9,'quetz'],[4,'stego']]},
  24:{raptors:R([6,7,5,3,2,8,9]),mixed:[[7,'bary'],[6,'raptor'],[10,'mosa'],[5,'trex'],[3,'raptor'],[8,'spino'],[2,'stego'],[9,'trike'],[1,'raptor']]},
  25:{raptors:R([5,3,4,2,6,1,0]),mixed:[[5,'bary'],[3,'raptor'],[8,'mosa'],[4,'spino'],[7,'mosa'],[2,'raptor'],[6,'trike'],[1,'dilo'],[0,'stego']]},
  26:{raptors:R([1,3,4,5,2,7,0]),mixed:[[1,'troo'],[3,'troo'],[11,'micro'],[4,'allo'],[5,'troo'],[12,'micro'],[2,'dilo'],[7,'stego'],[0,'trike'],[9,'raptor']]},
  27:{raptors:R([1,4,8,2,5,7,0]),mixed:[[1,'raptor'],[4,'trex'],[8,'trike'],[2,'ankylo'],[5,'raptor'],[7,'stego'],[0,'raptor'],[10,'trex'],[6,'allo'],[3,'allo']]},
  28:{raptors:R([3,5,1,6,4,7,0]),mixed:[[3,'raptor'],[5,'bary'],[9,'mosa'],[1,'trex'],[6,'trike'],[4,'raptor'],[7,'allo'],[0,'raptor'],[10,'micro'],[8,'trex']]},
  29:{raptors:R([1,4,6,8,2,7,3]),mixed:[[1,'raptor'],[4,'giga'],[10,'dilo'],[6,'trike'],[8,'raptor'],[11,'quetz'],[2,'stego'],[7,'giga'],[9,'raptor'],[0,'raptor'],[3,'ankylo']]},
  30:{raptors:R([3,9,5,11,1,7,4,10]),mixed:[[3,'raptor'],[9,'raptor'],[12,'mosa'],[13,'mosa'],[5,'giga'],[11,'trike'],[14,'micro'],[1,'trex'],[7,'trex'],[4,'stego'],[10,'giga'],[0,'raptor'],[6,'raptor']]},
  10:{raptors:R([1,5,2,6,4,0,3]),mixed:[[1,'raptor'],[5,'raptor'],[2,'trike'],[7,'ptera'],[6,'stego'],[4,'raptor'],[8,'ptera'],[9,'brachio'],[0,'raptor'],[3,'pachy']]},
 }[${LVL}];
 PL.none=[]; PL.smart=PL.smartup=PL.mixedup=PL.mixed;
 const plan=PL[strategy.plan];const SKIP=new Set();const ML=D.maxLv?D.maxLv():3;
 for(let i=0;i<60*(+(${JSON.stringify(process.env.TMAX||'240')}))&&!G.over;i++){acc+=1/60;
  if(acc>0.5){acc=0;
   const UP=strategy.plan.endsWith('up')&&G.dinos.length>=5, upOne=()=>{const c=G.dinos.filter(d=>d.level<ML).sort((a,b)=>a.level-b.level)[0];if(!c)return false;D.upgrade(G.slots.findIndex(s=>s.dino===c));return true;};
   const SP=${JSON.stringify(process.env.SPEC||'')};
   const d3=SP&&G.dinos.find(d=>d.level===3);
   if(UP&&d3){const k=SP==='mix'?({raptor:'b',stego:'a',trike:'a',ptera:'b',mosa:'b'})[d3.type]||'a':SP;D.spec(G.slots.indexOf(d3.slot),k);}
   else if(UP&&G.dinos.some(d=>d.level<ML)){upOne();}
   else if(false){const d=G.dinos.find(d=>d.level===3);const k=SP==='mix'?({raptor:'b',stego:'a',trike:'a',ptera:'b',mosa:'b'})[d.type]||'a':SP;D.spec(G.slots.indexOf(d.slot),k);}
   else for(const [si,t] of plan){const s=G.slots[si];if(!s.dino&&!SKIP.has(si)){if(G.amber>=COST[t]&&!D.place(si,t))SKIP.add(si);break;}}
   if(strategy.plan!=='none'&&plan.every(([si])=>G.slots[si].dino||SKIP.has(si))){for(const d of G.dinos){if(d.level<ML)D.upgrade(G.slots.indexOf(d.slot));}}
   if(strategy.plan.startsWith('smart')){
     const boss=G.enemies.find(e=>e.def.boss&&e.tunnel<=0); const live=G.enemies.filter(e=>e.tunnel<=0); const lead=live.reduce((p,q)=>!p||q.s/q.route.len>p.s/p.route.len?q:p,null);
     if(G.meteorT<=0&&(boss||(lead&&lead.s/lead.route.len>0.8))){const t=boss&&boss.s/boss.route.len>0.5?boss:lead;if(t)D.castMeteor(t.x,t.y);}
     if(G.roarT<=0&&lead&&lead.s/lead.route.len>0.85)D.roar();
     if(D.stableTap&&D.LV.stable&&G.stableCd<=0&&live.filter(e=>e.y<D.LV.stable.yMax).length>=4)D.stableTap();
     for(const t of G.traffic){const cx=t.zone?t.zone[0]:t.x,cy=t.zone?t.zone[1]:t.y,R=t.zone?t.zone[2]:t.kind==='catapult'?(t.range||300):Math.max(70,t.r||0);if(t.cd<=0&&(live.filter(e=>e.s>=e.route.lead&&Math.hypot(e.x-cx,e.y-cy)<R).length>=3||live.some(e=>e.def.boss&&Math.hypot(e.x-cx,e.y-cy)<Math.max(t.r||32,t.zone?R:0))))D.trafficTap(t);}}
   if(strategy.early&&G.enemies.length===0&&G.waves.some(w=>!w.started)&&G.time>12)document.getElementById('next').click();
  }
  if(D.buyEgg&&G.eggs<16&&G.amber>(G.eggCost||300)+150&&i%60===0)D.buyEgg();
  D.step(1/60);}
 return {win:G.over&&G.eggs>0,eggs:G.eggs,time:+G.time.toFixed(1),kills:G.kills,dinos:G.dinos.map(d=>d.type.slice(0,2)+d.level).join(' '),amber:G.amber,leaks:(G.leaks||[]).slice(-6).join(' '),waves:G.waves.filter(w=>w.cleared).length+'/'+G.waves.length};}`;
(async()=>{const b=await chromium.launch();
 for(const s of (process.env.S||'none,raptors,mixed,smart').split(',').map(p=>({plan:p}))){
  const res=[];
  for(let r=0;r<(+process.env.RUNS||2);r++){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
   
   await p.goto(process.env.FILE||('file://'+require('path').resolve(__dirname,'..','dist','index.html')));await p.evaluate(()=>{localStorage.setItem('dd-tut','done');localStorage.setItem('dd-seen-dinos','raptor,compy,trex,stego,pachy,trike,brachio,ptera,mosa');});await p.waitForTimeout(800);await p.evaluate(([l,m])=>{if(m)__dd.setMode(m);__dd.startLevel(l);},[LVL,process.env.MODE||'']);await p.waitForTimeout(200);
   const out=await p.evaluate(`(${BOT})(${JSON.stringify(s)})`);if(errs.length)out.errs=errs;res.push(out);await p.close();}
  console.log(JSON.stringify(s),'\n  '+res.map(r=>JSON.stringify(r)).join('\n  '));}
 await b.close();})();
