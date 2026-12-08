"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export function ExhibitionCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion || !ringRef.current) return;

    const xTo = gsap.quickTo(ringRef.current, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(ringRef.current, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const handleMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest("[data-cursor-label]") as HTMLElement | null;
      setLabel(tagged?.dataset.cursorLabel ?? "");
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [visible]);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[55] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 lg:flex ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        label
          ? "h-20 w-20 border-[#c6a15b]/70 bg-[#050505]/80 backdrop-blur-xs"
          : "h-7 w-7 border-[#edeae2]/35 bg-transparent"
      }`}
    >
      {label && (
        <span className="px-2 text-center font-mono text-[8px] leading-tight tracking-[0.18em] text-[#c6a15b] uppercase">
          {label}
        </span>
      )}
    </div>
  );
}