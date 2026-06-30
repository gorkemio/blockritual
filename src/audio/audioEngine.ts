import { SOUND_PRESETS, TonePreset } from "./soundPresets";
import { SoundEvent } from "./types";

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private lastPlayTime: Record<string, number> = {};

  constructor() {
    // Audio engine starts muted by default
  }

  /**
   * Initializes the AudioContext if it hasn't been initialized yet.
   * Autoplay policy friendly.
   */
  private init(): boolean {
    if (this.ctx) return true;

    // Check for browser support
    const AudioContextClass =
      typeof window !== "undefined" &&
      (window.AudioContext || (window as any).webkitAudioContext);

    if (!AudioContextClass) {
      return false;
    }

    try {
      this.ctx = new AudioContextClass();
      return true;
    } catch (e) {
      console.warn("Failed to create AudioContext:", e);
      return false;
    }
  }

  /**
   * Toggles the mute state. If unmuted, triggers AudioContext initialization.
   */
  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (!muted) {
      this.init();
      this.resumeContext();
    }
  }

  /**
   * Resumes the suspended AudioContext (required by browser autoplay policy).
   */
  private resumeContext() {
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch((err) => {
        console.warn("Could not resume AudioContext:", err);
      });
    }
  }

  /**
   * Plays a pre-configured sound event.
   */
  public play(event: SoundEvent) {
    if (this.isMuted) return;

    // Initialize/resume context
    if (!this.init()) return;
    this.resumeContext();

    const ctx = this.ctx;
    if (!ctx) return;

    // Anti-spam debounce / throttle
    const now = Date.now();
    const lastPlayed = this.lastPlayTime[event] || 0;
    
    // Throttle fast successive plays (except clears/combos which have higher priority)
    if (event !== "clear" && event !== "combo" && now - lastPlayed < 60) {
      return;
    }
    this.lastPlayTime[event] = now;

    const preset = SOUND_PRESETS[event];
    if (!preset) return;

    const audioTime = ctx.currentTime;

    for (const tone of preset) {
      this.playTone(ctx, tone, audioTime);
    }
  }

  /**
   * Sentezler ve çalar.
   */
  private playTone(ctx: AudioContext, tone: TonePreset, startTime: number) {
    try {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = tone.oscType;

      // Set frequency
      osc.frequency.setValueAtTime(tone.startFreq, startTime);
      if (tone.endFreq && tone.sweepDuration) {
        osc.frequency.exponentialRampToValueAtTime(
          tone.endFreq,
          startTime + tone.sweepDuration
        );
      }

      // Configure gain ADSR envelope
      const gainEnv = gainNode.gain;
      const attackTime = tone.attack;
      const decayTime = tone.decay;
      const sustainValue = tone.sustain ?? 0;
      const releaseTime = tone.release;
      const peakGain = tone.gain;

      // Total duration
      const duration = attackTime + decayTime + releaseTime;

      gainEnv.setValueAtTime(0, startTime);
      gainEnv.linearRampToValueAtTime(peakGain, startTime + attackTime);
      
      if (sustainValue > 0) {
        gainEnv.exponentialRampToValueAtTime(
          peakGain * sustainValue,
          startTime + attackTime + decayTime
        );
        gainEnv.setValueAtTime(peakGain * sustainValue, startTime + attackTime + decayTime);
        gainEnv.exponentialRampToValueAtTime(0.0001, startTime + duration);
      } else {
        gainEnv.exponentialRampToValueAtTime(0.0001, startTime + attackTime + decayTime);
      }

      // Connections
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start and Stop scheduling
      osc.start(startTime);
      osc.stop(startTime + duration);

      // Explicit cleanup to prevent memory leaks and dangling node graphs
      osc.onended = () => {
        try {
          osc.disconnect();
          gainNode.disconnect();
        } catch {
          // ignore already disconnected
        }
      };

      // Fallback cleanup timer in case onended doesn't fire (e.g. background tab)
      setTimeout(() => {
        try {
          osc.disconnect();
          gainNode.disconnect();
        } catch {
          // ignore
        }
      }, (duration * 1000) + 100);

    } catch (err) {
      console.warn("Failed playing Web Audio synthesizer tone:", err);
    }
  }
}

// Singleton instances
export const audioEngine = new AudioEngine();
