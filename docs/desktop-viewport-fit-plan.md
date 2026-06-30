# Desktop Viewport Fit Plan

Bu doküman, Block Ritual oyununun 1366x768, 1440x800 ve 1440x900 gibi standart masaüstü ekranlarında alt kontrol butonlarının (`Undo`, `New Game`) dikey taşma olmadan ekrana sığdırılmasını hedefleyen planı açıklar.

## 1. Dikey Alan Bütçesi Analizi (Height Budget)
Mevcut arayüz elemanlarının dikeyde kapladığı yaklaşık pikseller:

1. **Root Dikey Paddings:** `32px` (Üst ve alt safe area boşlukları + padding)
2. **Header:** `60px` (Logo, slogan ve butonlar)
3. **Score Panel:** `64px` (Stat kartları)
4. **Instruction Text:** `30px` (Şekil yerleştirme yönergesi)
5. **Action Controls (Butonlar):** `44px` (Undo ve New Game butonları)
6. **Layout Gaps:** `100px` (5 adet gap * 20px)
7. **Board Container:** $W + 16px$ ($W$ board genişliği olmak üzere, padding'ler dahil board yüksekliği)
8. **Piece Tray Slots:** $(W / 3) / 1.15 \approx 0.29W$ (1.15 aspect ratio ile)

### Toplam Oyun Yüksekliği Formülü:
$$\text{Yükseklik} \approx 330px + 1.29W$$

* **Senaryo A: Board Genişliği ($W$) = 480px ise:**
  $$\text{Yükseklik} \approx 330 + 1.29(480) \approx 949px$$
  *Bu yükseklik 768px ve 800px yüksekliğindeki ekranlarda kesinlikle taşma yapar ve dikey scrollbar çıkartır.*
* **Senaryo B: Board Genişliği ($W$) = 560px (Desktop Max) ise:**
  $$\text{Yükseklik} \approx 330 + 1.29(560) \approx 1052px$$
  *Bu yükseklik 900px yüksekliğindeki ekranlarda bile taşarak butonları ekranın altına iter.*

## 2. Sorunun Nedeni ve vw Sınırının Yetersizliği
* **Kök Neden:** Genişlik odaklı scaling (`vw`), ekran yüksekliğinin dar olduğu landscape modlarda dikey alanı hesaba katmaz. Board genişledikçe yüksekliği de aspect-ratio gereği büyür ve aşağıdaki butonları ekran dışına iter.
* **Çözüm:** Board genişliği sadece yatay genişlikle değil, kullanılabilir **dikey viewport yüksekliği (`dvh`)** ile de sınırlandırılmalıdır.

## 3. Viewport-Height-Aware Çözüm Yaklaşımı
Tablet/Desktop (`@media (min-width: 768px)`) görünümlerinde:
1. `#root` ana oyun kolonuna dikey yüksekliği göz önünde bulunduran bir genişlik sınırı (`max-width`) atanacaktır:
   ```css
   max-width: min(560px, calc(0.68 * (100dvh - 200px)));
   ```
   * $H = 768px$ için: $\text{max-width} \approx 0.68 \times 568px \approx 386px$. Board genişliği $W \approx 354px$ olur. Toplam yükseklik $\approx 762px$ olarak hesaplanır ve dikey taşma tamamen önlenir.
   * $H = 900px$ için: $\text{max-width} \approx 0.68 \times 700px \approx 476px$.
   * $H = 1080px$ için: Sınır `560px` değerinde kilitlenir.
2. Dikey aralıklar (gaps), dikey alan daraldığında (`dvh` küçüldüğünde) esnek olacak şekilde `clamp` ile güncellenecektir:
   ```css
   .game-layout {
     gap: clamp(10px, 2vh, 20px);
   }
   ```
3. Mobil görünüm (`<768px`) dikey kısıtlardan etkilenmeyecek ve mevcut dokunmatik mobil düzeni aynen korunacaktır.

## 4. Test ve Regresyon Doğrulaması
* **Otomasyon Kısıtı:** macOS üzerinde Antigravity otomatik tarayıcısı çalışmadığı için testler tarayıcıda manuel olarak doğrulanacaktır.
* **Kontrol Edilecek Viewport'lar:**
  - 1366 x 768 (Controls görünürlüğü teyit edilecek)
  - 1440 x 800 (Controls görünürlüğü teyit edilecek)
  - 1440 x 900 (Controls görünürlüğü teyit edilecek)
  - 1920 x 1080 (Geniş ekran kısıtı teyit edilecek)
  - 390 x 844 (Mobil regresyon kontrolü)
* **Riskler:** Çok küçük ekran yüksekliklerinde (örneğin < 600px) board'un aşırı küçülme riski. Bu durum için minimum `420px` sarmalayıcı veya dikey scroll fallback koruması sağlanacaktır.
