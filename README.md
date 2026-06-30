# Block Ritual
> PLACE • CLEAR • REPEAT

Block Ritual, zihni sakinleştiren, odaklanma odaklı (focus game), premium tasarıma sahip web tabanlı bir blok yerleştirme bulmaca oyunudur. 

## 1. Kurulum ve Yerel Çalıştırma
Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları uygulayın:

1. Bağımlılıkları kurun:
   ```bash
   npm install
   ```
2. Geliştirici sunucusunu başlatın:
   ```bash
   npm run dev
   ```
3. Arayüzü tarayıcınızda açın:
   `http://localhost:5173` (veya sunucunun bağlandığı port).

## 2. Kalite ve Test Komutları
- **Linter Kontrolü (Oxlint):** `npm run lint`
- **TypeScript Derleme Kontrolü:** `npm run typecheck`
- **Birim ve Bileşen Testleri:** `npm run test`
- **Geliştirme Ön İzleme:** `npm run preview`

## 3. Web Audio Ses Tasarımı
Oyunda harici ses dosyaları (MP3/WAV) indirilmez. Tüm sesler tarayıcının yerel **Web Audio API** oscillator ve gain düğümleri kullanılarak gerçek zamanlı sentezlenir:
- **Yerleşim (Place):** Triangle dalga tabanlı sıcak ve tok seramik dokunuş tınısı.
- **Silme (Clear):** Çift sinüs dalga tabanlı uyumlu majör yükselen ton.
- **Undo:** Frekansı azalan sakin descending sinüs tınısı.
- **Tercih Yönetimi:** Ses varsayılan olarak kapalıdır. Durum LocalStorage (`block-ritual:preferences:v1`) üzerinde saklanır. Ses kapalıyken tarayıcıda hiçbir ses düğümü (Node) oluşturulmaz.

## 4. PWA ve Çevrimdışı (Offline) Desteği
Uygulama, `vite-plugin-pwa` aracılığıyla tam kurulabilir PWA standartlarına sahiptir:
- **İkonlar:** `public/` dizini altında yerel dairesel/kare maskable ve iOS Apple Touch PNG setleri (192px, 512px) bulunur.
- **Offline Önbellek:** Workbox precache listesiyle ilk ziyaretten sonra internet olmasa dahi anında açılır.
- **Update Toast:** Yeni deploy yapıldığında altta beliren Reload/Later toast bildirimiyle oyun kesintiye uğramadan güncellenebilir.

## 5. Deployment Matrisi ve Yönlendirmeler

| Hedef | Base Path | Build Komutu | Deploy Hedefi | Canonical URL |
| :--- | :--- | :--- | :--- | :--- |
| **Personal Site Path** | `/games/blockritual/` | `npm run build:games` | `gorkem.io` alt dizini | `https://gorkem.io/games/blockritual/` |
| **Dedicated Subdomain**| `/` | `npm run build:subdomain` | Subdomain kök dizini | `https://gorkem.io/games/blockritual/` |

### Hosting C caching Önerileri:
- `sw.js`, `manifest.webmanifest` ve `index.html` dosyaları için:
  `Cache-Control: no-cache, no-store, must-revalidate`
- `/assets/*` içerisindeki hash'lenmiş static dosyalar için:
  `Cache-Control: public, max-age=31536000, immutable`

### Canonical ve Subdomain Redirect Politikası:
Duplicate content (mükerrer SEO içeriği) sorunlarını önlemek amacıyla, derleme modlarında canonical etiket `https://gorkem.io/games/blockritual/` olarak sabitlenmiştir. Subdomain (`blockritual.gorkem.io`) canlıya alındığında, DNS veya sunucu katmanında (örn. Cloudflare/Nginx) gelen tüm subdomain isteklerinin kalıcı yönlendirmeyle (301 redirect) canonical path'e aktarılması tavsiye edilir.
