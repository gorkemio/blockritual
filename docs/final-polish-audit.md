# Final Polish Audit - Block Ritual

Bu doküman, Block Ritual uygulamasındaki mikro görsel polish ihtiyaçlarını, sistem fontlarının durumunu, desktop vertical-fit yapısını ve header bileşenlerinin dikey/yatay alan dağılımını denetler.

## 1. Mevcut Teknoloji Stack'i ve Yapılandırma
* **Framework:** React 19 + TypeScript (Strict mod etkin).
* **Build Tool:** Vite 8.
* **Package Manager:** npm.
* **Build Output:** `/dist` klasörüne hash'lenmiş static asset'ler şeklinde derleme yapılır.

## 2. Tipografi ve Google Fonts CDN Denetimi
* **Önceki Durum:** `index.html` dosyasında Google Fonts preconnect ve `Inter`/`Outfit` font dosyası çağrıları bulunuyordu.
* **Audit Sonucu:** Bu harici linkler tamamen kaldırılmış, ancak sistem font stack'inde yer alan `Outfit` ve `Inter` isimleri, kullanıcının cihazında yüklü olmadığı durumlarda local fallback'lere kayacaktır.
* **Polish Hedefi:** Cihazda yüklü olması garanti olmayan bu isimleri tamamen temizleyerek pure sistem font stack'i uygulamak:
  ```css
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  ```
  Başlıklar ve skor metinleri harici font yüklenmeden sadece font-weight, letter-spacing ve line-height varyasyonlarıyla premium biçimde ayrıştırılacaktır.

## 3. Header Action Spacing Denetimi
Ses kapatma/açma (Sound Toggle) butonu eklendiğinde header'ın sağ köşesinde üç buton bulunacaktır:
1. **Sound Toggle** (Yeni)
2. **Theme Toggle** (Mevcut)
3. **Help Button** (Mevcut)

### 320px Viewport Taşma Analizi:
* 320px genişlikte kullanılabilir yatay alan kısıtlıdır.
* Logo + Alt başlık ("Block Ritual PLACE • CLEAR • REPEAT") yatayda yaklaşık 160px kaplar.
* Her bir buton `44x44px` dokunma alanına (hit target) sahip olmalıdır. Butonlar arası `6px` boşluk (gap) bırakıldığında:
  $$\text{Butonlar Genişliği} = 3 \times 44px + 2 \times 6px = 144px$$
* Toplam gerekli genişlik:
  $$\text{Logo (160px)} + \text{Butonlar (144px)} + \text{Paddings (32px)} = 336px$$
* **Risk:** 336px genişlik 320px ekran sınırını aşarak header elemanlarının birbirinin üzerine binmesine veya ikinci satıra taşmasına neden olur.
* **Çözüm:** Mobil ekranlarda (`max-width: 480px` veya `@media (max-width: 360px)`):
  - Slogan ("PLACE • CLEAR • REPEAT") dikeyde logonun hemen altına alınabilir veya mobilde gizlenebilir.
  - Butonların dış sarmalayıcı padding'leri ve butonlar arası gap `4px` seviyesine çekilerek `136px` alan kazanılacaktır.
  - Logo font boyutu mobilde hafifçe küçültülerek (örneğin `1.45rem` -> `1.25rem`) sığması garanti edilecektir.

## 4. Desktop Vertical-Fit Regresyon Denetimi
* **Mevcut Çözüm:** `#root` max-width değeri `min(560px, calc(0.68 * (100dvh - 200px)))` formülüyle ve `.game-layout` gap değeri `clamp(10px, 2.2vh, 20px)` ile dikey yüksekliğe duyarlı (height-aware) olarak sınırlandırılmıştır.
* **Polishing Sırasındaki Riskler:** Yeni eklenecek olan PWA update toast bildiriminin veya ses butonlarının dikey yüksekliği artırarak bu formülü geçersiz kılması.
* **Aksiyon:** Update toast bildirimi absolute/fixed pozisyonda, board veya tray etkileşimini engellemeyecek bir katmanda (overlay) konumlandırılacak, dikey flex bütçesini tüketmeyecektir.
