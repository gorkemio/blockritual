# Audio Audit - Block Ritual

Bu doküman, oyuna eklenecek olan minimal Web Audio ses sisteminin entegrasyon noktalarını, browser engellerini ve teknik kısıtları analiz eder.

## 1. Ses Event Tetikleme Noktaları (Triggers)
Aşağıdaki oyun durumlarında (game events) ses geri bildirimi verilecektir:

1. **Piece Selection (Parça Seçimi):** Tray içerisindeki bir parçaya tıklandığında. Çok hafif, yüksek frekanslı, çok kısa tekil bir tıklama sesi. (Tercihen aşırı spam olmaması için çok hafif veya opsiyonel).
2. **Valid Placement (Yerleşim):** Şeklin board'a başarıyla oturması durumu. Yumuşak, pes, tok bir "seramik yerleşme" tınısı (80ms - 120ms).
3. **Line Clear (Satır/Sütun Silinme):** Bir veya birden fazla satır silindiğinde. Placement tınısından daha zengin ve yükselen bir "soft resolve" tınısı (120ms - 180ms).
4. **Combo (Çoklu Silme):** Aynı anda 2 veya daha fazla çizgi silindiğinde. Standart line clear sesine eklenen ince bir uyumlu ikinci ton (overtone).
5. **Undo (Geri Alma):** `Undo` butonuna basıldığında. Sakin, frekansı düşen (descending) bir tını (100ms - 140ms).
6. **New Game Reset (Yeniden Başlama):** Dialog onaylandığında. İki notalı sade bir yükselen ton (reset chord, 150ms).
7. **Game Over (Oyun Bitti):** Blok sığmadığında. Düşük enerjili, dramatik olmayan sakin bir azalan tını (200ms).
8. **Sound Toggle Confirmation (Ses Açılışı):** Oyuncu sesi kapalıyken açtığında. Nazik bir onay bip sesi.

## 2. Teknik Kısıtlamalar ve Tarayıcı Politikaları
* **Autoplay Policy (Otomatik Çalma Engeli):** Tarayıcılar kullanıcı sayfayla etkileşime girmeden (tıklama, dokunma) ses çalınmasına izin vermez. Bu durum konsolda `Autoplay rejection` hatalarına yol açar.
  - *Çözüm:* `AudioContext` nesnesi uygulama açılırken değil, ancak ve ancak **kullanıcı ses butonuna ilk bastığında veya ses açıkken board'da ilk hamlesini yaptığında** (`AudioContext.state === "suspended"` ise `resume()` edilerek) lazy-load olarak başlatılacaktır.
* **Ses Durumu ve Tercihler:** Ses varsayılan olarak kapalı (`off`) başlar. Tercihler `block-ritual:preferences:v1` anahtarı altında (`theme` ile birlikte) LocalStorage'da saklanacaktır. Ses kapalıyken hiçbir Web Audio nesnesi oluşturulmayacak ve bellek tüketilmeyecektir.

## 3. Bellek Sızıntısı (Memory Leak) ve Performans Riskleri
* **Risk:** Hızlı yerleştirme veya buton tıklamalarında oluşturulan her ses için yeni bir `OscillatorNode` ve `GainNode` üretilecektir. Bu düğümler (node) çalma bittikten sonra doğru şekilde bellekten atılmazsa (garbage collection) zamanla bellek sızıntısına ve performans düşüşüne sebep olur.
  - *Çözüm:* Her çalma işleminde düğümler bağlanıp tetiklendikten sonra, ses süresi bitiminde `oscillator.stop()`, ardından `oscillator.disconnect()` ve `gainNode.disconnect()` çağrılarak düğümlerin AudioContext grafiğinden temizlenmesi garanti altına alınacaktır.
* **Input Jitter:** Oyuncu ardışık hızlı hareketler yaptığında ses birikmesini önlemek adına ses tetiklemelerine minimal bir throttle/debounce koruması eklenecektir.
