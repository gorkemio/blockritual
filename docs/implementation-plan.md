# Implementation Plan - Block Ritual PWA & Audio

Bu doküman, Block Ritual oyununun production-ready hale getirilmesi için uygulanacak PWA, Web Audio ve deployment yapılandırmalarının detaylarını açıklar.

## User Review Required

> [!IMPORTANT]
> **Ses Varsayılan Olarak Kapalı:**
> Oyun ilk açıldığında ses kapalı (`off`) olacaktır. Bu, tarayıcıların otomatik oynatma (autoplay) engellerini aşmak ve dingin odaklanma hissini bozmamak için zorunludur.
> 
> **Service Worker Kapsamı (Scope):**
> Path deployment modunda service worker scope'u `/games/blockritual/` olarak tescil edilecektir. Bu, `gorkem.io` altındaki diğer oyunların cache'lerinin bozulmasını önlemek için hayati önem taşır.

## Open Questions

> [!NOTE]
> PWA ikonu seti, harici asset'lere bağımlı kalınmadan, oyunun minimal 8x8 grid yapısından esinlenerek tamamen yerel inline SVG/PNG dosyaları halinde derlenecektir.

## Proposed Changes

### 1. Polish & Font Cleanup

#### [MODIFY] [index.html](file:///Users/mba/Documents/Projects/blockritual/index.html)
- Harici Google Fonts linkleri kaldırılacak.
- PWA manifest ve Apple touch icon referansları eklenecek.
- Canonical URL etiketleri eklenecek.

#### [MODIFY] [src/index.css](file:///Users/mba/Documents/Projects/blockritual/src/index.css)
- Font ailesi yerel sistem font stack'i ile güncellenecek.
- Header'da 320px mobil ekranlar için buton ve slogan spacing polish kuralları eklenecek.

---

### 2. Audio Layer (Web Audio API)

#### [NEW] [types.ts](file:///Users/mba/Documents/Projects/blockritual/src/audio/types.ts)
Ses event ve tercih tanımları.

#### [NEW] [soundPresets.ts](file:///Users/mba/Documents/Projects/blockritual/src/audio/soundPresets.ts)
Her bir oyun durumuna (placement, clear, combo, undo, reset, game over) ait ADSR ve frekans parametreleri.

#### [NEW] [audioEngine.ts](file:///Users/mba/Documents/Projects/blockritual/src/audio/audioEngine.ts)
Web Audio sentezleyici (synth) motoru. Lazy-load initialization, resume ve memory cleanup kontrolleri içerir.

#### [NEW] [useGameAudio.ts](file:///Users/mba/Documents/Projects/blockritual/src/hooks/useGameAudio.ts)
Oyun eventleri tetiklendiğinde ses motorunu çağıran React hook'u.

#### [MODIFY] [src/components/Header.tsx](file:///Users/mba/Documents/Projects/blockritual/src/components/Header.tsx)
Header'a ses açma/kapama (sound toggle) butonu ve dynamic aria-label'lar eklenecek.

---

### 3. PWA & Deployment

#### [NEW] [manifest.webmanifest](file:///Users/mba/Documents/Projects/blockritual/public/manifest.webmanifest)
Uygulama adı, standalone display kategorileri ve ikon yollarını içeren PWA manifest dosyası.

#### [MODIFY] [vite.config.ts](file:///Users/mba/Documents/Projects/blockritual/vite.config.ts)
- `vite-plugin-pwa` entegrasyonu yapılacak.
- Çevre değişkenlerine (`process.env.BUILD_MODE`) göre dinamik `base` path tescil edilecek.

#### [MODIFY] [package.json](file:///Users/mba/Documents/Projects/blockritual/package.json)
- `vite-plugin-pwa` devDependency olarak eklenecek.
- `build:games` (base path: `/games/blockritual/`) ve `build:subdomain` (base path: `/`) scriptleri eklenecek.

#### [NEW] [UpdateToast.tsx](file:///Users/mba/Documents/Projects/blockritual/src/components/UpdateToast.tsx)
Yeni deploy algılandığında beliren Reload/Later butonlu bildirim toast bileşeni.

---

## Verification Plan

### Automated Tests
- `npm run test` komutuyla ses tercihlerinin saklanması, sessiz mod fallback'i ve event tetikleme mantığı doğrulanacaktır.
- Manifest geçerliliği ve base-path uyumluluğu test edilecektir.

### Manual Verification
- `npm run preview` ile production build ayaklandırılıp tarayıcıda:
  - Çevrimdışı (Offline) çalışma kabiliyeti.
  - Harici ağ istekleri gitmediği (network tab'dan).
  - Update toast algılandığında duraksamasız reload edilmesi.
