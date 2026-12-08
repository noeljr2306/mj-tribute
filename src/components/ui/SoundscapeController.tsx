"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

// Place your Human Nature outro file at public/audio/human-nature-outro.mp3
const AUDIO_SRC = "/audio/human-nature-outro.mp3";
const TARGET_GAIN = 0.42;
const FADE_SECONDS = 1.6;

export function SoundscapeController() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const barsRef = useRef<HTMLSpanElement>(null);
  const eqTweenRef = useRef<gsap.core.Tween | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Smooth GSAP equalizer animation when audio is active
  useEffect(() => {
    const bars = barsRef.current?.querySelectorAll("[data-eq-bar]");
    if (!bars || bars.length === 0) return;

    eqTweenRef.current?.kill();

    if (isPlaying) {
      eqTweenRef.current = gsap.to(bars, {
        scaleY: () => gsap.utils.random(0.25, 1),
        duration: 0.28,
        repeat: -1,
        yoyo: true,
        stagger: {
          each: 0.06,
          from: "random",
        },
        ease: "sine.inOut",
      });
    } else {
      gsap.to(bars, {
        scaleY: 0.22,
        duration: 0.35,
        ease: "power2.out",
      });
    }

    return () => {
      eqTweenRef.current?.kill();
    };
  }, [isPlaying]);

  const initAudioGraph = () => {
    if (audioRef.current) return;

    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "metadata";
    audio.crossOrigin = "anonymous";
    audio.addEventListener("error", () => setHasError(true));
    audioRef.current = audio;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 14500;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      ctxRef.current = ctx;
      gainRef.current = gain;
    } catch {
      // Fallback to standard HTMLAudioElement volume control
    }
  };

  const toggleSoundscape = async () => {
    initAudioGraph();
    const audio = audioRef.current;
    const ctx = ctxRef.current;
    const gain = gainRef.current;

    if (!audio) return;

    if (!isPlaying) {
      try {
        if (ctx && ctx.state === "suspended") {
          await ctx.resume();
        }
        await audio.play();

        if (ctx && gain) {
          const now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
          gain.gain.exponentialRampToValueAtTime(
            TARGET_GAIN,
            now + FADE_SECONDS,
          );
        } else {
          audio.volume = TARGET_GAIN;
        }

        setIsPlaying(true);
      } catch {
        setHasError(true);
      }
    } else {
      if (ctx && gain) {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
        window.setTimeout(() => {
          audio.pause();
        }, 920);
      } else {
        audio.pause();
      }
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden && isPlaying) {
        audio.pause();
      } else if (!document.hidden && isPlaying) {
        audio.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      audioRef.current?.pause();
      ctxRef.current?.close().catch(() => {});
    };
  }, [isPlaying]);

  return (
    <div className="fixed top-[58px] right-6 z-40 sm:top-[64px] sm:right-10 lg:right-16">
      <button
        type="button"
        onClick={toggleSoundscape}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? "Pause Human Nature ambient outro"
            : "Play Human Nature ambient outro"
        }
        data-cursor-label={isPlaying ? "Pause" : "Listen"}
        className={`group flex min-h-[44px] items-center gap-3 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-all duration-500 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a15b] ${
          isPlaying
            ? "border-[#c6a15b]/60 bg-[#0b0a08]/90 shadow-[0_0_28px_rgba(198,161,91,0.18)]"
            : "border-[#edeae2]/15 bg-[#050505]/80 shadow-[0_8px_24px_rgba(0,0,0,0.6)] hover:border-[#c6a15b]/45"
        }`}
      >
        {/* Spinning Vinyl Emblem with Play/Pause Core */}
        <span
          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
            isPlaying
              ? "border-[#c6a15b] bg-[#c6a15b]/15"
              : "border-[#edeae2]/20 bg-[#edeae2]/[0.04] group-hover:border-[#c6a15b]/60"
          }`}
        >
          {/* Subtle Vinyl Groove Ring */}
          <span
            aria-hidden="true"
            className={`absolute inset-1 rounded-full border border-dashed border-[#c6a15b]/45 ${
              isPlaying ? "animate-[spin_9s_linear_infinite]" : ""
            }`}
          />

          {isPlaying ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="relative z-10 h-2.5 w-2.5 fill-[#c6a15b]"
            >
              <rect x="2.2" y="2" width="2.4" height="8" rx="0.5" />
              <rect x="7.4" y="2" width="2.4" height="8" rx="0.5" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="relative z-10 ml-0.5 h-2.5 w-2.5 fill-[#edeae2] transition-colors group-hover:fill-[#c6a15b]"
            >
              <path d="M3 1.8L10.2 6L3 10.2V1.8Z" />
            </svg>
          )}
        </span>

        {/* Track Metadata */}
        <span className="flex flex-col text-left leading-none">
          <span className="font-mono text-[9px] tracking-[0.22em] text-[#c6a15b] uppercase">
            {hasError
              ? "Audio Missing"
              : isPlaying
                ? "Ambient Score"
                : "Listen · Score"}
          </span>
          <span className="mt-1 font-serif text-xs italic tracking-wide text-[#edeae2]/90">
            Human Nature
          </span>
        </span>

        {/* 4-Bar Organic Equalizer */}
        <span
          ref={barsRef}
          aria-hidden="true"
          className="ml-1 flex h-3.5 items-end gap-[2.5px] pr-1"
        >
          {[0, 1, 2, 3].map((bar) => (
            <span
              key={bar}
              data-eq-bar
              style={{ transform: "scaleY(0.22)" }}
              className={`h-full w-[1.5px] origin-bottom transition-colors duration-300 ${
                isPlaying ? "bg-[#c6a15b]" : "bg-[#8a857c]/50"
              }`}
            />
          ))}
        </span>
      </button>
    </div>
  );
}
