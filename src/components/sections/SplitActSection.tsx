// src/components/sections/SplitActSection.tsx
"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { SplitActData } from "@/data/chapters";

const ROMAN = ["I", "II", "III", "IV"];

export function SplitActSection({ act }: { act: SplitActData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const contentColRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
        () => {
          if (!pinTargetRef.current || !contentColRef.current) return;

          ScrollTrigger.create({
            trigger: contentColRef.current,
            start: "top top",
            end: "bottom bottom",
            pin: pinTargetRef.current,
            pinSpacing: false,
            anticipatePin: 1,
          });

          gsap.utils
            .toArray<HTMLElement>("[data-milestone]", sectionRef.current)
            .forEach((card) => {
              gsap.fromTo(
                card,
                { autoAlpha: 0.25 },
                {
                  autoAlpha: 1,
                  duration: 0.75,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 65%",
                    end: "bottom 35%",
                    toggleActions: "play reverse play reverse",
                  },
                },
              );
            });
        },
      );
    },
    { scope: sectionRef },
  );

  const isMediaRight = act.mediaSide === "right";

  return (
    <section
      ref={sectionRef}
      id={act.id}
      aria-labelledby={`${act.id}-heading`}
      className="relative border-t border-[#edeae2]/15 px-6 py-28 sm:px-10 lg:px-16 lg:py-0"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
        {/* Pinned Borderless Portrait Column */}
        <div
          className={`lg:col-span-5 ${
            isMediaRight ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div
            ref={pinTargetRef}
            className="flex flex-col justify-center lg:h-[100svh]"
          >
            <figure className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0c0c0e]">
                <Image
                  src={act.image}
                  alt={act.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover object-[50%_18%] grayscale contrast-125"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-t border-[#edeae2]/15 pt-2.5 font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase">
                <span>{act.plateLabel}</span>
                <span>{act.plateLocation}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Scrolling Exhibition Chapters */}
        <div
          ref={contentColRef}
          className={`flex flex-col justify-center space-y-24 lg:col-span-7 lg:space-y-40 lg:py-36 ${
            isMediaRight ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <header className="space-y-5 border-b border-[#edeae2]/15 pb-10">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#c6a15b] uppercase">
              {act.eyebrow}
            </p>
            <h2
              id={`${act.id}-heading`}
              className="display-chapter font-serif font-light text-[#edeae2]"
            >
              {act.title}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#8a857c] sm:text-base">
              {act.subtitle}
            </p>
          </header>

          <div className="divide-y divide-[#edeae2]/15">
            {act.milestones.map((item, idx) => (
              <article
                key={item.year}
                data-milestone
                className="grid grid-cols-1 gap-4 py-14 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
              >
                {/* Classical Roman Numeral & Year Index */}
                <div className="sm:col-span-3">
                  <span className="block font-serif text-3xl italic text-[#c6a15b]">
                    {ROMAN[idx] ?? idx + 1}.
                  </span>
                  <span className="mt-1 block font-mono text-[11px] tracking-[0.2em] text-[#8a857c] uppercase">
                    {item.year}
                  </span>
                </div>

                {/* Narrative & Emotional Subtext */}
                <div className="space-y-4 sm:col-span-9">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#c6a15b] uppercase">
                    {item.era}
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-[#edeae2] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#edeae2]/85 sm:text-base">
                    {item.narrative}
                  </p>
                  <p className="pt-1 font-serif text-lg italic leading-relaxed text-[#8a857c]">
                    “{item.reflection}”
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
