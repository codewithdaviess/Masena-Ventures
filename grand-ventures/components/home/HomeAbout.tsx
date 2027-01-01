
"use client";

import { useEffect, useRef } from "react";

export default function HomeWhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    if (!section || !background) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frameId: number | null = null;

    const updateParallax = () => {
      if (motionPreference.matches || frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        const { top, height } = section.getBoundingClientRect();
        const progress =
          (window.innerHeight - top) / (window.innerHeight + height);
        const offset = (progress - 0.5) * 64;
        background.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    const syncMotionPreference = () => {
      if (motionPreference.matches) {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
        background.style.transform = "translate3d(0, 0, 0)";
      } else {
        updateParallax();
      }
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    motionPreference.addEventListener("change", syncMotionPreference);
    updateParallax();

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="what-we-do-heading"
      className="relative isolate w-full overflow-hidden py-16 lg:py-20"
    >
      <div
        ref={backgroundRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -inset-y-16 -z-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 22px, color-mix(in srgb, var(--brand-blue) 8%, transparent) 22px 24px)",
          willChange: "transform",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          boxShadow:
            "inset 0 0 30px color-mix(in srgb, var(--brand-blue) 12%, transparent)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-[0.15em] text-brand-blue">
            What We Do
          </p>

          <h2
            id="what-we-do-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Your Journey, Our Expertise.
          </h2>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-muted-foreground">
          The experiences and travel options listed hear spans not only in Victoria Falls 
          but all around Zimbabwe and across borders Zambia, Botswana and Namibia within the Okavango region.
          From guided tours of Victoria Falls and multi-day safaris to adventure
          activities, transfers, and travel planning, we connect you with trusted
          local providers and personalised support to make your journey memorable.
        </p>
      </div>
    </section>
  );
}
