"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { ORIGIN_PLATES } from "@/data/chapters";

export function OriginBridge() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-plate-curtain]", sectionRef.current)
          .forEach((el) => {
            gsap.fromTo(
              el,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.35,
                ease: "power4.inOut",
                scrollTrigger: {
                  trigger: el,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="origins"
      aria-labelledby="origins-heading"
      className="relative border-t border-[#edeae2]/15 px-6 py-28 sm:px-10 lg:px-16 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col justify-between gap-6 border-b border-[#edeae2]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#c6a15b] uppercase">
              Chapter 01 · Roots of Empathy
            </p>
            <h2
              id="origins-heading"
              className="display-chapter font-serif font-light text-[#edeae2]"
            >
              Where the <span className="italic">Music</span> Began
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] leading-relaxed tracking-wider text-[#8a857c] uppercase">
            Gary, Indiana to Detroit — Discipline forged before childhood had
            a chance to begin.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-16">
          {ORIGIN_PLATES.map((plate, index) => (
            <article
              key={plate.id}
              className={`space-y-5 ${
                index === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-32"
              }`}
            >
              <figure>
                <div
                  data-plate-curtain
                  className={`relative w-full overflow-hidden bg-[#0c0c0e] ${plate.aspectClass}`}
                >
                  <Image
                    src={plate.image}
                    alt={plate.title}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 1024px) 100vw, 40vw"
                    }
                    className={`object-cover grayscale contrast-125 transition-transform duration-1000 hover:scale-[1.03] ${
                      plate.objectPosition ?? "object-center"
                    }`}
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border-b border-[#edeae2]/15 pb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#8a857c] uppercase">
                  <span>Fig. 0{index + 2} — {plate.year}</span>
                  <span>{plate.location}</span>
                </figcaption>
              </figure>

              <div className="space-y-2.5 pt-2">
                <h3 className="font-serif text-2xl font-normal text-[#edeae2] sm:text-3xl">
                  {plate.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[#8a857c] sm:text-base">
                  {plate.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}