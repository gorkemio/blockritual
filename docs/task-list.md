# Task List - Block Ritual PWA & Audio

Bu liste, Block Ritual oyununun kurulabilir PWA ve Web Audio katmanlarının eklenmesi sürecindeki görevleri ve tamamlanma durumlarını listeler.

## Aşıma 1: Mikro Görsel Polish ve Hazırlık
- [ ] `index.html` ve CSS dosyalarındaki harici Google Fonts `<link>` etiketlerinin kaldırılması
- [ ] Font ailesinin pure sistem font stack'i olarak güncellenmesi
- [ ] 320px mobil görünümde slogan ve buton gap spacing ayarlamalarının yapılması
- [ ] Header bileşenine ses butonu eklenmesi için alan ayrılması (3'lü buton dizilimi)

## Aşama 2: Minimal Web Audio Ses Sistemi
- [ ] `src/audio/types.ts` ve `src/audio/soundPresets.ts` tanımlarının kodlanması
- [ ] `src/audio/audioEngine.ts` sentezleyici sınıfının kodlanması (lazy-load ve memory clean-up destekli)
- [ ] `src/hooks/useGameAudio.ts` hook'unun kodlanması ve oyun event'lerine (placement, clear, combo, undo, reset, gameover) bağlanması
- [ ] Ses durumunun (on/off) `preferences` state'ine eklenmesi ve LocalStorage'da saklanması
- [ ] Ses butonuna tıklandığında bip onay sesinin çalınması
- [ ] Vitest birim testlerinin ses motoru Mock'ları ile genişletilmesi

## Aşama 3: PWA ve Deployment Yapılandırmaları
- [ ] `vite-plugin-pwa` paketinin kurulması ve `vite.config.ts` entegrasyonu
- [ ] Build environment'a (`process.env.BUILD_MODE`) göre dinamik base path (`/games/blockritual/` veya `/`) desteğinin eklenmesi
- [ ] `package.json` içerisine `build:games` ve `build:subdomain` scriptlerinin eklenmesi
- [ ] `manifest.webmanifest` dosyasının base path uyumlu hazırlanması
- [ ] Özgün SVG ikondan 192x192, 512x512 ve maskable PNG ikon setlerinin üretilmesi ve `/public` altına konulması
- [ ] `UpdateToast` componentinin kodlanması ve yeni deploy durumunda Reload/Later tetiklemesinin yapılması
- [ ] Çevrimdışı (offline) mod davranışının tescili

## Aşama 4: QA ve Raporlama
- [ ] 320px ile 1920px arası responsive düzen ve vertical-fit regresyon testlerinin yapılması
- [ ] Network sekmesinde harici ağ isteği kalmadığının manuel denetlenmesi
- [ ] Çevrimdışı moda alınarak oyunun offline çalışabilme durumunun teyidi
- [ ] Fiziksel cihaz QA plan matrislerinin güncellenmesi ve teslim raporunun oluşturulması
