// src/components/ui/ExhibitionPreloader.tsx
"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { AnimatedSignature } from "@/components/ui/AnimatedSignature";

export function ExhibitionPreloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [isDone, setIsDone] = useState(false);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) {
        setIsDone(true);
        return;
      }

      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => setIsDone(true),
      });

      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.9,
          ease: "power2.inOut",
        },
        0,
      )
        .to(
          progress,
          {
            value: 100,
            duration: 1.9,
            ease: "power2.inOut",
            onUpdate: () => {
              if (percentRef.current) {
                percentRef.current.textContent = `${String(
                  Math.round(progress.value),
                ).padStart(3, "0")}%`;
              }
            },
          },
          0,
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
            onStart: () => {
              if (overlayRef.current) {
                overlayRef.current.style.pointerEvents = "none";
              }
            },
          },
          "+=0.22",
        );
    },
    { scope: overlayRef },
  );

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#050505] px-6 select-none"
    >
      <p className="mb-6 font-mono text-[10px] tracking-[0.28em] text-[#8a857c] uppercase">
        Retrospective Monograph · 1958 - 2009
      </p>

      <AnimatedSignature variant="preloader" delay={0.08} />

      <div className="mt-8 w-56 sm:w-64">
        <div className="h-[2px] w-full overflow-hidden bg-[#edeae2]/15">
          <div
            ref={lineRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-[#c6a15b]"
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.22em] text-[#8a857c] uppercase">
          <span>Preparing Archive</span>
          <span ref={percentRef} className="text-[#c6a15b] tabular-nums">
            000%
          </span>
        </div>
      </div>
    </div>
  );
}
