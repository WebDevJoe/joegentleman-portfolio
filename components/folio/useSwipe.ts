"use client";

import { useEffect, useRef, type PointerEvent } from "react";

/** A looping row of slides that is dragged with a finger or a mouse.

    `paint` gets the position, counted in slides, on every frame. While a finger
    is down the position is the finger. After it lifts, a spring takes over at
    the speed the finger was moving, and can be caught again at any point. */

/** Pixels a millisecond. Anything quicker is a flick, however short. */
const FLICK = 0.2;
/** How much of a slide a slow drag has to cover to move on. */
const ENOUGH = 0.4;
/** Slides a second, so a hard flick doesn't sail past the next slide. */
const FASTEST = 8;
/** Only what the finger did in the last moment counts as its speed. */
const RECENT = 100;

type Grab = { id: number; x: number; from: number; step: number; fresh: boolean; trail: [number, number][] };

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wrap = (i: number, n: number) => ((i % n) + n) % n;

export function useSwipe({
  count,
  paint,
  step,
  onChange,
}: {
  count: number;
  paint: (position: number) => void;
  /** How far apart two slides are, in pixels. */
  step: () => number;
  onChange: (index: number) => void;
}) {
  const at = useRef(0);
  const speed = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);
  const grab = useRef<Grab | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const rest = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    speed.current = 0;
    // The row loops, so count from the start again whenever it settles.
    at.current = target.current = wrap(target.current, count);
    paint(at.current);
  };

  const spring = (seconds: number, bounce: number) => {
    cancelAnimationFrame(frame.current);
    const pull = ((2 * Math.PI) / seconds) ** 2;
    const drag = (4 * Math.PI * (1 - bounce)) / seconds;
    let last = 0;
    const tick = (now: number) => {
      // Small fixed steps, so it moves the same on a 60 and a 120Hz screen.
      let left = last ? Math.min(now - last, 64) / 1000 : 1 / 120;
      last = now;
      while (left > 0) {
        const dt = Math.min(left, 0.002);
        speed.current += ((target.current - at.current) * pull - speed.current * drag) * dt;
        at.current += speed.current * dt;
        left -= dt;
      }
      if (Math.abs(target.current - at.current) < 0.0005 && Math.abs(speed.current) < 0.01) return rest();
      paint(at.current);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const go = (to: number, instant = false) => {
    if (grab.current) return;
    let by = wrap(to - target.current, count);
    if (by > count / 2) by -= count;
    if (!by) return;
    target.current += by;
    onChange(wrap(target.current, count));
    // A far jump cuts straight to the slide instead of racing past the others.
    if (instant || Math.abs(by) > 1 || calm()) return rest();
    // Pressing the arrow quickly never leaves the row more than two behind.
    at.current = Math.max(target.current - 2, Math.min(target.current + 2, at.current));
    spring(0.45, 0);
  };

  const release = (x: number | null, time: number) => {
    const g = grab.current;
    if (!g) return;
    grab.current = null;
    let v = 0;
    if (x !== null) {
      // Measured from the last touch before that moment, so there are always two
      // to compare, even on a slow phone. Holding still first reads as no speed.
      const recent = g.trail.findIndex(([, t]) => time - t <= RECENT);
      const [x0, t0] = g.trail.at(recent < 0 ? -1 : Math.max(0, recent - 1))!;
      if (time > t0) v = (x - x0) / (time - t0);
      const moved = at.current - target.current;
      const next =
        Math.abs(v) > FLICK && Math.abs(x - g.x) > 8
          ? v < 0
            ? Math.floor(at.current) + 1
            : Math.ceil(at.current) - 1
          : target.current + Math.sign(moved) * Math.floor(Math.abs(moved) + 1 - ENOUGH);
      if (next !== target.current) {
        target.current = next;
        onChange(wrap(next, count));
      }
    }
    if (calm()) {
      speed.current = 0;
      return spring(0.2, 0);
    }
    speed.current = Math.max(-FASTEST, Math.min(FASTEST, (-v * 1000) / g.step));
    // Only a thrown slide gets a little give at the end.
    spring(0.45, Math.abs(v) > FLICK ? 0.15 : 0);
  };

  return {
    go,
    index: () => wrap(target.current, count),
    handlers: {
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        if (e.button !== 0 || grab.current) return;
        cancelAnimationFrame(frame.current);
        speed.current = 0;
        grab.current = {
          id: e.pointerId,
          x: e.clientX,
          from: at.current,
          step: step(),
          fresh: e.pointerType === "touch",
          trail: [[e.clientX, e.timeStamp]],
        };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        const g = grab.current;
        if (g?.id !== e.pointerId) return;
        if (g.fresh) {
          // A phone holds back the first few pixels while it works out whether
          // this is a scroll. Starting from here stops the slide jumping them.
          g.fresh = false;
          g.x = e.clientX - Math.sign(e.clientX - g.x);
        }
        g.trail.push([e.clientX, e.timeStamp]);
        if (g.trail.length > 24) g.trail.shift();
        at.current = g.from - (e.clientX - g.x) / g.step;
        paint(at.current);
      },
      onPointerUp: (e: PointerEvent<HTMLElement>) => {
        if (grab.current?.id === e.pointerId) release(e.clientX, e.timeStamp);
      },
      // The page is being scrolled instead, so carry on to where it was going.
      onPointerCancel: (e: PointerEvent<HTMLElement>) => {
        if (grab.current?.id === e.pointerId) release(null, e.timeStamp);
      },
    },
  };
}
