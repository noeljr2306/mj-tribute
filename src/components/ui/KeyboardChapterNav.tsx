"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

const CHAPTER_IDS = [
  "prologue",
  "origins",
  "act-1",
  "act-2",
  "act-3",
  "epilogue",
];

export function KeyboardChapterNav() {
  const lenis = useLenis();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const active = document.activeElement;
      const isTyping =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        active instanceof HTMLSelectElement ||
        (active instanceof HTMLElement && active.isContentEditable);

      if (isTyping) return;

      const index = Number(event.key);
      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= CHAPTER_IDS.length
      ) {
        return;
      }

      const target = document.getElementById(CHAPTER_IDS[index]);
      if (!target) return;

      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.35 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lenis]);

  return null;
}
