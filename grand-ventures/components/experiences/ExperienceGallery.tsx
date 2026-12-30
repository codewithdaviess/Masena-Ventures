"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ExperienceGalleryProps = {
  title: string;
  images?: string[];
  imageAlt?: string;
  imageAlts?: string[];
};

export default function ExperienceGallery({
  title,
  imageAlt,
  imageAlts,
  images = ["/images/experiences/experience-image-placeholder.svg"],
}: ExperienceGalleryProps) {
  const galleryImages =
    images.length > 0
      ? images
      : ["/images/experiences/experience-image-placeholder.svg"];
  const featureImages = galleryImages.slice(0, 5);
  const getImageAlt = (index: number) =>
    imageAlts?.[index] || imageAlt || `${title} photo`;
  const [activeImage, setActiveImage] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isGalleryOpen && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!isGalleryOpen && dialog?.open) {
      dialog.close();
    }
  }, [isGalleryOpen]);

  return (
    <section aria-label={`${title} gallery`}>
      <div className="relative md:hidden">
        <div
          className="relative h-[360px] touch-pan-y overflow-hidden rounded-xs sm:h-[420px]"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const startX = touchStartX.current;
            const endX = event.changedTouches[0]?.clientX;
            touchStartX.current = null;

            if (startX === null || endX === undefined) {
              return;
            }

            const swipeDistance = endX - startX;

            if (Math.abs(swipeDistance) > 40) {
              setActiveImage((currentImage) =>
                (currentImage + (swipeDistance < 0 ? 1 : -1) + featureImages.length) %
                featureImages.length,
              );
            }
          }}
        >
          <Image
            src={featureImages[activeImage]}
            alt={getImageAlt(activeImage)}
            fill
            sizes="100vw"
            className="pointer-events-none object-cover"
          />
        </div>
        <div
          role="group"
          aria-label="Choose gallery image"
          className="absolute inset-x-0 bottom-2 flex justify-center"
        >
          <div className="relative h-4 w-28">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-[7px] h-0.5 rounded-full bg-white/50"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-[7px] h-0.5 w-1/5 rounded-full bg-white transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${activeImage * 100}%)` }}
            />
            <div className="absolute inset-0 flex">
              {featureImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-current={activeImage === index ? "true" : undefined}
                  className="z-10 flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="hidden h-[420px] grid-cols-3 grid-rows-2 gap-3 md:grid">
        {featureImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className={`relative min-h-0 overflow-hidden rounded-xs ${
              index === 0
                ? featureImages.length === 1
                  ? "col-span-3"
                  : "row-span-2"
                : ""
            }`}
          >
            <Image
              src={image}
              alt={getImageAlt(index)}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setIsGalleryOpen(true)}
        className="mx-auto mt-6 hidden items-center gap-1 text-sm font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-blue/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue md:flex"
      >
        View all photos
        <ChevronDown aria-hidden="true" size={16} />
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setIsGalleryOpen(false)}
        aria-label={`${title} photos`}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-white/90 p-5 text-foreground backdrop:bg-black/35"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">{title} photos</h2>
            <button
              type="button"
              onClick={() => setIsGalleryOpen(false)}
              className="rounded border border-border px-4 py-2 text-sm font-semibold hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Close
            </button>
          </div>
          <div className="grid max-h-[calc(100dvh-7rem)] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="relative aspect-[16/10] overflow-hidden rounded-xs"
              >
                <Image
                  src={image}
                  alt={getImageAlt(index)}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
