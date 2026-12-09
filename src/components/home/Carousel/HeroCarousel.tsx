"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "./heroSlides";
import { Button } from '@/components/ui/button';

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const SWIPE_THRESHOLD = 50;

function subscribeToReducedMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

type HeroCarouselProps = {
  /** Background photo shared by all slides, e.g. "/images/banners/hero-produce.jpg" */
  imageSrc?: string;
  imageAlt?: string;
  /** Milliseconds between slides; 0 turns automatic rotation off */
  autoPlayInterval?: number;
};

export default function HeroCarousel({
  imageSrc,
  imageAlt = "",
  autoPlayInterval = 2500,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const slideCount = heroSlides.length;
  const isAutoPlaying = autoPlayInterval > 0 && !isPaused && !prefersReducedMotion;

  const goTo = (index: number) => setActiveIndex((index + slideCount) % slideCount);
  const goToPrevious = () => goTo(activeIndex - 1);
  const goToNext = () => goTo(activeIndex + 1);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((index) => (index + 1) % slideCount);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isAutoPlaying, autoPlayInterval, slideCount]);

  const handleTouchEnd = (endX: number) => {
    if (touchStartX.current === null) return;
    const distance = endX - touchStartX.current;
    if (Math.abs(distance) > SWIPE_THRESHOLD) {
      if (distance > 0) goToPrevious();
      else goToNext();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className="relative w-full overflow-hidden bg-green-700"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") goToPrevious();
        if (event.key === "ArrowRight") goToNext();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
    >
      {/* Background photo and green overlay */}
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-green-500/90 via-green-600/80 to-green-900/75"
      />

      {/* Slides */}
      <div
        aria-live={isAutoPlaying ? "off" : "polite"}
        className="relative h-[320px] sm:h-[380px] lg:h-[440px]"
      >
        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slideCount}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`absolute inset-0 flex items-center transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div className="container mx-auto px-14 sm:px-20 lg:px-24">
                <div
                  className={`max-w-xl transition-transform duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                    isActive ? "translate-y-0" : "translate-y-3"
                  }`}
                >
                  <h2 className="text-2xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h2>
                  <p className="mt-3 text-sm text-white/90 sm:mt-4 sm:text-lg">
                    {slide.subtitle}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                    <Link
                      href={slide.primaryCta.href}
                      className={`rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-green-700 shadow-sm transition-colors hover:bg-green-50 sm:px-7 sm:py-3 sm:text-base ${focusRing}`}
                    >
                      {slide.primaryCta.label}
                    </Link>
                    <Link
                      href={slide.secondaryCta.href}
                      className={`rounded-full border border-white/80 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:px-7 sm:py-3 sm:text-base ${focusRing}`}
                    >
                      {slide.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Arrows */}
      <Button
        type="button"
        aria-label="Previous slide"
        onClick={goToPrevious}
        className={`absolute top-1/2 left-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-colors hover:bg-white/40 sm:left-4 sm:size-11 lg:left-6 ${focusRing}`}
      >
        <ChevronLeft aria-hidden="true" className="size-5 sm:size-6" />
      </Button>
      <Button
        type="button"
        aria-label="Next slide"
        onClick={goToNext}
        className={`absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-colors hover:bg-white/40 sm:right-4 sm:size-11 lg:right-6 ${focusRing}`}
      >
        <ChevronRight aria-hidden="true" className="size-5 sm:size-6" />
      </Button>

      {/* Pagination */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-6">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.title}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${focusRing} ${
                isActive ? "w-7 bg-white" : "w-2.5 bg-green-200/70 hover:bg-green-100"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
