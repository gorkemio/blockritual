# Audio Design Plan - Block Ritual

Bu doküman, Block Ritual'ın sakin, minimalist ve "focus-friendly" ses atmosferi için kullanılacak Web Audio API sentezleyici (synthesizer) parametrelerini ve kod mimarisini tanımlar.

## 1. Sentezleyici Parametreleri (Sound Synthesizer Specs)
Sesler harici dosya indirilmeden, tarayıcının kendi `OscillatorNode` ve `GainNode` düğümleri kullanılarak gerçek zamanlı sentezlenecektir. Aşırı keskin tınıları önlemek için dalga tipi olarak çoğunlukla `sine` (sinüs) veya `triangle` (üçgen) tercih edilecek, sert kare (`square`) veya testere (`sawtooth`) dalgalarından kaçınılacaktır.

Her ses için ADSR (Attack, Decay, Sustain, Release) zarfı (envelope) uygulanacaktır:

### A. Piece Selection (Seçim Tıklaması)
* **Oscillator Type:** `sine`
* **Frequency:** 880Hz'den 1200Hz'e hızlı bir kayış (pitch sweep).
* **Gain Envelope:** Attack: 1ms, Decay: 30ms, Sustain: 0, Release: 10ms.
* **Ses Karakteri:** Çok hafif, yüksek frekanslı bir ahşap dokunuş sesi.
* **Duration:** 40ms.

### B. Valid Placement (Blok Yerleştirme)
* **Oscillator Type:** `triangle` (sıcaklık hissi için) + `sine` sub-bass katmanı.
* **Frequency:** 220Hz (A3 notası).
* **Gain Envelope:** Attack: 10ms, Decay: 80ms, Sustain: 0.1, Release: 40ms.
* **Ses Karakteri:** Seramik veya ahşap parçanın yumuşakça yuvasına oturma hissi.
* **Duration:** 130ms.

### C. Line Clear (Satır/Sütun Silme)
* **Oscillator Type:** Çift Oscillator (`sine` + `sine`).
* **Frequencies:**
  - Ton 1: 330Hz (E4 notası) -> 440Hz'e (A4) 80ms'de kayış.
  - Ton 2: 554Hz (C#5 notası) (Uyumlu majör tını).
* **Gain Envelope:** Attack: 15ms, Decay: 120ms, Sustain: 0.2, Release: 60ms.
* **Ses Karakteri:** Temizleme hissini pekiştiren hafif parlak ama sakin, yükselen majör aralık.
* **Duration:** 200ms.

### D. Combo (Çoklu Silme)
* **Oscillator Type:** Üçlü ton sentezi. Line clear tonuna ek olarak 659Hz (E5) tonunun eklenmesiyle daha dolgun bir akor oluşturulması.
* **Gain Envelope:** Attack: 15ms, Decay: 150ms, Sustain: 0.2, Release: 80ms.
* **Duration:** 250ms.

### E. Undo (Geri Alma)
* **Oscillator Type:** `sine`
* **Frequency:** 330Hz'den 220Hz'e dikey frekans düşüşü (descending sweep).
* **Gain Envelope:** Attack: 5ms, Decay: 90ms, Sustain: 0, Release: 30ms.
* **Ses Karakteri:** Sakin bir geri sarma sinyali.
* **Duration:** 120ms.

### F. Reset (New Game)
* **Oscillator Type:** `sine`
* **Frequencies:** 261Hz (C4) ardından hızlıca 523Hz (C5).
* **Gain Envelope:** Attack: 8ms, Decay: 100ms, Sustain: 0.1, Release: 50ms.
* **Duration:** 180ms.

### G. Game Over (Oyun Sonu)
* **Oscillator Type:** `triangle`
* **Frequency:** 196Hz (G3) -> 146Hz (D3) yavaş azalan ton.
* **Gain Envelope:** Attack: 20ms, Decay: 180ms, Sustain: 0, Release: 100ms.
* **Duration:** 300ms.

### H. Sound Toggle Confirmation (Ses Açılışı)
* **Oscillator Type:** `sine`
* **Frequency:** 659Hz (E5) kısa bip.
* **Gain Envelope:** Attack: 2ms, Decay: 40ms, Release: 10ms.
* **Duration:** 50ms.

## 2. Modüler Kod Yapısı
Ses mimarisi şu şekilde ayrıştırılacaktır:
1. `src/audio/types.ts`: Ses event isimleri ve ses durumlarının tipleri.
2. `src/audio/soundPresets.ts`: Yukarıdaki frekans, süre ve kazanç (gain) parametrelerinin statik tanımları.
3. `src/audio/audioEngine.ts`: Web Audio API düğümlerinin yönetildiği, `AudioContext`'in lazy-load kurulduğu saf sentezleyici sınıfı/fonksiyonları.
4. `src/hooks/useGameAudio.ts`: React state ve event döngüsüyle audio engine arasındaki iletişimi sağlayan hook.

## 3. Test Edilebilirlik Stratejisi
* Node.js/Vitest test ortamında Web Audio API (`window.AudioContext`, `window.OscillatorNode`) varsayılan olarak bulunmaz.
* Testlerin hata vermesini önlemek için `audioEngine.ts` içerisinde tarayıcı desteği kontrolü yapılacak (`typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)`), eğer API bulunamazsa ses motoru sessiz modda (`silent fallback`) çalışmaya devam edecektir.
* Vitest birim testlerinde bu ses motoru sahte (mock) AudioContext ile test edilecektir.
