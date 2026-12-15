"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";

interface AudioContextValue {
  isPlaying: boolean;
  toggleAudio: () => Promise<void>;
}

const AudioContext = createContext<AudioContextValue>({
  isPlaying: false,
  toggleAudio: async () => {},
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { showToast } = useToast();

  const toggleAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      showToast({
        title: "Christmas Magic Radio paused",
        tone: "info",
      });
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      showToast({
        title: "Christmas Magic Radio playing",
        message: "Jingle Bells (1850 arrangement)",
        tone: "info",
      });
    } catch {
      setIsPlaying(false);
      showToast({
        title: "Audio unavailable",
        message: "Could not start playback on this browser.",
        tone: "error",
      });
    }
  }, [isPlaying, showToast]);

  return (
    <AudioContext.Provider value={{ isPlaying, toggleAudio }}>
      <audio
        ref={audioRef}
        src="/audio/jingle-bells.mp3"
        loop
        preload="none"
        onError={() => setIsPlaying(false)}
      />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
