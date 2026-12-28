"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PICTURES } from "@/lib/pictures";
import { IconChevron } from "./Icons";
import { PhonePanel, type Screen } from "./Picture";
import { useSwipe } from "./useSwipe";

export type Slide = { title: string; screens: readonly Screen[] };

/** How far a slide is from the middle, the short way round the loop. */
const offset = (d: number, n: number) => d - n * Math.round(d / n);

const slideAt = (d: number) => `translate3d(calc(-50% + ${d.toFixed(4)} * (100% + var(--gap))), 0, 0)`;
const pillAt = (dot: number) => `translateX(calc(${dot.toFixed(4)} * var(--pitch)))`;
/** Dots past the pill stand 12px further along to make room for it. */
const dotAt = (ahead: number) => `translateX(${(12 * Math.max(0, Math.min(1, ahead))).toFixed(2)}px)`;

/** The dot under the pill is hidden, so the current one is only the pill. */
const dotShows = (ahead: number) => Math.min(1, Math.abs(ahead)).toFixed(2);

/** One screen in the middle with its neighbours showing at the edges. The set
    loops, so there is always a neighbour on both sides. */
export function Slideshow({ slides }: { slides: readonly Slide[] }) {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pill = useRef<HTMLSpanElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [close, setClose] = useState(false);

  // Slides waiting off to the side are clipped, so the browser would only load
  // them once they were sliding in. Fetch them when the row is nearly on screen.
  useEffect(() => {
    if (!row.current) return;
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setClose(true), {
      rootMargin: "600px 0px",
    });
    seen.observe(row.current);
    return () => seen.disconnect();
  }, []);

  // Slides, dots and pill all come from the one position, so they can't drift
  // apart. React never sees the position, which keeps a drag off its back.
  const paint = (position: number) => {
    slideRefs.current.forEach((el, i) => {
      if (el) el.style.transform = slideAt(offset(i - position, n));
    });
    // Going past the last slide takes the pill back to the first dot.
    const p = ((position % n) + n) % n;
    const dot = p > n - 1 ? (n - p) * (n - 1) : p;
    if (pill.current) pill.current.style.transform = pillAt(dot);
    dotRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.transform = dotAt(i - dot);
      (el.firstElementChild as HTMLElement).style.opacity = dotShows(i - dot);
    });
  };

  const {
    go,
    index: current,
    handlers,
  } = useSwipe({
    count: n,
    paint,
    step: () => {
      const el = slideRefs.current[0];
      return el ? el.offsetWidth + parseFloat(getComputedStyle(el).getPropertyValue("--gap")) : 1;
    },
    onChange: setIndex,
  });

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="More screens from Worksheets"
      className="flex flex-col items-center gap-6"
      onKeyDown={(e) => {
        // Keys cut straight there. Sliding would only slow down someone paging through.
        if (e.key === "ArrowRight") go(current() + 1, true);
        if (e.key === "ArrowLeft") go(current() - 1, true);
      }}
    >
      <div
        ref={row}
        className="relative w-full cursor-grab touch-pan-y select-none overflow-hidden [--gap:12px] [--w:calc(100%-72px)] active:cursor-grabbing md:[--gap:24px] md:[--w:73.34%]"
        // Stops a mouse picking up the picture itself instead of the slide.
        onDragStart={(e) => e.preventDefault()}
        {...handlers}
      >
        {/* Holds the height, since every slide is placed over it. */}
        <div aria-hidden className="mx-auto aspect-[289/217] w-[var(--w)] md:aspect-[4/3]" />
        {slides.map((s, i) => {
          const d = offset(i - index, n);
          const near = Math.abs(d) <= 3;
          const loading = close && Math.abs(d) <= 2 ? "eager" : "lazy";
          return (
            <div
              key={s.title}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              aria-hidden={d !== 0}
              className={`absolute inset-y-0 left-1/2 w-[var(--w)] ${near ? "" : "invisible"}`}
              // Where it starts. After that, paint moves it.
              style={{ transform: slideAt(offset(i, n)) }}
            >
              {near &&
                (s.screens.length > 1 ? (
                  <PhonePanel panel="slide" screens={s.screens} loading={loading} />
                ) : (
                  <Image
                    src={`/portfolio/${s.screens[0].name}.webp`}
                    width={PICTURES[s.screens[0].name][0]}
                    height={PICTURES[s.screens[0].name][1]}
                    alt={s.screens[0].alt}
                    quality={90}
                    draggable={false}
                    loading={loading}
                    sizes="(min-width: 1232px) 880px, 80vw"
                    className="block size-full object-cover"
                  />
                ))}
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="text-center text-[14px] leading-5 text-pv-muted">
        <span key={index} className="fo-appear inline-block">
          {slides[index].title}
        </span>
      </p>

      <div className="fo-bar flex h-12 items-center gap-4 rounded-[24px] p-[7px] md:gap-6">
        <Arrow label="Previous screen" onClick={() => go(current() - 1)} back />
        {/* Every dot is the same size. The lime pill slides over the current one,
            and the dots after it stand 12px further along to make room. */}
        <div className="fo-dots relative flex items-center pr-3">
          <span
            ref={pill}
            aria-hidden
            className="fo-dots-pill pointer-events-none absolute left-[3px] top-1/2 -mt-[3px] h-1.5 w-[18px] rounded-[3px] bg-[linear-gradient(#f1fa38,#faff93)] md:left-1"
            style={{ transform: pillAt(0) }}
          />
          {slides.map((s, i) => (
            <button
              key={s.title}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              type="button"
              aria-label={`Show ${s.title.charAt(0).toLowerCase()}${s.title.slice(1)}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className="group cursor-pointer px-[3px] py-[19px] md:px-1"
              style={{ transform: dotAt(i) }}
            >
              <span
                style={{ opacity: dotShows(i) }}
                className="block size-1.5 rounded-[3px] bg-[#737373] transition-colors duration-150 group-hover:bg-pv-muted"
              />
            </button>
          ))}
        </div>
        <Arrow label="Next screen" onClick={() => go(current() + 1)} />
      </div>
    </div>
  );
}

function Arrow({ label, onClick, back = false }: { label: string; onClick: () => void; back?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="fo-ring fo-press fo-tap size-[34px] shrink-0 cursor-pointer rounded-full"
    >
      <span
        className={`fo-face grid size-full place-items-center rounded-full ${back ? "fo-face-dark" : "fo-face-lime !text-[#0a0a0a]"}`}
      >
        <IconChevron className={`size-[18px] ${back ? "rotate-180" : ""}`} />
      </span>
    </button>
  );
}
