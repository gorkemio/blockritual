# Final Polish and Validation Plan

Bu doküman, Block Ritual oyununda gerçekleştirilecek son kalite cilalamalarını (clears metriği, desktop ölçeklendirmesi, yerel sistem fontları ve dürüst QA raporlaması) ve doğrulama stratejisini açıklar.

## 1. Streak → Clears Değişimi Analizi
* **Mevcut Streak State Kaynağı:** `src/hooks/useBlockRitualGame.ts` içerisindeki `streak` state'i. Ardışık line clear yapılan hamleleri takip eder.
* **Oyuncu Açısından Zayıflığı:** Streak değeri temizleme yapılamayan ilk turda anında `0` olur. Bu durum, oyuncuda sürekli "sıfırlanma" ve "başarısızlık" hissi yaratır. Stratejik odaklanma oyununda geçici bir streak yerine, oyun boyunca yapılan toplam temizliğin gösterilmesi çok daha tatmin edicidir.
* **Clears State Kaynağı:** Oyun motorumuzda zaten mevcut olan `clears` state'i (`src/hooks/useBlockRitualGame.ts:27`). Bu state, oyun boyunca temizlenen tüm satır ve sütunların toplam sayısını tutar.
* **Combo, Streak ve Clears Farkı:**
  - **Clears (Temizlemeler):** Oyunda temizlenen toplam satır ve sütun sayısı (kalıcı artan metrik).
  - **Combo (Çoklu Temizleme):** Tek bir hamlede aynı anda 2 veya daha fazla çizgi silindiğinde uygulanan çarpan katsayısı.
  - **Streak (Seri):** Sıfırlanma riski olan ardışık turlar serisi.
* **UYGULAMA PLANI:**
  - ScorePanel üzerindeki `STREAK` kartı `CLEARS` kartı ile yer değiştirecektir.
  - Değer olarak `clears` state'i basılacaktır.
  - Oyun mantığındaki `streak` ve `combo` puanlama hesapları arka planda olduğu gibi korunacaktır (oyun kuralları bozulmaz).
  - Undo yapıldığında clears değeri doğru bir şekilde önceki state'in clears değerine geri dönecektir. New Game'de clears sıfırlanacaktır.
  - A11y: Screen reader etiketleri `Cleared lines: X` şeklinde okunacak ve `aria-live` güncellenecektir.

## 2. Desktop Board ve Oyun Kolonu Ölçeklendirmesi
* **Mevcut Ölçüler:** `#root` ana sarmalayıcısının `max-width` değeri `480px` ile sabittir. Geniş ekranlarda board ve tray yanlarda çok fazla boş alan bırakarak küçük bir widget gibi görünmektedir.
* **Büyüme Sorunu Nedeni:** Sabit `480px` sınırı tablet ve masaüstü monitörlerde uygulamanın gücünü ve netliğini azaltmaktadır.
* **Responsive Scaling Yaklaşımı:**
  - Mobil görünüm (320px - 430px) olduğu gibi korunacaktır.
  - 768px (Tablet) ve üzeri genişliklerde kolon genişliği kademeli olarak artırılacaktır.
  - Breakpoint veya esnek scaling için CSS media query ve `max-width` esnekliği uygulanacaktır:
    ```css
    @media (min-width: 768px) {
      #root {
        max-width: 560px; /* Tablet ve masaüstünde dengeli bir büyüme */
      }
    }
    ```
  - Tüm grid, board hücreleri ve tray parçaları flex/aspect-ratio tabanlı tasarlandığı için root genişleyince otomatik olarak orantılı büyüyecek; gap ve border-radius oranları doğal kalacaktır.

## 3. Harici Font ve CDN Bağımlılıklarının Kaldırılması
* **Mevcut Referanslar:** 
  - `index.html` içerisinde Google Fonts `link` etiketleri (`https://fonts.googleapis.com` ve `https://fonts.gstatic.com` ile `Inter` ve `Outfit` font dosyaları).
  - `src/index.css` içerisinde `--font-family` değişkeninde bu fontlara yapılan atıflar.
* **UYGULAMA PLANI:**
  - `index.html` içerisindeki tüm Google Fonts `<link>` etiketleri kaldırılacaktır.
  - Harici font CDN istekleri tamamen sıfırlanacaktır.
  - Yerel/sistem font ailesi (System Font Stack) kullanılacaktır:
    ```css
    --font-family: 'Outfit', 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    ```
  - `Outfit` veya `Inter` kullanıcının sisteminde yüklüyse öncelikli kullanılacak, yoksa sistemin varsayılan san-serif fontlarına (system-ui, -apple-system vb.) kayıpsız fallback yapılacaktır.
  - Letter-spacing ve font-weight değerleri sistem fontlarına uyum sağlayacak şekilde test edilecektir.

## 4. Dürüst QA ve Doğrulama Planı
* **Otomasyon Sorunu:** macOS üzerinde yerel Chrome otomasyon aracı (`local chrome mode is only supported on Linux` hatası nedeniyle) çalışmamaktadır.
* **Dürüstlük İlkesi:** Görsel testlerin otomasyonla yapıldığı iddia edilmeyecektir. "Verified" ibaresi sadece kod ve yerel sunucu doğrulaması için kullanılacaktır.
* **Fiziksel Cihaz Test Durumu:** Fiziksel test imkanı olmadığından, teslim raporunda fiziksel cihaz testi `Not executed` (Çalıştırılmadı) olarak raporlanacaktır.
* **Doğrulama Yaklaşımı:**
  - CSS kod seviyesinde responsive kuralları kontrol edilecektir.
  - `docs/visual-regression-checklist.md` dosyası manuel test adımlarıyla güncellenecektir.
  - `docs/physical-device-test-plan.md` dosyası oluşturulacak; iOS/Android platformlarındaki test senaryoları ve beklenen sonuçlar eklenecek, sonuç haneleri `Not executed` veya `Blocked` olarak dürüstçe doldurulacaktır.

## 5. Test Planı ve Regresyon Riskleri
* **Birim Testleri:** `src/tests/scoring.spec.ts` ve `src/tests/components.spec.tsx` dosyaları güncellenerek `CLEARS` etiketinin ve skor paneli clears değerinin doğruluğu test edilecektir.
* **Uygulanacak Komutlar:**
  - `npm run lint`
  - `npm run typecheck`
  - `npm run test`
  - `npm run build`
* **Regresyon Riskleri:** 
  - Geniş ekran scaling'in mobil düzeni bozması (Medya sorgusu sadece `>=768px` hedefleyerek bu riski sıfırlar).
  - Harici fontların kalkmasıyla yazıların taşması veya wrapping oluşması (Buna karşı harfler arası boşluklar ve paddingler kontrol edilecektir).
