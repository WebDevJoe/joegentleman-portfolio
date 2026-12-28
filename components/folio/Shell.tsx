import { SiteGate } from "@/components/SiteGate";
import { isUnlocked } from "@/lib/unlocked";
import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Reveal } from "./Reveal";
import { Cta, Footer } from "./Cta";

function Rail() {
  return (
    <div aria-hidden className="fo-stripes w-4 shrink-0 border-x border-fo-line" />
  );
}

export function Divider() {
  return <div aria-hidden className="fo-stripes h-4 w-full border-y border-fo-line" />;
}

/** The frame every page sits in. On a phone the rails sit against the edges of
    the screen; from 1232 up the whole frame is centred. */
export async function Shell({ page, children }: { page: string; children: ReactNode }) {
  // Locked: send the password screen and none of the page.
  if (!(await isUnlocked())) return <SiteGate />;

  return (
    <div className="fo-page relative w-full overflow-x-clip">
      <Nav page={page} />
      <Reveal key={page} />
      <div className="mx-auto flex w-full max-w-[1232px]">
        <Rail />
        <main className="min-w-0 flex-1 pt-[57px]">
          {children}
          <Divider />
          <Cta />
          <Divider />
          <Footer />
          <Divider />
        </main>
        <Rail />
      </div>
    </div>
  );
}

const GAPS = {
  normal: "gap-8 md:gap-12",
  roomy: "gap-8 md:gap-16",
  decisions: "gap-12 md:gap-24",
} as const;

/** One section between two dividers. Pictures can fill its full 1104 width,
    and text sits in the 760 column in the middle. */
export function Section({
  children,
  gap = "normal",
  id,
}: {
  children: ReactNode;
  gap?: keyof typeof GAPS;
  id?: string;
}) {
  return (
    <section id={id} className={`flex flex-col px-4 py-12 md:px-10 md:py-20 xl:px-12 ${GAPS[gap]}`}>
      {children}
    </section>
  );
}

export function Column({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[760px] ${className}`}>{children}</div>;
}
