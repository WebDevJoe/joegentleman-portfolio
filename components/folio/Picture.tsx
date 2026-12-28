import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { PICTURES, type PictureName } from "@/lib/pictures";

/** Four drawn lines around anything, crossing past the corners. */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`fo-frame ${className}`}>
      {children}
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

const SIZES = {
  full: "(min-width: 1232px) 1104px, (min-width: 768px) calc(100vw - 112px), calc(100vw - 64px)",
  column: "(min-width: 872px) 760px, (min-width: 768px) calc(100vw - 112px), calc(100vw - 64px)",
  half: "(min-width: 1232px) 540px, (min-width: 768px) 46vw, calc(100vw - 64px)",
} as const;

export type Width = keyof typeof SIZES;

export function Shot({
  name,
  alt,
  width = "column",
  shape = "",
  priority = false,
}: {
  name: PictureName;
  alt: string;
  width?: Width;
  /** Aspect classes, where the design crops the picture. */
  shape?: string;
  priority?: boolean;
}) {
  const [w, h] = PICTURES[name];
  return (
    <Frame>
      <Image
        src={`/portfolio/${name}.webp`}
        width={w}
        height={h}
        alt={alt}
        quality={90}
        priority={priority}
        sizes={SIZES[width]}
        className={`block h-auto w-full object-cover ${shape}`}
      />
    </Frame>
  );
}

// Panel and phone sizes from the design: phone layout first, then computer.
const PANELS = {
  "wide-2": { m: [329, 348, 138, 16, 14, 24], d: [1104, 700, 277, 64, 27, 50] },
  "wide-3": { m: [329, 248, 92, 10, 9, 24], d: [1104, 700, 277, 64, 27, 50] },
  column: { m: [329, 348, 138, 16, 14, 24], d: [760, 522, 208, 48, 20, 36] },
  hero: { m: [329, 200, 92, 10, 10, 20], d: [1104, 671, 308.72, 34, 33.56, 67] },
  next: { m: [329, 200, 92, 10, 10, 20], d: [760, 328, 151, 16, 16.41, 33] },
  card: { m: [329, 200, 92, 10, 10, 20], d: [540, 328, 151, 16, 16.41, 33] },
  slide: { m: [289, 217, 85, 10, 8, 16], d: [880, 660, 258, 40, 25, 50] },
} as const;

export type Panel = keyof typeof PANELS;

export type Screen = { name: PictureName; alt: string };

export function PhonePanel({
  panel,
  screens,
  priority = false,
  loading,
}: {
  panel: Panel;
  screens: readonly Screen[];
  priority?: boolean;
  loading?: "eager" | "lazy";
}) {
  const { m, d } = PANELS[panel];
  const keys = ["bw", "bh", "pw", "pg", "pr", "pt"];
  const style = Object.fromEntries(
    keys.flatMap((k, i) => [
      [`--m-${k}`, m[i]],
      [`--d-${k}`, d[i]],
    ]),
  ) as CSSProperties;
  return (
    <div className="fo-phones" style={style}>
      {screens.map((s) => {
        const [w, h] = PICTURES[s.name];
        return (
          <Image
            key={s.name}
            src={`/portfolio/${s.name}.webp`}
            width={w}
            height={h}
            alt={s.alt}
            quality={90}
            priority={priority}
            loading={loading}
            sizes={`(min-width: 768px) ${Math.ceil(d[2])}px, ${Math.ceil((m[2] / m[0]) * 100)}vw`}
          />
        );
      })}
    </div>
  );
}

export function Phones(props: { panel: Panel; screens: readonly Screen[]; priority?: boolean }) {
  return (
    <Frame>
      <PhonePanel {...props} />
    </Frame>
  );
}

/** A picture with its caption underneath. */
export function Figure({
  children,
  caption,
  wide = false,
}: {
  children: ReactNode;
  caption: string;
  wide?: boolean;
}) {
  return (
    <figure className={`flex w-full flex-col gap-6 ${wide ? "" : "mx-auto max-w-[760px]"}`}>
      {children}
      <figcaption className="text-[14px] leading-5 text-pv-muted">{caption}</figcaption>
    </figure>
  );
}

export function Pair({ children }: { children: ReactNode }) {
  return <div className="fo-pair grid gap-8 md:grid-cols-2 md:gap-6">{children}</div>;
}
