import { describe, it, expect, beforeEach, vi } from "vitest";
import { saveSoundPreference, loadSoundPreference } from "../game/storage";
import { audioEngine } from "../audio/audioEngine";

describe("Audio System", () => {
  beforeEach(() => {
    localStorage.clear();
    audioEngine.setMute(true); // reset engine state to muted
  });

  it("should have sound disabled by default", () => {
    expect(loadSoundPreference()).toBe(false);
  });

  it("should save and load sound preference correctly", () => {
    saveSoundPreference(true);
    expect(loadSoundPreference()).toBe(true);

    saveSoundPreference(false);
    expect(loadSoundPreference()).toBe(false);
  });

  it("should handle corrupted preferences in storage gracefully", () => {
    localStorage.setItem("block-ritual:preferences:v1", "{invalid-json-data");
    expect(loadSoundPreference()).toBe(false); // fallback to false
  });

  it("should not play sounds when muted", () => {
    const initSpy = vi.spyOn(audioEngine as any, "init");
    audioEngine.play("place");
    expect(initSpy).not.toHaveBeenCalled();
    initSpy.mockRestore();
  });

  it("should attempt to initialize AudioContext when unmuted", () => {
    const initSpy = vi.spyOn(audioEngine as any, "init");
    audioEngine.setMute(false);
    audioEngine.play("place");
    expect(initSpy).toHaveBeenCalled();
    initSpy.mockRestore();
  });
});
