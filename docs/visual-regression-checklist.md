# Visual Regression Checklist - Manuel Test Adımları

Bu doküman, Block Ritual oyununun farklı tarayıcılarda ve viewport boyutlarında görsel uyumluluğunu doğrulamak için manuel test prosedürlerini listeler. Yerel tarayıcı otomasyonu macOS kısıtları nedeniyle çalışmadığı için, bu adımlar geliştiriciler veya QA uzmanları tarafından manuel gerçekleştirilmelidir.

## 1. Hazırlık ve Kurulum
- [ ] Local dev sunucusunu başlatın: `npm run dev`
- [ ] Tarayıcınızda (Chrome/Safari/Firefox) `http://localhost:5174/` adresini açın.
- [ ] Tarayıcı geliştirici konsolunu (F12 / Cmd+Opt+I) açıp Console tabında herhangi bir kırmızı hata (Error) veya sarı uyarı (Warning) bulunmadığını doğrulayın.

## 2. Viewport ve Responsive Scaling Testleri
Tarayıcı penceresini veya DevTools Device Toolbar'ı kullanarak aşağıdaki çözünürlükleri simüle edin:

### A. Mobil Viewportlar
- [ ] **320 x 568 (iPhone SE):**
  - Board, score panel, tray ve controls dikey kolon halinde ekrana sığmalı, yatay kaydırma çubuğu (horizontal scrollbar) çıkmamalıdır.
  - `CLEARS` label'ı sığmalı ve kesilmeden okunmalıdır.
- [ ] **390 x 844 (iPhone 13/14 Pro):**
  - Board dikey olarak dengeli durmalı ve elemanların dokunma hedefleri (hit targets) rahatça basılabilmelidir.
- [ ] **430 x 932 (iPhone 14 Pro Max):**
  - Geniş ekran mobilde board taşmamalı ve aspect-ratio korunmalıdır.

### B. Tablet ve Masaüstü (Widescreen) Viewportlar
- [ ] **1366 x 768 (Standart Notebook & Kısa Ekran):**
  - Undo ve New Board butonları dikey scrollbar (dikey kaydırma) gerekmeden tamamen görünür kalmalıdır.
  - Board sığacak şekilde küçülmeli fakat oynanabilir boyutta olmalıdır.
  - Piece tray tamamen ekrana sığmalıdır.
- [ ] **1440 x 800 (Browser Chrome ile Düşük Yükseklik):**
  - Butonlar ve tray dikey taşma yapmadan ekranda kalmalıdır.
- [ ] **1440 x 900 (Masaüstü Notebook):**
  - Arayüz elemanları dengeli yerleşmeli, dikey boşluklar daralmadan butonlar görünür olmalıdır.
- [ ] **1920 x 1080 (Geniş Masaüstü Monitörü):**
  - Board ve tüm oyun kolonu maksimum `560px` genişliğinde kilitlenmelidir (devasa hale gelip piksellenmemelidir).
  - Masaüstü görünümde hover efektleri ve focus ring'ler net olarak çizilmelidir.
- [ ] **768 x 1024 (iPad / Portre Tablet):**
  - Genişlik kısıtı kuralı çalışmalı, dikey kaydırma oluşmamalıdır.
- [ ] **Bütün Masaüstü Boyutlarında:**
  - Board, tray ve controls paneli yatayda aynı kolon sütun hizalamasına bağlı kalmalıdır.
  - Yatay kaydırma çubuğu (horizontal scrollbar) kesinlikle çıkmamalıdır.

## 3. Oyun İçi Durumlar ve Etkileşimler
- [ ] **Clears Metadatasının Doğrulanması:**
  - Skor panelindeki `CLEARS` hanesinin başlangıçta `0` olduğunu doğrulayın.
  - Satır veya sütun dolduğunda clears hanesinin doğru şekilde arttığını (+1 veya combo ise +2 vb.) kontrol edin.
  - **Undo Testi:** Bir hamle yapıp satır silindikten sonra `Undo` butonuna basın. Clears değerinin eski değerine döndüğünü teyit edin.
  - **Reset Testi:** `New Board` butonuna basın, açılan dialogda onay verip yeni oyunu başlatın. Clears değerinin sıfırlandığını, ancak `Best` skorunun korunduğunu doğrulayın.
- [ ] **Google Fonts / CDN İstekleri Kontrolü:**
  - DevTools Network sekmesini açın ve sayfayı tamamen yenileyin (Cmd+R / Ctrl+F5).
  - `fonts.googleapis.com` veya `fonts.gstatic.com` adreslerine hiçbir harici ağ isteği (external request) gitmediğini doğrulayın. Fontların yerel sistem font stack'i üzerinden render edildiğinden emin olun.
