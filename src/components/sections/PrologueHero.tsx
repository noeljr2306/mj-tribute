"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { AnimatedSignature } from "@/components/ui/AnimatedSignature";

export function PrologueHero() {
  const containerRef = useRef<HTMLElement>(null);
  const yearBaseRef = useRef<HTMLDivElement>(null);
  const yearLitRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          delay: 1.95,
          defaults: { ease: "power3.out" },
        });

        tl.fromTo(
          "[data-curtain]",
          { clipPath: "inset(0% 50% 0% 50%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.45,
            ease: "power4.inOut",
          }
        )
          .fromTo(
            "[data-curtain-img]",
            {
              scale: 1.16,
              filter: "grayscale(100%) contrast(145%) brightness(0.7)",
            },
            {
              scale: 1,
              filter: "grayscale(100%) contrast(125%) brightness(0.95)",
              duration: 1.8,
              ease: "power3.out",
            },
            "<"
          )
          .fromTo(
            "[data-title-line]",
            { yPercent: 115, rotateX: -18 },
            {
              yPercent: 0,
              rotateX: 0,
              duration: 1.1,
              stagger: 0.11,
              ease: "expo.out",
            },
            "-=1.05"
          )
          .fromTo(
            "[data-fade-up]",
            { y: 14, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.07 },
            "-=0.75"
          );

        const spotProxy = {
          x: container.clientWidth * 0.68,
          y: container.clientHeight * 0.46,
        };

        const updateSpotVars = () => {
          container.style.setProperty("--spot-x", `${spotProxy.x}px`);
          container.style.setProperty("--spot-y", `${spotProxy.y}px`);
        };
        updateSpotVars();

        const xTo = gsap.quickTo(spotProxy, "x", {
          duration: 0.65,
          ease: "power3.out",
          onUpdate: updateSpotVars,
        });
        const yTo = gsap.quickTo(spotProxy, "y", {
          duration: 0.65,
          ease: "power3.out",
          onUpdate: updateSpotVars,
        });

        const handlePointerMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const rect = container.getBoundingClientRect();
          xTo(e.clientX - rect.left);
          yTo(e.clientY - rect.top);
        };

        container.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });

        gsap.to("[data-curtain-img]", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to([yearBaseRef.current, yearLitRef.current], {
          yPercent: -14,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        return () => {
          container.removeEventListener("pointermove", handlePointerMove);
        };
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="prologue"
      aria-labelledby="prologue-heading"
      className="stage-spotlight-surface relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-6 py-5 sm:px-10 lg:h-[100svh] lg:px-16 lg:py-6"
    >
      <div
        aria-hidden="true"
        className="stage-beam pointer-events-none absolute inset-0 z-0 transition-opacity duration-700"
      />

      {/* Top Exhibition Masthead */}
      <header
        data-fade-up
        className="relative z-30 flex shrink-0 items-center justify-between border-b border-[#edeae2]/15 pb-3 font-mono text-[10px] tracking-[0.24em] text-[#8a857c] uppercase sm:text-[11px]"
      >
        <span>Retrospective Monograph · Vol. I</span>
        <span className="hidden text-[#edeae2]/60 md:inline">
          41.5868° N, 87.3364° W · Gary, IN
        </span>
        <span className="text-[#c6a15b]">1958 - 2009</span>
      </header>

      {/* Dual-Layer 1958 Backdrop Watermark */}
      <div
        ref={yearBaseRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 z-0 -translate-y-1/2 select-none font-serif text-[27vw] leading-none font-light tracking-tighter text-[#edeae2]/[0.06] lg:left-8 lg:text-[23vw]"
      >
        1958
      </div>
      <div
        ref={yearLitRef}
        aria-hidden="true"
        className="watermark-spotlight-mask pointer-events-none absolute top-1/2 left-3 z-0 -translate-y-1/2 select-none font-serif text-[27vw] leading-none font-light tracking-tighter text-[#c6a15b]/30 lg:left-8 lg:text-[23vw]"
      >
        1958
      </div>

      {/* Main Viewport-Fitted Exhibition Stage */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 py-4 lg:min-h-0 lg:grid-cols-12 lg:gap-8 lg:py-2">
        {/* Left Editorial Column: Strictly Left-Aligned */}
        <div className="relative z-20 order-2 flex flex-col justify-center lg:order-1 lg:col-span-7 lg:-mr-12">
          <div
            data-fade-up
            className="mb-3 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.25em] text-[#c6a15b] uppercase sm:text-[11px]"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c6a15b] shadow-[0_0_10px_#c6a15b]" />
            <span>Prologue · Inside the Light</span>
          </div>

          <h1
            id="prologue-heading"
            className="display-monument font-serif font-light text-[#edeae2] [perspective:900px]"
          >
            <span className="block overflow-hidden pb-0.5">
              <span data-title-line className="block origin-bottom">
                The Boy
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-title-line
                className="block origin-bottom italic text-[#edeae2] lg:mix-blend-difference"
              >
                Behind the
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-title-line
                className="block origin-bottom lg:mix-blend-difference"
              >
                Spotlight
              </span>
            </span>
          </h1>

          {/* Quote & Signature Side-by-Side Row, Flush Left with Main Headline */}
          <div
            data-fade-up
            className="mt-5 flex flex-col gap-5 border-t border-[#edeae2]/15 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:mt-6 lg:max-w-2xl"
          >
            <blockquote className="max-w-sm font-serif text-base italic leading-snug text-[#edeae2]/90 sm:text-lg">
              “People think they know me, because they see me on stage. Nobody
              really knows how lonely it can be inside the light.”
            </blockquote>

            <div
              aria-hidden="true"
              className="hidden h-14 w-px shrink-0 bg-[#edeae2]/15 sm:block"
            />

            <AnimatedSignature variant="hero" delay={2.35} />
          </div>
        </div>

        {/* Right Borderless Portrait */}
        <div className="relative z-10 order-1 flex flex-col items-center lg:order-2 lg:col-span-5 lg:items-end">
          <figure
            data-cursor-label="Archival Plate"
            className="w-full max-w-xs sm:max-w-sm lg:w-auto lg:max-w-none"
          >
            <div
              data-curtain
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#0c0c0e] lg:h-[58svh] lg:w-auto"
            >
              <div data-curtain-img className="relative h-full w-full">
                <Image
                  src="/images/hero-spotlight.jpg"
                  alt="Monochrome portrait of Michael Jackson"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 36vw"
                  className="object-cover object-[50%_18%]"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-[#050505]/20"
              />
            </div>

            <figcaption
              data-fade-up
              className="mt-2.5 flex items-center justify-between border-t border-[#edeae2]/15 pt-2 font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase"
            >
              <span>Fig. 01: Archival Portrait</span>
              <span>Gary · Los Angeles</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Bottom Architectural Scroll Cue */}
      <footer
        data-fade-up
        className="relative z-30 flex shrink-0 items-center justify-between border-t border-[#edeae2]/15 pt-3 font-mono text-[10px] tracking-[0.22em] text-[#8a857c] uppercase"
      >
        <span>2300 Jackson St.</span>
        <span className="hidden text-[#8a857c]/75 lg:inline">
          Move Cursor to Sweep Spotlight
        </span>
        <span className="text-[#edeae2]/80">Scroll to Enter ↓</span>
      </footer>
    </section>
  );
}