"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

export function WidescreenActThree() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (imageWrapRef.current) {
          gsap.fromTo(
            imageWrapRef.current,
            { yPercent: -8, scale: 1.08 },
            {
              yPercent: 8,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        gsap.fromTo(
          "[data-act3-reveal]",
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="act-3"
      aria-labelledby="act-3-heading"
      className="relative flex min-h-[92svh] w-full flex-col justify-between overflow-hidden border-t border-[#edeae2]/15 px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      {/* Scrubbed Widescreen Stage Frame */}
      <div
        ref={imageWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <Image
          src="/images/history-tour-live.jpg"
          alt="Michael Jackson performing live in Lausanne during the HIStory World Tour in 1997"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40 grayscale contrast-125"
        />
      </div>

      {/* Directional Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/75 to-[#050505]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]"
      />

      {/* Giant 1997 Architectural Numeral */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-12 z-0 select-none font-serif text-[25vw] leading-none font-light tracking-tighter text-[#edeae2]/[0.05] lg:right-12 lg:text-[21vw]"
      >
        1997
      </div>

      {/* Top Architectural Header */}
      <div
        data-act3-reveal
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-[#edeae2]/15 pb-4 font-mono text-[10px] tracking-[0.24em] text-[#8a857c] uppercase sm:text-[11px]"
      >
        <span className="text-[#c6a15b]">Act III · 1995 - 2005</span>
        <span>Stade Olympique de la Pontaise</span>
      </div>

      {/* Asymmetric Editorial Broadsheet Content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-end gap-12 py-16 lg:grid-cols-12">
        <div data-act3-reveal className="lg:col-span-7">
          <h2
            id="act-3-heading"
            className="display-monument font-serif font-light text-[#edeae2]"
          >
            Misunderstood <br />
            <span className="italic text-[#edeae2]/90">&amp; Unbroken</span>
          </h2>
        </div>

        <div
          data-act3-reveal
          className="space-y-6 border-t border-[#edeae2]/20 pt-6 lg:col-span-5"
        >
          <p className="font-serif text-xl italic leading-relaxed text-[#edeae2]/90 sm:text-2xl">
            Across the <span className="not-italic text-[#c6a15b]">HIStory</span>{" "}
            and <span className="not-italic text-[#c6a15b]">Invincible</span>{" "}
            years, his songwriting grew stripped of armor: channeling solitude,
            scrutiny, and an unshakeable refusal to stop creating.
          </p>

          <p className="text-xs leading-relaxed text-[#8a857c] sm:text-sm">
            Even when headlines reduced a complex human being to caricature, he
            stepped back into the stadium spotlight night after night,
            answering noise with precision, grace, and raw vulnerability.
          </p>

          <div className="pt-2 font-mono text-[10px] tracking-[0.22em] text-[#c6a15b] uppercase">
            Fig. 04 : Lausanne, Switzerland · June 20, 1997
          </div>
        </div>
      </div>

      <div
        data-act3-reveal
        className="relative z-10 mx-auto w-full max-w-7xl border-t border-[#edeae2]/15 pt-4 font-mono text-[10px] tracking-[0.22em] text-[#8a857c] uppercase"
      >
        Stranger in Moscow · Earth Song · Childhood
      </div>
    </section>
  );
}