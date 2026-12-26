"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type PromotionalBadge =
  | "Bestseller"
  | "Most Popular"
  | "Trending"
  | "Special Offer"
  | "Limited Availability"
  | "Best Value"
  | "New Experience"
  | "Editor's Pick"
  | "Guest Favourite"
  | "Flash Sale"
  | "Early Bird Deal"
  | "Must-Do Experience";

type BadgeTone = "green" | "gold" | "blue" | "orange";

type Offer = {
  title: string;
  duration: string;
  price: string;
  badge: PromotionalBadge;
  badgeTone: BadgeTone;
  image: string;
  imageAlt: string;
};

const badgeToneClasses: Record<BadgeTone, string> = {
  green: "bg-brand-green text-white",
  gold: "bg-amber-300 text-[#10251f]",
  blue: "bg-brand-blue text-white",
  orange: "bg-orange-700 text-white",
};

const offers: Offer[] = [
  {
    title: "Victoria Falls Adventure Escape",
    duration: "4 days / 3 nights",
    price: "$499 per person",
    badge: "Must-Do Experience",
    badgeTone: "green",
    image: "/images/experiences/victoria-falls-adventure-escape.webp",
    imageAlt: "Adventure experiences around Victoria Falls",
  },
  {
    title: "Victoria Falls & Chobe",
    duration: "4 days / 3 nights",
    price: "$699 per person",
    badge: "Bestseller",
    badgeTone: "gold",
    image: "/images/experiences/victoria-falls-chobe-escape.webp",
    imageAlt: "Victoria Falls and Chobe safari scenery",
  },
  {
    title: "Hwange Wildlife Journey",
    duration: "4 days / 3 nights",
    price: "$549 per person",
    badge: "Trending",
    badgeTone: "blue",
    image: "/images/experiences/victoria-falls-hwange.webp",
    imageAlt: "Wildlife safari in the Hwange region",
  },
  {
    title: "Zambezi River Moments",
    duration: "4 days / 3 nights",
    price: "$299 per person",
    badge: "Special Offer",
    badgeTone: "orange",
    image: "/images/experiences/experience-sunset-dinner-cruise-1.webp",
    imageAlt: "Dinner cruise on the Zambezi River at sunset",
  },
];

function OfferCards({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="home-offers-group"
      aria-hidden={duplicate ? "true" : undefined}
      inert={duplicate}
    >
      {offers.map((offer) => (
        <article className="home-offer-card group" key={offer.title}>
          <Image
            src={offer.image}
            alt={offer.imageAlt}
            fill
            draggable={false}
            sizes="(max-width: 24rem) calc(100vw - 2rem), 22rem"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span
            className={`absolute left-4 top-4 z-10 rounded-sm px-4 py-2 text-[11px] font-bold uppercase tracking-wider shadow-sm ${badgeToneClasses[offer.badgeTone]}`}
          >
            {offer.badge}
          </span>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/5"
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white sm:p-7">
            <p className="mt-1 text-xs font-regular uppercase tracking-[0.12em] text-white/75">
              {offer.duration}
            </p>
            <h3 className="mt-1 text-lg font-bold leading-tight sm:text-lg">
              {offer.title}
            </h3>
            <p className="mt-1 text-base font-medium text-white/85">
              {offer.price}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function OffersCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);
  const activePointerRef = useRef<number | null>(null);
  const isInteractingRef = useRef(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startScrollLeft: number;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const syncMotionPreference = () => {
      setIsPlaying(!motionPreference.matches);
    };

    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let frameId = 0;
    let previousTime: number | null = null;

    const normalizeScrollPosition = () => {
      const loopWidth = loopWidthRef.current;
      if (loopWidth <= 0) return;

      let scrollLeft = viewport.scrollLeft;
      if (scrollLeft <= 0) {
        scrollLeft = loopWidth * 2 - 1;
      } else {
        while (scrollLeft >= loopWidth * 2) {
          scrollLeft -= loopWidth;
        }
      }

      if (scrollLeft !== viewport.scrollLeft) {
        viewport.scrollLeft = scrollLeft;
      }
    };

    const measureLoopWidth = () => {
      const nextWidth = track.scrollWidth / 3;
      if (nextWidth <= 0) return;

      const previousWidth = loopWidthRef.current;
      if (previousWidth === 0) {
        viewport.scrollLeft = nextWidth;
      } else if (Math.abs(previousWidth - nextWidth) > 1) {
        const progress =
          (((viewport.scrollLeft - previousWidth) % previousWidth) +
            previousWidth) %
          previousWidth /
          previousWidth;
        viewport.scrollLeft = nextWidth * (1 + progress);
      }

      loopWidthRef.current = nextWidth;
      normalizeScrollPosition();
    };

    const handleScroll = () => normalizeScrollPosition();
    const resizeObserver = new ResizeObserver(measureLoopWidth);
    resizeObserver.observe(track);
    viewport.addEventListener("scroll", handleScroll, { passive: true });
    measureLoopWidth();

    const animate = (time: number) => {
      if (previousTime !== null && !isInteractingRef.current) {
        viewport.scrollLeft += (time - previousTime) * 0.035;
        normalizeScrollPosition();
      }
      previousTime = time;
      frameId = window.requestAnimationFrame(animate);
    };

    if (isPlaying) {
      frameId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      viewport.removeEventListener("scroll", handleScroll);
    };
  }, [isPlaying]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    activePointerRef.current = event.pointerId;
    isInteractingRef.current = true;
    setIsPlaying(false);
    setIsDragging(true);

    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft =
      drag.startScrollLeft + drag.startX - event.clientX;
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerRef.current !== event.pointerId) return;
    activePointerRef.current = null;
    dragRef.current = null;
    isInteractingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      aria-labelledby="home-offers-heading"
      className="w-full overflow-hidden bg-white py-14 text-white sm:py-16"
    >
      <header className="mx-auto mb-8 w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          id="home-offers-heading"
          className="mt-3 text-lg font-bold text-foreground sm:text-2xl"
        >
          Offers &amp; tailor-made packages
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-secondary">
          Find inspiration for your Victoria Falls journey. Get in touch to
          shape an itinerary around your dates and interests.
        </p>
        <button
          type="button"
          aria-label={`${isPlaying ? "Pause" : "Play"} offers carousel`}
          onClick={() => setIsPlaying((playing) => !playing)}
          className="mt-5 inline-flex items-center gap-2 rounded-sm border border-brand-blue px-3 py-2 text-sm font-medium text-brand-blue transition-colors hover:bg-brand-blue/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          {isPlaying ? (
            <Pause aria-hidden="true" size={16} />
          ) : (
            <Play aria-hidden="true" size={16} />
          )}
          {isPlaying ? "Pause" : "Play"}
        </button>
      </header>
      <div
        role="region"
        aria-label="Offers and tailor-made travel packages"
        aria-roledescription="carousel"
        tabIndex={0}
        className={`home-offers-viewport${isPlaying ? " is-playing" : ""}${isDragging ? " is-interacting" : ""}`}
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <div ref={trackRef} className="home-offers-track">
          <OfferCards />
          <OfferCards duplicate />
          <OfferCards duplicate />
        </div>
      </div>
    </section>
  );
}
