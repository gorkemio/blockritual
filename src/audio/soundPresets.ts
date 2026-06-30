import { SoundEvent } from "./types";

export interface TonePreset {
  oscType: OscillatorType;
  startFreq: number;
  endFreq?: number; // Optional frequency sweep
  sweepDuration?: number; // Duration of the frequency sweep
  attack: number; // in seconds
  decay: number; // in seconds
  sustain?: number; // ratio (0 to 1)
  release: number; // in seconds
  gain: number; // base volume ratio (0 to 1)
}

export type SoundPreset = TonePreset[];

export const SOUND_PRESETS: Record<SoundEvent, SoundPreset> = {
  select: [
    {
      oscType: "sine",
      startFreq: 880,
      endFreq: 1200,
      sweepDuration: 0.03,
      attack: 0.001,
      decay: 0.03,
      sustain: 0,
      release: 0.01,
      gain: 0.15,
    },
  ],
  place: [
    {
      oscType: "triangle",
      startFreq: 220,
      attack: 0.01,
      decay: 0.08,
      sustain: 0.1,
      release: 0.04,
      gain: 0.35,
    },
  ],
  clear: [
    {
      oscType: "sine",
      startFreq: 330,
      endFreq: 440,
      sweepDuration: 0.08,
      attack: 0.015,
      decay: 0.12,
      sustain: 0.2,
      release: 0.06,
      gain: 0.25,
    },
    {
      oscType: "sine",
      startFreq: 554,
      attack: 0.015,
      decay: 0.12,
      sustain: 0.2,
      release: 0.06,
      gain: 0.18,
    },
  ],
  combo: [
    {
      oscType: "sine",
      startFreq: 330,
      endFreq: 440,
      sweepDuration: 0.08,
      attack: 0.015,
      decay: 0.15,
      sustain: 0.2,
      release: 0.08,
      gain: 0.22,
    },
    {
      oscType: "sine",
      startFreq: 554,
      attack: 0.015,
      decay: 0.15,
      sustain: 0.2,
      release: 0.08,
      gain: 0.15,
    },
    {
      oscType: "sine",
      startFreq: 659,
      attack: 0.015,
      decay: 0.15,
      sustain: 0.2,
      release: 0.08,
      gain: 0.12,
    },
  ],
  undo: [
    {
      oscType: "sine",
      startFreq: 330,
      endFreq: 220,
      sweepDuration: 0.09,
      attack: 0.005,
      decay: 0.09,
      sustain: 0,
      release: 0.03,
      gain: 0.2,
    },
  ],
  reset: [
    {
      oscType: "sine",
      startFreq: 261,
      endFreq: 523,
      sweepDuration: 0.1,
      attack: 0.008,
      decay: 0.1,
      sustain: 0.1,
      release: 0.05,
      gain: 0.25,
    },
  ],
  gameover: [
    {
      oscType: "triangle",
      startFreq: 196,
      endFreq: 146,
      sweepDuration: 0.18,
      attack: 0.02,
      decay: 0.18,
      sustain: 0,
      release: 0.1,
      gain: 0.35,
    },
  ],
  toggle: [
    {
      oscType: "sine",
      startFreq: 659,
      attack: 0.002,
      decay: 0.04,
      sustain: 0,
      release: 0.01,
      gain: 0.2,
    },
  ],
};
