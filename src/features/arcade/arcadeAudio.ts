export type ArcadeChimeKind = "success" | "catch" | "alert";

/**
 * Plays a gentle Web Audio API chime ONLY when the user has explicitly
 * enabled Christmas Magic Radio (`useAudio().isPlaying === true`).
 * Never auto-plays audio on its own and fails silently in JSDOM/SSR.
 */
export function playArcadeChime(
  audioEnabled: boolean,
  kind: ArcadeChimeKind = "success"
): void {
  if (!audioEnabled || typeof window === "undefined") {
    return;
  }

  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) {
    return;
  }

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = kind === "alert" ? "triangle" : "sine";

    if (kind === "catch") {
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
    } else if (kind === "alert") {
      osc.frequency.setValueAtTime(329.63, now);
      osc.frequency.exponentialRampToValueAtTime(246.94, now + 0.14);
    } else {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.16);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
    osc.onended = () => {
      void ctx.close().catch(() => {});
    };
  } catch {
    // Ignore audio context restrictions gracefully.
  }
}
