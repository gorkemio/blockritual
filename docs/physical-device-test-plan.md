# Physical Device Test Plan - Block Ritual

Bu dosya, Block Ritual oyununun gerçek mobil ve tablet cihazlar üzerindeki test planını ve QA durumunu gösterir. Geliştirme ortamında fiziksel cihaz erişimi bulunmadığından tüm test adımları dürüstçe `Not executed` (Çalıştırılmadı) olarak işaretlenmiştir.

## Fiziksel Cihaz Test Matrisi

| Platform | Cihaz | Tarayıcı | Test Senaryosu | Beklenen Sonuç | Sonuç | Not |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **iPhone** | iPhone 13 / 14 | Safari | 320px / 390px ekran sığması | Taşma olmadan dikey kolon halinde sığmalı, yatay scrollbar olmamalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 14 Pro | Safari | Safe area / Notch koruması | Çentik (Dynamic Island) ve home bar alanlarında kesişme olmamalı. Logo ve 3 utility butonu tek satırda sığmalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Board touch etkileşimi | Hücreye dokunarak blok yerleştirme tıkaması kusursuz çalışmalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Tray selection | Sepetteki şekiller dokunulduğunda seçilmeli ve ölçeklenmeli. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Line clear davranışı | Satır dolunca silinmeli ve Clears sayacı güncellenmeli. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | New Game dialog | Onay penceresi açılmalı, "Keep Playing" ve "New Game" çalışmalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Light/dark tema toggle | Tema butonu tıklandığında anında renk teması değişmeli. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Landscape mod | Cihaz yan çevrildiğinde arayüz esnemeli veya scroll ile erişilebilir kalmalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Add to Home Screen (PWA) | "Add to Home Screen" linki çalışmalı, telefona standalone kurulmalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Standalone Mod SW / Cache | Çevrimdışı iken Home Screen app açılmalı, offline oynanabilmeli. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Web Audio Ses Toggle | Ses varsayılan kapalı gelmeli, tıklandığında onay sesi verip açılmalı. | **Not executed** | Fiziksel cihaz yok |
| **iPhone** | iPhone 13 | Safari | Update Toast Prompt | Yeni deploy sonrasında alt tarafta "New version ready" toast belirmeli. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Samsung S22 | Chrome | Touch etkileşimi | Board ve tray dokunmatik tepkileri anında ve sarsıntısız olmalı. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Board/tray scaling | Farklı Android ekran çözünürlüklerinde orantılı ölçeklenme olmalı. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Back gesture davranışı | Geri kaydırma hareketi oyunu veya modalları kapatmaya çalışmamalı. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Landscape mod | Arayüz yan modda bozulmadan durmalı. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Light/dark tema toggle | Android tarayıcısında tema sorunsuz güncellenmeli. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Keyboard / Accessibility | Temel roving tabindex ve aria-live anonsları test edilmeli. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Install Banner (PWA) | Kurulum penceresi açılmalı, launcher'da dairesel maskable ikon ile görünmeli. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | SW precaching / Offline | Uçak modunda uygulama cache üzerinden sorunsuz açılmalı ve oynanmalı. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Web Audio Ses Toggle | Ses açıldığında geçerli yerleşimlerde sakin marimba/synth sesleri gelmeli. | **Not executed** | Fiziksel cihaz yok |
| **Android** | Pixel 7 | Chrome | Update Toast Prompt | "Reload" butonuna basıldığında state kaybolmadan yeni SW'yi aktif etmeli. | **Not executed** | Fiziksel cihaz yok |
