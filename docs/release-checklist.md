# Release Checklist - Block Ritual

Bu liste, oyunun canlı yayına (production) alınmasından önce doğrulanması gereken kritik kontrol adımlarını içerir.

## 1. Kod Temizliği ve Cila (Audit & Polish)
- [ ] `index.html` ve CSS dosyalarında hiçbir harici CDN veya Google Fonts `<link>` referansı kalmadığını Network sekmesinden doğrulayın.
- [ ] Font ailesinin pure sistem font stack'i ile render edildiğini teyit edin.
- [ ] Konsolda (Console tab) hiçbir uyarı (warning), kullanılmayan import veya hata bulunmadığını doğrulayın.

## 2. Ses Sistemi (Web Audio)
- [ ] Oyun ilk açıldığında sesin varsayılan olarak kapalı (`off`) olduğunu kontrol edin.
- [ ] Ses butonuna basıldığında kısa bir onay bip sesinin çalıştığını doğrulayın.
- [ ] Ses açıkken yapılan geçerli yerleşimlerde kısa tok seramik sesinin (`Valid Placement`) tetiklendiğini kontrol edin.
- [ ] Satır temizlendiğinde `Line Clear` sesinin çalıştığını ve çoklu temizlemede tınının dolgunlaştığını doğrulayın.
- [ ] `Undo` ve `New Game` tıklandığında tınıların ADSR zarfına göre sarsıntısız çaldığını teyit edin.
- [ ] Ses kapalıyken AudioContext'in tamamen suspended veya uninstantiated kaldığını (tarayıcı ses grafiğinde düğüm oluşturmadığını) doğrulayın.

## 3. PWA ve Offline Çalışma
- [ ] Manifest dosyasının (`manifest.webmanifest`) tarayıcıda başarıyla yüklendiğini doğrulayın (Chrome DevTools -> Application -> Manifest).
- [ ] `start_url` ve `scope` alanlarının derleme türüne göre doğru base path'i (`/games/blockritual/` veya `/`) hedeflediğini kontrol edin.
- [ ] Precache listesinin oluşturulduğunu ve service worker'ın başarıyla tescil edildiğini (`Status: activated and running`) doğrulayın.
- [ ] Tarayıcıyı **Offline** moda alıp sayfayı yenileyin. Oyunun tüm görselleri, skorları, ses tercihleri ve geçmişiyle sorunsuz açıldığını teyit edin.
- [ ] Service worker dosyasının `gorkem.io` altındaki diğer oyunların isteklerine müdahale etmediğini ( scope kısıtı ile) doğrulayın.

## 4. Güncelleme (Update Toast) Bildirimi
- [ ] Yeni bir build deploy edildiğinde (veya service worker versiyonu güncellendiğinde) arayüzde "New version ready" bildiriminin belirdiğini kontrol edin.
- [ ] `Later` butonuna basıldığında oyun akışının kesilmediğini teyit edin.
- [ ] `Reload` tıklandığında oyun state'inin LocalStorage'a yazıldığını, service worker'ın skipWaiting tetiklediğini ve sayfanın hatasız yenilendiğini doğrulayın.

## 5. Derleme ve Deployment
- [ ] `build:games` script'inin `/games/blockritual/` base path'i ile hatasız build aldığını kontrol edin.
- [ ] `build:subdomain` script'inin `/` base path'i ile hatasız build aldığını kontrol edin.
- [ ] Üretilen HTML dosyalarındaki `canonical` URL'lerin `https://gorkem.io/games/blockritual/` adresini gösterdiğini teyit edin.
