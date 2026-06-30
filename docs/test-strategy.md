# Test Strategy - Block Ritual PWA & Audio

Bu doküman, Block Ritual PWA ve Web Audio ses katmanlarının doğruluğunu ve dayanıklılığını doğrulamak için kullanılacak test stratejisini açıklar.

## 1. Web Audio Birim Testleri (Unit Tests)
Node.js ve Vitest test ortamında tarayıcının ses motoru düğümleri bulunmadığından, testlerin çökmesini önlemek için şu strateji uygulanacaktır:
* **Audio Engine Mocking:** `audioEngine.ts` içerisinde tarayıcı ortamı doğrulanır. Test ortamında class çağrıları sessiz moda (no-op) düşecektir.
* **Sound Preferences Testleri (`audio.spec.ts`):**
  - Ses tercihinin varsayılan olarak kapalı (`off`) olduğu.
  - Ses butonu tıklandığında durumun `on` haline geçtiği ve LocalStorage'da doğru şekilde saklandığı.
  - Hatalı veya bozuk ses tercihi verilerinde (örneğin boolean olmayan değerler) güvenli varsayılan değere (`off`) fallback yapıldığı.
  - Ses kapalıyken AudioContext veya oscillator nesnelerinin hiçbir şekilde oluşturulmadığı (bellek tasarrufu testi).
  - Undo, New Game, Line Clear ve Game Over tetiklendiğinde ses motoru fonksiyonlarının çağrıldığı.

## 2. PWA ve Offline Testleri
PWA davranışları production build ve preview sunucusu üzerinde manuel olarak denetlenecektir:
* **Manifest Doğrulaması:**
  - Chrome DevTools -> Application -> Manifest sekmesinde manifests'in hata almadan parsellendiği.
  - start_url, scope ve icon yollarının base path ile eşleştiği.
* **Offline Service Worker Tescili:**
  - Sayfa ilk açıldıktan sonra Service Worker'ın tescil edildiği.
  - Tarayıcı çevrimdışı moda (Offline) alındığında ve sayfa yenilendiğinde oyunun tüm static asset'lerle sarsıntısız açıldığı.
  - Çevrimdışı modda oynamaya devam edildiğinde LocalStorage state'inin korunduğu ve puanların güncellendiği.

## 3. Base-Path Build Testleri
Uretilen HTML ve JS bundle'ları üzerinde yolların doğruluğu denetlenecektir:
* `build:games` sonrasında üretilen `dist/index.html` içerisindeki tüm linklerin `/games/blockritual/` alt dizinini gösterdiği.
* `build:subdomain` sonrasında yolların `/` root dizinini gösterdiği.
