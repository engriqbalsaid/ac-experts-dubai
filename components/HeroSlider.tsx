"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

// Fade slider for the home hero (replaces slick there). All slides are
// server-rendered and stacked in place, so the first slide's image is painted
// once and never moved — slick re-parented the slides on start-up, which made
// the browser re-report the hero image as the LCP seconds after load.
// Matches the old behaviour: fade, arrows, 8 s autoplay, text slide-in.

const AUTOPLAY_MS = 8000;

export default function HeroSlider({ slides }: { slides: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const [changed, setChanged] = useState(false);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const timer = useRef<number | undefined>(undefined);

  const go = useCallback(
    (delta: number) => {
      setChanged(true);
      setActive((i) => (i + delta + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || count < 2) return;
    timer.current = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer.current);
  }, [active, paused, go, count]);

  return (
    <>
      <div
        className="hero-slider-2 hero-fade"
        aria-roledescription="carousel"
        aria-label="Highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {slides.map((slide, i) => {
          const isActive = i === active;
          return (
            <div
              key={i}
              className={`themeholy-hero-slide${isActive ? " is-active" : ""}${isActive && changed ? " animate" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!isActive}
              inert={!isActive}
            >
              {slide}
            </div>
          );
        })}
      </div>
      <div className="icon-box-wrap">
        <div className="container position-relative">
          <div className="icon-box has-right-line">
            <button type="button" className="slick-arrow default" aria-label="Previous slide" onClick={() => go(-1)}>
              <i className="far fa-arrow-left"></i>
            </button>
            <button type="button" className="slick-arrow default" aria-label="Next slide" onClick={() => go(1)}>
              <i className="far fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
