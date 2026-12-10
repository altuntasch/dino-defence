// js/data.js: Ekran ölçüleri, dino ve hayvan verilerine ekler (ölçek, tanıtım metinleri, etiketler), İngilizce sözlük yeri. Oyun kodu tek bir { ... } bloğu içindedir: blok burada açılır, js/boot.js sonunda kapanır.
{
// ===================================================================== veri
const W = 1280, H = 720, U = 2; // harita birimi (640x360) -> mantıksal piksel
const MARG = 100, WMAX = W + 2 * MARG * U; // geniş ekran: haritanın iki yanında 100 birimlik manzara (1680 px'e kadar)
let MAPK = 1, MAPY = 0; // harita ölçeği ve dikey kayması (dik ekranda harita ortadadır)
let SW = W; // o anki sahne genişliği (16:9'da 1280, uzun telefonlarda 1680'e kadar)
const OFFX = () => (SW - W) / 2; // haritanın sahnedeki yatay kayması (px)
const LEAD = 110; // yanlardan giren yollarda ekran dışı giriş (dokunulmaz, hızlı)
const DINOS = ASSETS.dinos, ENEM = ASSETS.enemies;
ENEM.devhoroz = { ad: 'Dev Horoz', can: 900, hiz: 32, zirh: 1, odul: 80, yumurtaKaybi: 5, sprite: 'horoz', boss: true, tint: 0xffb0a0 };
ENEM.rodeo = { ad: 'Rodeo Dana', can: 1500, hiz: 28, zirh: 4, odul: 150, yumurtaKaybi: 8, sprite: 'dana', boss: true, tint: 0xffd0a0 };
ENEM.kaptan = { ad: 'Kaptan Bizon', can: 1500, hiz: 26, zirh: 5, odul: 250, yumurtaKaybi: 6, sprite: 'bizon', boss: true, tint: 0xffe08a, stampede: true };
ENEM.bizon.stampede = true;
ENEM.koyun.wool = 120;
ENEM.tiftik = { ad: 'Tiftik Keçisi', can: 140, hiz: 42, zirh: 1, odul: 14, yumurtaKaybi: 2, sprite: 'koyun', tint: 0xf3d9a4, wool: 150, regen: 15, snowProof: true };
ENEM.devkeci = { ad: 'Dev Tiftik Keçisi', can: 1500, hiz: 28, zirh: 3, odul: 220, yumurtaKaybi: 8, sprite: 'koyun', tint: 0xe8c27a, boss: true, wool: 400, regen: 40, snowProof: true };
ENEM.vapur = { ad: 'Vapur', can: 650, hiz: 24, zirh: 2, odul: 40, yumurtaKaybi: 0, raft: 1.3, swim: true, passengers: ['kuzu', 'tiftik', 'koyun', 'kuzu'] };
ENEM.manda = { ad: 'Boğaz Mandası', can: 1700, hiz: 24, zirh: 5, odul: 250, yumurtaKaybi: 6, sprite: 'bizon', tint: 0x9a8f88, boss: true, swim: true };
ENEM.ordek.swim = true;
ENEM.kayik = { ad: 'Saltanat Kayığı', can: 520, hiz: 26, zirh: 1, odul: 35, yumurtaKaybi: 0, raft: 1, boat: 'kayik', swim: true, passengers: ['koyun', 'kuzu', 'hindi', 'kuzu'] };
ENEM.koc = { ad: 'Sultan Koçu', can: 1250, hiz: 26, zirh: 4, odul: 250, yumurtaKaybi: 6, sprite: 'koyun', tint: 0xf0c75e, boss: true, wool: 240, stampede: true, rushTxt: 'TOS!' };
ENEM.sal = { ...ENEM.sal, raft: 1, swim: true, passengers: ['kuzu', 'koyun', 'kuzu', 'kuzu'] };
ENEM.feribot = { ad: 'Feribot', can: 900, hiz: 22, zirh: 3, odul: 60, yumurtaKaybi: 0, raft: 1.5, swim: true, passengers: ['kaptan', 'dana', 'dana'] };
ENEM.devordek = { ad: 'Dev Lastik Ördek', can: 1300, hiz: 26, zirh: 2, odul: 220, yumurtaKaybi: 6, sprite: 'ordek', tint: 0xffe14a, boss: true, swim: true, summon: ['ordek', 5] };
ENEM.pedalo = { ad: 'Deniz Bisikleti', can: 380, hiz: 30, zirh: 1, odul: 30, yumurtaKaybi: 0, raft: 1, boat: 'pedalo', swim: true, passengers: ['kuzu', 'koyun'] };
ENEM.dagkeci = { ad: 'Dağ Keçisi', can: 170, hiz: 50, zirh: 1, odul: 16, yumurtaKaybi: 2, sprite: 'antilop', tint: 0xc9a27a, jumper: 6, jumpLen: 50, snowProof: true };
ENEM.yak = { ad: 'Dağ Yakı', can: 1500, hiz: 24, zirh: 4, odul: 250, yumurtaKaybi: 6, sprite: 'bizon', tint: 0x7a6a60, boss: true, wool: 300, regen: 25, snowProof: true, stampede: true, rushTxt: 'HÖRR!' };
ENEM.sovalye = { ad: 'Şövalye Dana', can: 360, hiz: 30, zirh: 4, odul: 30, yumurtaKaybi: 3, sprite: 'dana', tint: 0xc8d2e0 };
ENEM.karasovalye = { ad: 'Kara Şövalye Boğa', can: 1600, hiz: 24, zirh: 6, odul: 260, yumurtaKaybi: 6, sprite: 'bizon', tint: 0x8a8aa6, boss: true, stampede: true, rushTxt: 'HÜCUM!' };
ENEM.roket = { ad: 'Kargo Roketi', can: 600, hiz: 30, zirh: 2, odul: 40, yumurtaKaybi: 0, raft: 1, boat: 'roket', swim: true, passengers: ['kuzu', 'tavuk', 'kuzu'] };
ENEM.ayinek = { ad: 'Ay İneği', can: 1600, hiz: 26, zirh: 4, odul: 260, yumurtaKaybi: 6, sprite: 'dana', tint: 0xdfe6ff, boss: true, jumper: 5, jumpLen: 70, jumpTxt: 'HOPLA!' };
// ---- 2. Perde: uçanlar (fly), hırsızlar (thief: yumurta kapıp kaçar), deve (cargo), bosslar
ENEM.deve.cargo = ['kuzu', 'kuzu'];
ENEM.tilki.thief = 2;
ENEM.kartal.fly = true; ENEM.kartal.thief = 1;
ENEM.guvercin.fly = true;
ENEM.firavun = { ad: 'Firavun Keçisi', can: 1600, hiz: 26, zirh: 3, odul: 250, yumurtaKaybi: 6, sprite: 'koyun', tint: 0xf0c75e, boss: true, wool: 300, bless: true };
ENEM.karnaval = { ad: 'Karnaval Boğası', can: 1700, hiz: 26, zirh: 4, odul: 260, yumurtaKaybi: 6, sprite: 'bizon', tint: 0xc08aff, boss: true, stampede: true, rushTxt: 'KARNAVAL!', mask: true };
ENEM.feluka = { ad: 'Feluka', can: 480, hiz: 26, zirh: 1, odul: 35, yumurtaKaybi: 0, raft: 1, boat: 'kayik', swim: true, passengers: ['deve', 'kuzu'] };
ENEM.marti.fly = true; ENEM.marti.amberThief = 30;
ENEM.kapibara.swim = true; ENEM.kapibara.cute = true;
ENEM.rengeyigi.snowProof = true;
ENEM.balon = { ad: 'Sıcak Hava Balonu', can: 300, hiz: 26, zirh: 0, odul: 25, yumurtaKaybi: 0, raft: 1, boat: 'balon', fly: true, passengers: ['kuzu', 'kuzu'] };
ENEM.liman = { ad: 'Liman Feribotu', can: 700, hiz: 24, zirh: 2, odul: 45, yumurtaKaybi: 0, raft: 1.3, swim: true, passengers: ['kuzu', 'dana', 'kuzu'] };
ENEM.balonkoc = { ad: 'Dev Balon Koç', can: 1500, hiz: 26, zirh: 3, odul: 250, yumurtaKaybi: 6, sprite: 'koyun', tint: 0xff9ac8, boss: true, wool: 260, jumper: 7, jumpLen: 60, jumpTxt: 'UÇ!' };
ENEM.borsa = { ad: 'Borsa Boğası', can: 1700, hiz: 26, zirh: 4, odul: 260, yumurtaKaybi: 6, sprite: 'bizon', tint: 0x9ae07a, boss: true, market: true };
ENEM.ormanmanda = { ad: 'Orman Mandası', can: 1800, hiz: 24, zirh: 4, odul: 260, yumurtaKaybi: 6, sprite: 'bizon', tint: 0x6a9a5a, boss: true, swim: true, heal: 14 };
ENEM.misk = { ad: 'Misk Öküzü', can: 1600, hiz: 24, zirh: 5, odul: 260, yumurtaKaybi: 6, sprite: 'bizon', tint: 0xd8c8a8, boss: true, wool: 320, regen: 25, snowProof: true, stampede: true, rushTxt: 'HÖRR!' };
ENEM.gondol = { ad: 'Gondol', can: 420, hiz: 30, zirh: 1, odul: 32, yumurtaKaybi: 0, raft: 1, boat: 'gondol', swim: true, passengers: ['kuzu', 'kuzu', 'kuzu'] };
// ---- 2. Perde paket 3 (17–20)
ENEM.domuz.sleeper = true;
ENEM.yarasa.fly = true; ENEM.ucankeci.fly = true;
ENEM.okuz.helmet = true;
Object.assign(ENEM.kaplumbaga, { boss: true, wool: 500, crystal: true });
ENEM.yabandomuz = { ad: 'Dev Yaban Domuzu', can: 1700, hiz: 26, zirh: 4, odul: 260, yumurtaKaybi: 6, sprite: 'domuz', tint: 0xb08060, boss: true, stampede: true, rushTxt: 'HIRRR!' };
ENEM.bulutkoc = { ad: 'Bulut Koçu', can: 1600, hiz: 26, zirh: 3, odul: 260, yumurtaKaybi: 6, sprite: 'koyun', tint: 0xdfefff, boss: true, wool: 280, jumper: 6, jumpLen: 60, jumpTxt: 'BULUT!' };
ENEM.ocakbizon = { ad: 'Ocak Bekçisi Bizon', can: 1900, hiz: 24, zirh: 5, odul: 320, yumurtaKaybi: 8, sprite: 'bizon', tint: 0xff9a6a, boss: true, stampede: true, rushTxt: 'ALEV!', phase2: true };
// ---- 3. Perde paket 1 (21–23): yaban hayvanları
ENEM.kurt.pack = true;
ENEM.coban.guard = 80;
ENEM.kurtreis = { ad: 'Kurt Reisi', can: 1600, hiz: 34, zirh: 3, odul: 260, yumurtaKaybi: 6, sprite: 'kurt', tint: 0x9aa0c8, boss: true, pack: true, summon: ['kurt', 7], howl: true };
ENEM.devcoban = { ad: 'Dev Çoban Köpeği', can: 1700, hiz: 28, zirh: 4, odul: 260, yumurtaKaybi: 6, sprite: 'coban', tint: 0xffd8a0, boss: true, guard: 140, stampede: true, rushTxt: 'HAV HAV!' };
ENEM.altinkartal = { ad: 'Altın Kartal', can: 1300, hiz: 40, zirh: 2, odul: 260, yumurtaKaybi: 6, sprite: 'kartal', tint: 0xffd34a, boss: true, fly: true, summon: ['kartal', 8] };
// ---- 3. Perde paket 2 (24–26)
Object.assign(ENEM.timsah, { swim: true, submerge: true, biter: true });
Object.assign(ENEM.kopekbaligi, { swim: true, seaOnly: true, escort: true });
ENEM.devtimsah = { ad: 'Dev Timsah', can: 1800, hiz: 26, zirh: 5, odul: 280, yumurtaKaybi: 6, sprite: 'timsah', tint: 0x9ac870, boss: true, swim: true, submerge: true, biter: true, stampede: true, rushTxt: 'ŞAP!' };
ENEM.kaptankb = { ad: 'Kaptan Köpekbalığı', can: 1400, hiz: 40, zirh: 3, odul: 260, yumurtaKaybi: 3, sprite: 'kopekbaligi', tint: 0x9aa0c8, boss: true, swim: true, seaOnly: true, escort: true, summon: ['kopekbaligi', 6] };
ENEM.baykus = { ad: 'Baykuş Reisi', can: 1300, hiz: 36, zirh: 2, odul: 260, yumurtaKaybi: 6, sprite: 'kartal', tint: 0x8a7ab0, boss: true, fly: true, summon: ['yarasa', 5] };
// ---- 3. Perde paket 3 (27–30)
Object.assign(ENEM.ayi, { swipe: true });
Object.assign(ENEM.boga, { angry: true });
ENEM.kemikboga = { ad: 'Kemik Boğa', can: 1900, hiz: 26, zirh: 5, odul: 300, yumurtaKaybi: 6, sprite: 'boga', tint: 0xe8dcc0, boss: true, angry: true, stampede: true, rushTxt: 'KÜT KÜT!', summon: ['boga', 9] };
ENEM.devayi = { ad: 'Koca Ayı', can: 2200, hiz: 22, zirh: 5, odul: 320, yumurtaKaybi: 6, sprite: 'ayi', tint: 0xb08a6a, boss: true, swipe: true, stampede: true, rushTxt: 'GRRR!' };
ENEM.lavayi = { ad: 'Lav Ayısı', can: 2300, hiz: 24, zirh: 5, odul: 320, yumurtaKaybi: 6, sprite: 'ayi', tint: 0xff8a50, boss: true, swipe: true, stampede: true, rushTxt: 'ALEV!', phase2: true, phaseTxt: 'LAV PÜSKÜRDÜ!' };
ENEM.kralboga = { ad: 'Kral Boğa', can: 2800, hiz: 24, zirh: 6, odul: 400, yumurtaKaybi: 10, sprite: 'boga', tint: 0xffd34a, boss: true, angry: true, stampede: true, rushTxt: 'KRAL GELİYOR!', summon: ['boga', 10], phase2: true, phaseTxt: 'KRAL ÖFKELENDİ!' };
const ESCALE = { ayi: 0.52, boga: 0.5, kemikboga: 0.74, devayi: 0.78, lavayi: 0.78, kralboga: 0.82, timsah: 0.5, kopekbaligi: 0.48, devtimsah: 0.72, kaptankb: 0.7, baykus: 0.6, kurt: 0.44, coban: 0.46, kurtreis: 0.66, devcoban: 0.7, altinkartal: 0.66, domuz: 0.4, yarasa: 0.3, ucankeci: 0.4, okuz: 0.5, kaplumbaga: 0.62, yabandomuz: 0.62, bulutkoc: 0.7, ocakbizon: 0.74, marti: 0.32, kapibara: 0.42, rengeyigi: 0.44, balon: 1, liman: 1, balonkoc: 0.7, borsa: 0.7, ormanmanda: 0.7, misk: 0.7, deve: 0.5, tilki: 0.38, kartal: 0.44, guvercin: 0.3, firavun: 0.7, karnaval: 0.7, feluka: 1, gondol: 1, tavuk: 0.32, horoz: 0.36, hindi: 0.42, koyun: 0.42, kuzu: 0.32, dana: 0.46, antilop: 0.4, bizon: 0.58, ordek: 0.34, sal: 1, feribot: 1, devhoroz: 0.64, rodeo: 0.66, kaptan: 0.7, tiftik: 0.42, devkeci: 0.68, vapur: 0.8, manda: 0.66, kayik: 1, koc: 0.68, devordek: 0.72, dagkeci: 0.4, yak: 0.66, sovalye: 0.48, karasovalye: 0.68, roket: 1, ayinek: 0.66, pedalo: 1 };
const DSCALE = { giga: 0.54, bary: 0.46, troo: 0.38, allo: 0.44, micro: 0.42, quetz: 0.42, trex: 0.48, para: 0.4, ankylo: 0.42, theri: 0.42, carno: 0.42, spino: 0.46, dilo: 0.36, compy: 0.3, raptor: 0.36, stego: 0.42, pachy: 0.4, trike: 0.42, brachio: 0.5, ptera: 0.36, mosa: 0.44 };
const NOKB = (e) => e.def.boss || e.type === 'boga' || e.type === 'ayi' || e.type === 'dana' || e.type === 'bizon' || e.type === 'sovalye' || (e.type === 'okuz' && !e.helmOff);
const FLYD = (t) => t === 'ptera' || t === 'quetz' || t === 'micro'; // çatıya konan uçan dinolar
const SMALL = (e) => (e.type === 'tavuk' || e.type === 'kuzu' || e.type === 'ordek') && !e.def.boss;
const INTRO = {
  tavuk: 'Tavuklar kalabalık gelir ve ilk darbede ileri sıçrar.',
  horoz: 'Horoz ötünce yakındaki tavuklar hızlanır. Önce onu avla!',
  hindi: 'Hindi canı yarıya inince kabarır: 3 sn boyunca %40 daha az hasar alır.',
  koyun: 'Koyunun yünü 120 hasarı emer; yünü tek vuruşta kırpan dino çok işe yarar.',
  kuzu: 'Kuzular çok sevimli: yakınındaki dinolar %15 yavaş saldırır. Sürüyle gelir, alan hasarı iyi gelir.',
  dana: 'Dana zırhlı (zırh 3) ve itilemez: küçük vuruşlar zırhta kaybolur, güçlü vuruş gerekir.',
  antilop: 'Antiloplar çok hızlı, sıçrar ve tırnakların %30\'undan kaçar.',
  devhoroz: 'DEV HOROZ! Her 3 saniyede tavuk çağırır.',
  rodeo: 'RODEO DANA! Zırhlı; canı yarıya inince sırtındaki kovboy kuzu atlar.',
  ordek: 'Korsan ördekler denizden gelir! Sudakilere yalnız bazı dinolar yetişir.',
  sal: 'Sal geliyor! Kıyıya varırsa 4 yolcu indirir. Denizde batırırsan yolcular yüzerek yavaşlar.',
  bizon: 'BİZON! Çok zırhlı (zırh 4); 8 saniyede bir izdihamla hızlanır.',
  feribot: 'FERİBOT yanaşıyor! İçinde Kaptan Bizon var. İskeleye ulaşmadan batır!',
  kaptan: 'KAPTAN BİZON karaya çıktı! Çok zırhlı; her şeyini ona yönelt!',
  tiftik: 'Tiftik keçisi! Yünü 150 hasarı emer ve vurulmazsa yeniden uzar. Ayazdan etkilenmez.',
  devkeci: 'DEV TİFTİK KEÇİSİ! Kocaman yünü hızla geri uzar: önce kırp, hemen ardından vur!',
  vapur: 'Vapur yanaşıyor! İskeleye varırsa 4 yolcu iner. Suda batır!',
  kayik: 'Saltanat kayığı deniz kapısına yanaşıyor! Rıhtıma varırsa 4 yolcu iner.',
  koc: 'SULTAN KOÇU! 240 yünlü, zırhlı; 8 sn\'de bir tos atıp koşar.',
  devordek: 'DEV LASTİK ÖRDEK! Denizden gelir ve 5 sn\'de bir yavru ördek çağırır.',
  dagkeci: 'Dağ keçileri sarp yamaçta 6 sn\'de bir 50 birim sıçrar ve kardan etkilenmez!',
  yak: 'DAĞ YAKI! 300 yünü hızla uzar, zırhlı ve kara alışık.',
  sovalye: 'Şövalye danalar: zırh 4, neredeyse delinmez ve itilemez!',
  karasovalye: 'KARA ŞÖVALYE BOĞA! Zırh 6, ara ara hücuma kalkar.',
  pedalo: 'Deniz bisikleti yanaşıyor! Kıyıya varırsa 2 yolcu iner.',
  roket: 'Kargo roketi iniyor! Piste inerse 3 yolcu çıkar. Havadayken yalnız bazı dinolar yetişir!',
  ayinek: 'AY İNEĞİ! Düşük yerçekiminde 5 sn\'de bir 70 birim hoplar.',
  manda: 'BOĞAZ MANDASI yüzerek geliyor! Suda ve karada çok dayanıklı.',
  deve: 'Deve kervanı! Dayanıklı ve yavaş; ölünce heybelerinden 2 kuzu fırlar.',
  tilki: 'TİLKİ! Hızlı bir yumurta hırsızı: yuvadan 2 yumurta kapıp geri kaçar. Kaçarken yakalarsan yumurtalar geri gelir!',
  feluka: 'Feluka Nil\'den iniyor! Köprüye varırsa yolcular iner. Suda batır!',
  firavun: 'FİRAVUN KEÇİSİ! Altın yünlü; 6 sn\'de bir çevresindeki hayvanları kutsar (zırh +2).',
  guvercin: 'Güvercin sürüsü! Yoldan değil, uçarak düz gelir; uçanlara yalnız bazı dinolar yetişir.',
  kartal: 'KARTAL! Uçarak gelir, 1 yumurta kapıp geri uçar; vurursan yumurta geri gelir!',
  gondol: 'Gondol kanaldan geliyor! Meydana yanaşırsa yolcular iner. Suda batır!',
  balon: 'Sıcak hava balonları! Havadan gelir, inince 2 kuzu bırakır. Havadayken patlat!',
  balonkoc: 'DEV BALON KOÇ! Yünlü ve zırhlı; 7 sn\'de bir balonla ileri süzülür.',
  marti: 'MARTI! Uçarak gelir, yuvadan 30 kehribar kapıp kaçar. Vurursan kehribar geri gelir!',
  liman: 'Liman feribotu yanaşıyor! İskeleye varırsa yolcular iner.',
  borsa: 'BORSA BOĞASI! Hızı sürekli inip çıkar: bir yavaşlar, bir fırlar.',
  kapibara: 'Kapibaralar çok sevimli: yakınındaki dinolar %15 yavaş saldırır. Nehirde yüzebilirler!',
  ormanmanda: 'ORMAN MANDASI! Vurulmadığında yaralarını sarar; durmadan vur!',
  rengeyigi: 'Ren geyikleri çok hızlı ve kara alışık!',
  ayi: 'Ayı çok dayanıklıdır: geçerken yakındaki dinoya pati atıp 1,5 sn sersemletir. T-Rex, Trike ve Giganotosaurus ile karşıla!',
  boga: 'Boğa vurulunca öfkelenir ve kısa süre hücum eder; geri itilemez. Ankylosaurus ve Triceratops onu durdurur!',
  kemikboga: 'KEMİK BOĞA! Zırhlıdır, ara ara hücum eder ve yeni boğalar çağırır.',
  devayi: 'KOCA AYI! Çok dayanıklıdır, yakındaki dinolara pati atıp sersemletir.',
  lavayi: 'LAV AYISI! Yenildiğini sandığında lav püskürterek yeniden kalkar!',
  kralboga: 'KRAL BOĞA! Son boss: boğa sürüsü çağırır, hücum eder ve yenildiğini sandığında öfkeyle yeniden kalkar. Meteoru sakla!',
  timsah: 'Timsah suyun altında yüzer: suda yalnız Mosasaurus, Spinosaurus ve Baryonyx görür. Kıyıdaki dinoyu ısırıp 2 sn sersemletir!',
  kopekbaligi: 'Köpekbalığı denizde çok hızlıdır ve tekneleri hızlandırır. Karaya çıkamaz: kıyıya varınca en yakın dinoyu ısırıp sersemletir ve suya dalar.',
  devtimsah: 'DEV TİMSAH! Suyun altından gelir, zırhlıdır ve kıyıdaki dinoları ısırır.',
  kaptankb: 'KAPTAN KÖPEKBALIĞI! Köpekbalığı sürüsü çağırır. Kıyıya varırsa 12 sn orada kalıp dinoları ısırır; o sürede yenilmezse yumurta kapıp kaçar.',
  baykus: 'BAYKUŞ REİSİ! Karanlıkta uçarak gelir ve yarasa sürüsü çağırır.',
  kurt: 'Kurtlar sürüyle gelir: yanında iki kurt daha varsa hızlanır, gece daha da hızlı koşar.',
  coban: 'Çoban köpeği sürüyü korur: yanındaki koyun ve kuzulara +2 zırh verir. Önce onu avla!',
  kurtreis: 'KURT REİSİ! Ulur ve bütün kurtları hızlandırır, ara ara yeni kurt çağırır.',
  devcoban: 'DEV ÇOBAN KÖPEĞİ! Çevresindeki bütün sürüyü korur ve havlayarak hücum eder.',
  altinkartal: 'ALTIN KARTAL! Uçarak gelir ve kartal sürüsü çağırır.',
  domuz: 'Uykucu domuzlar ara ara yolda uyur: uyurken kalın yağı hasarın yarısını emer, uyanınca koşar.',
  yabandomuz: 'DEV YABAN DOMUZU! Zırhlı; ara ara hırlayıp hücum eder.',
  ucankeci: 'Uçan keçiler! Yoldan değil, kanatlarıyla düz uçarak gelir.',
  bulutkoc: 'BULUT KOÇU! Yünlü ve zırhlı; 6 sn\'de bir buluta binip ileri süzülür.',
  yarasa: 'Yarasa sürüsü! Karanlıkta düz uçarak gelir.',
  kaplumbaga: 'KRİSTAL KABUKLU KAPLUMBAĞA! Kabuğu 500 hasarı emer; kabuk kırılınca sersemler.',
  okuz: 'Demir miğferli öküz! Zırh 6, itilemez; canı yarıya inince miğferi düşer.',
  ocakbizon: 'OCAK BEKÇİSİ BİZON! Yenildiğini sandığında alevler içinde yeniden kalkar!',
  misk: 'MİSK ÖKÜZÜ! Kalın yünü hızla uzar, zırhlı ve hücum eder.',
  karnaval: 'KARNAVAL BOĞASI! 9 sn\'de bir maske takıp kısa süre görünmez olur ve hücum eder.',
};
/*__LANG__*/
// dino özellik etiketleri: bilgi kartında önde görünür (hangi işe yarar)
const TRAITS = {
  raptor: ['🏹 Uzaktan', '⚡ Hızlı atış', '🕊️ Uçanlara da', '🌊 Suya da'], trex: ['💥 Güçlü ısırık', '👥 Toplu ısırık', '📣 Kükreme: sersemletir'],
  stego: ['🌀 Çevresine alan', '✂️ Yün kırpar', '↩️ Geri iter'], pachy: ['💫 Sersemletir', '↩️ Geri fırlatır'], trike: ['🔱 Hattı deler', '🛡️ Zırh kırar'],
  brachio: ['🌀 Geniş alan', '🐌 Yavaşlatır', '🏔️ Büyük yuva'], ptera: ['🏹 Uzaktan', '🕊️ Uçanlara', '🌊 Suya', '🏠 Çatıya'],
  mosa: ['🌊 Su yuvası', '⛵ Tekne batırır', '💦 Yola su sıçratır', '🐌 Yavaşlatır'], compy: ['🚧 Yolu keser', '♻️ Yeniden doğar'],
  spino: ['🌊 Kara + su', '⛵ Tekne batırır'], dilo: ['🕊️ Uçanlara 2,5×', '☠️ Zehir'], para: ['📯 Dinoları hızlandırır', '🐌 Yavaşlatır'],
  ankylo: ['🐌 Yavaşlatır', '💫 Sersemletir', '🛡️ Zırhlılara'], theri: ['👥 3 hedef birden', '✂️ Yün yolar'], carno: ['⚡ Hızlılara 2×', '↩️ Hücum'],
  quetz: ['🕊️ Uçanlara 2×', '🪂 Kapıp geri taşır', '🏠 Çatıya'],
  giga: ['🦖 Dev ısırık', '💥 Çevreye hasar', '👑 Bosslara'],
  bary: ['🌊 Kıyı + su', '🐊 Timsahı görür', '🪝 Tutar'], troo: ['🌙 Gece güçlü', '⚡ Hızlı pençe', '🎯 Pusu'],
  allo: ['⚡ Art arda ısırık', '🩸 Kanama', '🐺 Sürülere'], micro: ['👥 3 hedef birden', '🕊️ Uçanlara 2,5×', '🏠 Çatıya'],
};
const SPECTAG = { a: '🎯 Tek hedef · Boss', b: '👥 Kalabalık · Kontrol' };
const MODES = { ilk: 'İlk', guclu: 'En güçlü', hizli: 'En hızlı', yakin: 'En yakın' };
const upCost = (d, lvl) => Math.round(DINOS[d].maliyet * (lvl === 1 ? 0.8 : 1.2) * (1 - [0, 0.1, 0.18, 0.25][perkLv('train')]));

