"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

const CHAPTERS = [
  { id: "prologue", index: "00", label: "Prologue" },
  { id: "origins", index: "01", label: "Origins" },
  { id: "act-1", index: "02", label: "Ascent" },
  { id: "act-2", index: "03", label: "Healer" },
  { id: "act-3", index: "04", label: "Unbroken" },
  { id: "epilogue", index: "05", label: "Epilogue" },
];

export function ExhibitionRail() {
  const [activeId, setActiveId] = useState("prologue");
  const lenis = useLenis();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-40% 0px -45% 0px" },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleJump = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Exhibition chapters"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 xl:flex"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => handleJump(ch.id)}
            className="group flex items-center gap-3 text-right focus:outline-none"
          >
            <span
              className={`font-mono text-[10px] tracking-[0.22em] uppercase transition-all duration-300 ${
                isActive
                  ? "translate-x-0 text-[#edeae2] opacity-100"
                  : "translate-x-2 text-[#8a857c] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {ch.label}
            </span>
            <span
              className={`font-mono text-[10px] tracking-widest transition-colors duration-300 ${
                isActive ? "text-[#c6a15b]" : "text-[#8a857c]/60"
              }`}
            >
              {ch.index}
            </span>
            <span
              className={`h-px transition-all duration-500 ${
                isActive
                  ? "w-7 bg-[#c6a15b]"
                  : "w-3 bg-[#edeae2]/20 group-hover:w-5 group-hover:bg-[#edeae2]/50"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
