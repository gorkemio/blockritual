import { useCallback } from "react";
import { audioEngine } from "../audio/audioEngine";
import { SoundEvent } from "../audio/types";

export function useGameAudio() {
  const playSound = useCallback((event: SoundEvent) => {
    audioEngine.play(event);
  }, []);

  const setMute = useCallback((muted: boolean) => {
    audioEngine.setMute(muted);
  }, []);

  return {
    playSound,
    setMute,
  };
}
