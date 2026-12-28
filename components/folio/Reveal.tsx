"use client";

import { useEffect } from "react";

/** Plays the arrival of pictures and groups the first time they are scrolled
    to. Only things still below the screen are ever held back, so nothing is
    hidden without JavaScript and nothing flashes on load. */
export function Reveal() {
  useEffect(() => {
    const waiting = [...document.querySelectorAll<HTMLElement>("main .fo-frame, main [data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          delete (e.target as HTMLElement).dataset.wait;
          seen.unobserve(e.target);
        }
      },
      // The tall top margin counts anything already scrolled past as seen.
      { rootMargin: "100000px 0px -10% 0px" },
    );
    for (const el of waiting) {
      el.dataset.wait = "";
      seen.observe(el);
    }
    return () => seen.disconnect();
  }, []);
  return null;
}
