"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { AnimatedSignature } from "@/components/ui/AnimatedSignature";
import { useLenis } from "lenis/react";

interface TributeEntry {
  id: string;
  name: string;
  location: string;
  message: string;
  date: string;
}

const STORAGE_KEY = "mj-exhibition-tributes-v1";
const MAX_CHARS = 240;

const INITIAL_TRIBUTES: TributeEntry[] = [
  {
    id: "seed-1",
    name: "Marcus V.",
    location: "Gary, Indiana",
    message:
      "Growing up blocks away from Jackson Street, your voice taught us that greatness can rise out of the quietest corners of the world.",
    date: "ARCHIVAL ENTRY · 01",
  },
  {
    id: "seed-2",
    name: "Aiko T.",
    location: "Tokyo, Japan",
    message:
      "Beyond the moonwalk and the stadium lights, it was your gentleness toward children and the planet that stayed with me forever.",
    date: "ARCHIVAL ENTRY · 02",
  },
  {
    id: "seed-3",
    name: "Daniel K.",
    location: "London, United Kingdom",
    message:
      "Every time Human Nature plays at night, the whole room goes still. Thank you for turning vulnerability into timeless art.",
    date: "ARCHIVAL ENTRY · 03",
  },
];

export function EpilogueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  const [entries, setEntries] = useState<TributeEntry[]>(INITIAL_TRIBUTES);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const lenis = useLenis();

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.8,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  // Load saved visitor tributes after mount to avoid SSR hydration mismatches
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TributeEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setEntries([...parsed, ...INITIAL_TRIBUTES]);
        }
      }
    } catch {
      // Ignore storage errors in restricted private browsing modes
    }
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-epilogue-reveal]",
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanMessage = message.trim();
    if (!cleanMessage) return;

    const cleanName = name.trim() || "Anonymous Visitor";
    const cleanLocation = location.trim() || "Earth";
    const formattedDate = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
      .format(new Date())
      .toUpperCase();

    const newEntry: TributeEntry = {
      id: `visitor-${Date.now()}`,
      name: cleanName,
      location: cleanLocation,
      message: cleanMessage,
      date: formattedDate,
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);

    // Persist only visitor-created entries
    try {
      const visitorOnly = updatedEntries.filter((item) =>
        item.id.startsWith("visitor-"),
      );
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(visitorOnly));
    } catch {
      // Fail silently if storage quota is unavailable
    }

    setName("");
    setLocation("");
    setMessage("");
    setAnnouncement(
      `Reflection added to the exhibition ledger by ${cleanName}.`,
    );

    // Animate newly inscribed top ledger row
    requestAnimationFrame(() => {
      const firstRow = ledgerRef.current?.querySelector("[data-ledger-row]");
      if (
        firstRow &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.fromTo(
          firstRow,
          { autoAlpha: 0, y: -14 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out" },
        );
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      id="epilogue"
      aria-labelledby="epilogue-heading"
      className="relative overflow-hidden border-t border-[#edeae2]/15 bg-[#050505] pt-28 pb-16 sm:pt-36"
    >
      {/* Giant Translucent 2009 Watermark Mirroring Prologue 1958 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-4 z-0 select-none font-serif text-[25vw] leading-none font-light tracking-tighter text-[#edeae2]/[0.045] lg:right-10 lg:text-[21vw]"
      >
        2009
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Chapter Header */}
        <header
          data-epilogue-reveal
          className="mb-16 flex flex-col justify-between gap-6 border-b border-[#edeae2]/15 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#c6a15b] uppercase">
              Epilogue · 2009 to Forever
            </p>
            <h2
              id="epilogue-heading"
              className="display-chapter font-serif font-light text-[#edeae2]"
            >
              The <span className="italic">Eternal</span> Echo
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] leading-relaxed tracking-wider text-[#8a857c] uppercase">
            When the stage lights dim, only the music and the love given away
            remain.
          </p>
        </header>

        {/* Widescreen Empty-Stage Plate & Closing Reflection */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <figure data-epilogue-reveal className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c0e]">
              <Image
                src="/images/san-siro-stage.jpg"
                alt="Empty concert stadium stage before performance at Stadio San Siro in 1997"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center grayscale contrast-125 brightness-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-[#050505]/20"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between border-b border-[#edeae2]/15 pb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase">
              <span>Fig. 05: Stadio San Siro Stage</span>
              <span>Milan · June 18, 1997</span>
            </figcaption>
          </figure>

          <div data-epilogue-reveal className="space-y-6 lg:col-span-5">
            <blockquote className="font-serif text-2xl italic leading-relaxed text-[#edeae2]/90 sm:text-3xl">
              “I would like to be remembered as a person who came and brought
              light to the world, and tried to help children and heal the world
              through music.”
            </blockquote>
            <p className="text-sm leading-relaxed text-[#8a857c] sm:text-base">
              Decades after a boy in Gary, Indiana first stepped up to a studio
              microphone, his voice still bridges languages, generations, and
              borders. Leave a quiet note below for the exhibition ledger.
            </p>
            <div className="pt-1">
              <AnimatedSignature delay={0.3} variant="epilogue" />
            </div>
          </div>
        </div>

        {/* Unboxed Museum Visitor Ledger */}
        <div
          data-epilogue-reveal
          className="mt-28 grid grid-cols-1 gap-14 border-t border-[#edeae2]/15 pt-16 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Minimalist Hairline Tribute Form */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#c6a15b] uppercase">
              Exhibition Guestbook
            </p>
            <h3 className="mt-3 font-serif text-3xl font-light text-[#edeae2]">
              Inscribe a Reflection
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#8a857c] sm:text-sm">
              Share a memory, a lyric that carried you through, or a quiet word
              of gratitude.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="tribute-name"
                    className="block font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase"
                  >
                    Name or Initials
                  </label>
                  <input
                    id="tribute-name"
                    type="text"
                    maxLength={48}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elena R."
                    className="mt-2 min-h-[44px] w-full border-b border-[#edeae2]/20 bg-transparent py-2 text-sm text-[#edeae2] placeholder-[#8a857c]/40 transition-colors focus:border-[#c6a15b] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tribute-location"
                    className="block font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase"
                  >
                    City / Country
                  </label>
                  <input
                    id="tribute-location"
                    type="text"
                    maxLength={48}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Lagos, Nigeria"
                    className="mt-2 min-h-[44px] w-full border-b border-[#edeae2]/20 bg-transparent py-2 text-sm text-[#edeae2] placeholder-[#8a857c]/40 transition-colors focus:border-[#c6a15b] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="tribute-message"
                    className="block font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase"
                  >
                    Your Reflection
                  </label>
                  <span className="font-mono text-[10px] tracking-widest text-[#8a857c]">
                    {message.length}/{MAX_CHARS}
                  </span>
                </div>
                <textarea
                  id="tribute-message"
                  required
                  rows={3}
                  maxLength={MAX_CHARS}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write what his music meant to you..."
                  className="mt-2 w-full resize-none border-b border-[#edeae2]/20 bg-transparent py-2 font-serif text-lg text-[#edeae2] placeholder-[#8a857c]/40 transition-colors focus:border-[#c6a15b] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex min-h-[44px] items-center gap-4 border border-[#c6a15b]/50 px-6 py-3 font-mono text-[11px] tracking-[0.22em] text-[#edeae2] uppercase transition-all duration-300 hover:border-[#c6a15b] hover:bg-[#c6a15b]/10 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a15b]"
              >
                <span>Add to Ledger</span>
                <span
                  aria-hidden="true"
                  className="text-[#c6a15b] transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>

              {/* Polite Screen-Reader Live Announcement */}
              <p className="sr-only" role="status" aria-live="polite">
                {announcement}
              </p>
            </form>
          </div>

          {/* Right Column: Hairline Archival Entries */}
          <div
            ref={ledgerRef}
            className="divide-y divide-[#edeae2]/15 border-t border-[#edeae2]/15 lg:col-span-7 lg:border-t-0"
          >
            {entries.map((entry, idx) => (
              <article
                key={entry.id}
                data-ledger-row
                className="py-7 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-[#c6a15b]">
                    {String(entries.length - idx).padStart(2, "0")} ·{" "}
                    {entry.name}
                  </span>
                  <span className="text-[#8a857c]">
                    {entry.location} · {entry.date}
                  </span>
                </div>
                <p className="mt-3 font-serif text-xl italic leading-relaxed text-[#edeae2]/90 sm:text-2xl">
                  “{entry.message}”
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Closing Architectural Colophon */}
        {/* Closing Architectural Colophon */}
        <footer className="mt-28 flex flex-col items-start justify-between gap-4 border-t border-[#edeae2]/15 pt-6 font-mono text-[10px] tracking-[0.22em] text-[#8a857c] uppercase sm:flex-row sm:items-center">
          <span>Michael Joseph Jackson · August 29, 1958 - June 25, 2009</span>
          <button
            type="button"
            onClick={handleScrollToTop}
            data-cursor-label="Top"
            className="group inline-flex min-h-[44px] items-center gap-2 text-[#edeae2]/80 transition-colors hover:text-[#c6a15b] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a15b]"
          >
            <span>Return to Spotlight</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-1"
            >
              ↑
            </span>
          </button>
        </footer>
      </div>
    </section>
  );
}
