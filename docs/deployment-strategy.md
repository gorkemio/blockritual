# Deployment Strategy - Block Ritual

Bu doküman, Block Ritual uygulamasının iki farklı hedef adrese göre derlenmesini, sunucu yapılandırmalarını ve SEO mükerrer içerik (duplicate content) yönetimini açıklar.

## 1. Hedefler ve Derleme Modları (Build Modes)
Oyun iki farklı URL modeline göre derlenebilir ve sunulabilir:

| Hedef | Base Path | Derleme Komutu | Canonical URL | Ayrıntı |
| :--- | :---: | :--- | :--- | :--- |
| **Personal Site Path** | `/games/blockritual/` | `npm run build:games` | `https://gorkem.io/games/blockritual/` | Alt klasör yayını (Birincil Hedef) |
| **Dedicated Subdomain**| `/` | `npm run build:subdomain` | `https://blockritual.gorkem.io/` | Bağımsız subdomain yayını |

## 2. Base Path Enjeksiyon Kuralları
Vite derleyicisindeki `base` parametresi, build sırasında tüm HTML asset ve PWA yollarını dinamik olarak günceller.
* **HTML Asset Path'leri:** Derleme sonrasında `/assets/` gibi root-relative yollar yerine, base path'e göre relative ya da absolute `/games/blockritual/assets/` yolları üretilmelidir.
* **Manifest & SW:** Manifest linki `<link rel="manifest" href="/games/blockritual/manifest.webmanifest">` ve service worker dosyası `/games/blockritual/sw.js` şeklinde base path ile tam uyumlu derlenmelidir.

## 3. Sunucu/Hosting Yapılandırmaları (Server Configurations)
Sunucu katmanında (Nginx, Apache, Cloudflare veya benzeri statik hosting platformları) aşağıdaki kurallar uygulanmalıdır:

### A. HTTPS Zorunluluğu
PWA'lerin çalışabilmesi (Service Worker tescili) için tarayıcılar güvenli bağlantı (HTTPS) talep eder. Sunucuda HTTP gelen tüm istekler HTTPS'e 301 yönlendirmesiyle (redirect) aktarılmalıdır.

### B. SPA Fallback (Yönlendirme Kuralları)
Kullanıcı alt dizinleri doğrudan tarayıcıya yazdığında 404 hatası almamak için SPA yönlendirmesi yapılmalıdır:
* **Games Path Altında:** `/games/blockritual/*` gelen ve fiziksel dosya karşılığı olmayan tüm istekler `/games/blockritual/index.html` dosyasına fallback edilmelidir. Ana domainin (`/`) SPA fallback kuralları bu dizine sızmamalıdır.
* **Subdomain Altında:** Root `/` altındaki eşleşmeyen tüm istekler doğrudan `/index.html` dosyasına yönlendirilmelidir.

### C. Cache Control Önerileri
Performans ve güncellenebilirlik dengesi için şu HTTP cache header'ları önerilir:
* **HTML, Manifest ve Service Worker (`sw.js`):**
  `Cache-Control: no-cache, no-store, must-revalidate` (Tarayıcının her zaman yeni derlemeyi denetlemesi sağlanır).
* **Hash'lenmiş Asset'ler (`/assets/*.js`, `/assets/*.css`):**
  `Cache-Control: public, max-age=31536000, immutable` (Bir kez indirilir ve asla değişmez).

## 4. Canonical URL ve Redirect Önerisi
* **Mükerrer İçerik (Duplicate Content) Riski:** Aynı oyunun hem `blockritual.gorkem.io` adresinde hem de `gorkem.io/games/blockritual/` adresinde yayınlanması arama motorlarında indeksleme sorunları yaratır.
* **SEO Çözümü (Canonical):**
  - Uygulama kodundaki `<link rel="canonical" href="https://gorkem.io/games/blockritual/" />` etiketi, build-time'da enjekte edilerek birincil hedef tescil edilecektir.
  - **Redirect Tavsiyesi:** Eğer dedicated subdomain (`blockritual.gorkem.io`) canlıya alınır ve ikincil olarak tutulmak istenirse, hosting/DNS katmanında subdomain'e gelen tüm ziyaretçi trafiğinin 301 kalıcı yönlendirmesiyle birincil canonical adres olan `https://gorkem.io/games/blockritual/` adresine yönlendirilmesi önemle tavsiye edilir.
