# PWA Audit - Block Ritual

Bu doküman, Block Ritual uygulamasının kurulabilir (installable), offline çalışabilir ve güncellenebilir bir Progressive Web App (PWA) haline getirilmesi için gerekli entegrasyonları ve riskleri denetler.

## 1. PWA Entegrasyon Altyapısı
* **Vite-Plugin-PWA Tercihi:** Manuel olarak yazılan service worker'lar genellikle dosya değişikliklerinde cache çakışmalarına (cache-busting sorunları) ve precache listesinin güncellenememesine (kırılgan yapı) sebep olur. Bu nedenle, Vite ekosisteminin standart aracı olan `vite-plugin-pwa` paketi devDependency olarak eklenecektir.
* **Tercih Gerekçesi:**
  - Build-time sırasında hash'lenmiş static asset'leri (`.js`, `.css`, HTML, resimler) otomatik tespit eder ve service worker cache listesine (precache manifest) güvenli bir şekilde ekler.
  - Workbox kütüphanesini arka planda kullanarak tarayıcılar arası uyumluluğu ve güncelleme (update) döngülerini hatasız yönetir.
  - "Prompt for update" davranışını destekler, böylece yeni bir deploy olduğunda oyuncunun oyununu kesmeden arayüzde bir güncelleme uyarısı gösterilir.

## 2. Base Path ve Service Worker Scope Riskleri
Oyunumuz iki farklı URL hedefine göre derlenecektir:
1. **Personal Site Path:** `https://gorkem.io/games/blockritual/` (Base Path: `/games/blockritual/`)
2. **Dedicated Subdomain:** `https://blockritual.gorkem.io/` (Base Path: `/`)

### SW Scope Sınırlandırması:
* **Önemli Risk:** Eğer PWA base path `/games/blockritual/` iken service worker scope root `/` olarak tescil edilirse (register), service worker `gorkem.io` altındaki diğer oyunların veya ana sitenin sayfalarının isteklerini kesmeye başlar. Bu durum ciddi çakışmalara yol açar.
* **Çözüm:** Service worker tescil edilirken `scope: '/games/blockritual/'` olarak ayarlanacak ve start_url manifest içinde `/games/blockritual/` şeklinde sınırlandırılacaktır. Subdomain build için ise scope `/` olacaktır. Bu değerler build-time sırasında dinamik olarak enjekte edilecektir.

## 3. Web Manifest Yapılandırması
Manifest dosyası base-path uyumlu olarak aşağıdaki alanları içerecektir:
- `name`: Block Ritual
- `short_name`: Block Ritual
- `description`: A serene, strategic endless block puzzle game.
- `display`: standalone
- `categories`: ["games", "puzzle", "entertainment"]
- `theme_color`: `#0f0f11` (Koyu tasarım rengimizle tam uyumlu)
- `background_color`: `#0f0f11`
- `start_url`: Base path'e göre dinamik (`/games/blockritual/` veya `/`)
- `scope`: Base path'e göre dinamik
- `icons`: 192x192, 512x512 ve maskable formatta ikon tanımları.

## 4. İkon Seti Gereksinimleri
PWA standartlarına uyum için aşağıdaki ikon setleri oluşturulacaktır:
1. `favicon.svg` & `favicon.ico`: Tarayıcı sekmeleri için.
2. `icon-192.png` & `icon-512.png`: Standart kurulum ikonları.
3. `icon-192-maskable.png` & `icon-512-maskable.png`: Android launcher'larda kırpılma payı (safe-zone %10 dış alan) içeren dairesel/kare ikonlar.
4. `apple-touch-icon.png`: iOS cihazlar için safari kısayol ikonu.

*İkon tasarımları harici bağımlılık veya telifli görsel içermeden, oyunumuzun minimal 8x8 grid ve coral/cyan aksan renklerinden türetilen özgün SVG grafiklerin PNG formatına dönüştürülmesiyle elde edilecektir.*

## 5. Offline Davranış ve Güncelleme Döngüleri
* **Precache Stratejisi:** İlk online ziyarette tüm CSS, JS, favicon ve ikonlar yerel Cache Storage'a alınır. Sonraki açılışlarda ağ (network) olmasa bile oyun anında açılır.
* **Update Toast Bildirimi:** Service worker arka planda yeni bir deploy tespit ettiğinde arayüzün alt kısmında "New version ready" yazısı ve `Reload` / `Later` butonları içeren minimalist bir toast uyarısı gösterecektir.
* **Zorla Yenilememe:** Oyuncu tura devam ediyorsa "Later" seçeneğiyle uyarının kaybolmasını sağlayabilir. "Reload" tıklandığında aktif oyun durumu LocalStorage'a güvenle yazılır, ardından `skipWaiting` tetiklenerek sayfa yenilenir.
