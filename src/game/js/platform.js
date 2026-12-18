// js/platform.js: Platform katmanı. Oyun yalnız PLAT'ı çağırır; her portalın (YouTube, CrazyGames, Poki, GameDistribution, mobil) kendi
// SDK'sı burada. Paket derlenirken DD_PLATFORM ve DD_ADS değiştirilir (tools/build-game.cjs). Reklam kapalıysa hiçbir şey göstermez.
// ===================================================================== platform
const DD_PLATFORM = 'web', DD_ADS = false; // derleme bunları pakete göre değiştirir
const PLAT = (() => {
  const id = YT ? 'youtube' : DD_PLATFORM === 'web' && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? 'mobile' : DD_PLATFORM;
  let sdk = null, ready = Promise.resolve(), inAd = false;
  const mute = (on) => { try { if (!AC) return; if (on) AC.suspend(); else if (!muted) AC.resume(); } catch (e) {} };
  const hold = (on) => { inAd = on; mute(on); if (typeof G !== 'undefined' && G && G.running && !G.over) G.adHold = on; }; // reklam sırasında oyun durur, ses kısılır
  const load = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  // --- portal bağdaştırıcıları: hepsi aynı 5 işi yapar
  const A = {
    web: {},
    youtube: { // Playables: YouTube'un kendi reklamları (açılış reklamı otomatik; geçiş ve ödüllü SDK ile). Dış reklam servisi yasak, kullanılmıyor.
      interstitial: () => (ytgame.ads && ytgame.ads.requestInterstitialAd ? ytgame.ads.requestInterstitialAd() : Promise.resolve()),
      rewarded: (k) => (ytgame.ads && ytgame.ads.requestRewardedAd ? ytgame.ads.requestRewardedAd(k).then((r) => r !== false) : Promise.resolve(false)),
    },
    crazygames: { // CrazyGames HTML5 SDK v3
      init: () => load('https://sdk.crazygames.com/crazygames-sdk-v3.js').then(() => window.CrazyGames.SDK.init()).then(() => { sdk = window.CrazyGames.SDK; sdk.game.loadingStart(); }),
      loaded: () => sdk.game.loadingStop(), start: () => sdk.game.gameplayStart(), stop: () => sdk.game.gameplayStop(), happy: () => sdk.game.happytime(),
      ad: (type) => new Promise((res) => sdk.ad.requestAd(type, { adStarted: () => hold(true), adFinished: () => { hold(false); res(true); }, adError: () => { hold(false); res(false); } })),
      interstitial() { return this.ad('midgame'); }, rewarded() { return this.ad('rewarded'); },
    },
    poki: { // Poki SDK v2
      init: () => load('https://game-cdn.poki.com/scripts/v2/poki-sdk.js').then(() => window.PokiSDK.init()).then(() => { sdk = window.PokiSDK; }),
      loaded: () => sdk.gameLoadingFinished(), start: () => sdk.gameplayStart(), stop: () => sdk.gameplayStop(),
      interstitial: () => sdk.commercialBreak(() => hold(true)).then(() => hold(false)),
      rewarded: () => sdk.rewardedBreak(() => hold(true)).then((ok) => { hold(false); return !!ok; }),
    },
    gamedistribution: { // GameDistribution HTML5 SDK (oyun kimliği portal hesabından: DD_GD_ID)
      init: () => { window.GD_OPTIONS = { gameId: typeof DD_GD_ID !== 'undefined' ? DD_GD_ID : '', onEvent: (ev) => { if (ev.name === 'SDK_GAME_PAUSE') hold(true); if (ev.name === 'SDK_GAME_START') hold(false); } };
        return load('https://html5.api.gamedistribution.com/main.min.js').then(() => { sdk = window.gdsdk; }); },
      interstitial: () => (sdk && sdk.showAd ? sdk.showAd().catch(() => {}) : Promise.resolve()),
      rewarded: () => (sdk && sdk.showAd ? sdk.showAd('rewarded').then(() => true).catch(() => false) : Promise.resolve(false)),
    },
    mobile: { // Capacitor + AdMob eklentisi (Play Store sürümü). Eklenti kurulmadıysa reklam yok.
      admob: () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob,
      init() { const m = this.admob(); return m ? m.initialize({ tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: 'General' }) : Promise.resolve(); },
      interstitial() { const m = this.admob(); if (!m || !DD_ADMOB.inter) return Promise.resolve(); hold(true);
        return m.prepareInterstitial({ adId: DD_ADMOB.inter }).then(() => m.showInterstitial()).catch(() => {}).then(() => hold(false)); },
      rewarded() { const m = this.admob(); if (!m || !DD_ADMOB.reward) return Promise.resolve(false); hold(true); let got = false;
        const l = m.addListener('onRewardedVideoAdReward', () => { got = true; });
        return m.prepareRewardVideoAd({ adId: DD_ADMOB.reward }).then(() => m.showRewardVideoAd()).catch(() => {}).then(() => { hold(false); Promise.resolve(l).then((h) => h && h.remove && h.remove()); return got; }); },
    },
  };
  const P = A[id] || A.web, safe = (f, ...a) => { try { return f && f.apply(P, a); } catch (e) {} };
  if (P.init) ready = Promise.resolve().then(() => P.init()).catch(() => { sdk = null; }); // SDK yüklenemezse (reklam engelleyici vb.) oyun reklamsız sürer
  let lastAd = Date.now(), sinceAd = 0, playing = false;
  return {
    id, get sdk() { return sdk; }, sdkReady: ready, get adsOn() { return DD_ADS && !!(P.interstitial || P.rewarded); }, get inAd() { return inAd; },
    loaded() { ready.then(() => safe(P.loaded)); },
    start() { if (!playing) { playing = true; ready.then(() => safe(P.start)); } }, // oyun oynanıyor (bölüm içi)
    stop() { if (playing) { playing = false; ready.then(() => safe(P.stop)); } }, // menü, duraklatma, bitiş
    happy() { ready.then(() => safe(P.happy)); }, // güzel an (zafer)
    // Bölüm geçişinde reklam: en erken 3. bölüm bittikten sonra, en az 2 bölümde ve 3 dakikada bir. Oyun sırasında asla.
    adBreak(next) {
      sinceAd++;
      const due = this.adsOn && P.interstitial && sinceAd >= 2 && Date.now() - lastAd > 180000 && best.get(3) > 0;
      if (!due) return next();
      sinceAd = 0; lastAd = Date.now();
      ready.then(() => safe(P.interstitial)).catch(() => {}).then(() => { hold(false); next(); });
    },
    // Ödüllü reklam: yalnız oyuncu isterse; true = ödül hak edildi
    get canReward() { return this.adsOn && !!P.rewarded && !(id === 'mobile' && !DD_ADMOB.reward); },
    reward(key) { if (!this.canReward) return Promise.resolve(false); return ready.then(() => P.rewarded(key)).catch(() => false).then((ok) => { hold(false); lastAd = Date.now(); return !!ok; }); },
  };
})();
const DD_ADMOB = { inter: '', reward: '' }; // Play Store sürümü için AdMob reklam birimi kimlikleri (henüz yok)
// CrazyGames: ilerleme SDK'nın veri modülünde de tutulur (giriş yapan oyuncuda cihazlar arası); sitenin "sesi kapat" ayarı oyun ayarından önce gelir
if (PLAT.id === 'crazygames') store.ready = Promise.all([store.ready, PLAT.sdkReady]).then(() => { const s = PLAT.sdk; if (!s) return;
  try { const blob = JSON.parse(s.data.getItem('dd-save') || '{}'); for (const [k, v] of Object.entries(blob)) { const m = mergeKV(k, localStorage.getItem(k), v); if (m != null) localStorage.setItem(k, m); } } catch (e) {}
  const push = () => { try { s.data.setItem('dd-save', JSON.stringify(lsSnap())); } catch (e) {} };
  const set0 = store.set.bind(store); let t = 0; store.set = (k, v) => { set0(k, v); clearTimeout(t); t = setTimeout(push, 400); }; push();
  try { const ap = (st) => { sysAudio = !(st && st.muteAudio); }; ap(s.game.settings); s.game.addSettingsChangeListener(ap); } catch (e) {}
});
