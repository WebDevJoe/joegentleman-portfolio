import type { ReactNode } from "react";
import { Column } from "./Shell";
import { Intro, Points, type Point } from "./Text";

/** The first section of a case study: title, main picture, and what to notice in it. */
export function Top({
  title,
  lead,
  facts,
  points,
  pointsLabel,
  children,
}: {
  title: string;
  lead: string;
  facts: readonly string[];
  points: readonly Point[];
  /** Says what the points are, when they aren’t about the picture. */
  pointsLabel?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-8 px-4 py-12 md:gap-12 md:px-10 md:pb-20 md:pt-24 xl:px-12">
      <Intro title={title} lead={lead} facts={facts} />
      <div className="fo-rise [animation-delay:210ms]">{children}</div>
      <div className="flex flex-col gap-4 md:gap-5">
        {pointsLabel && (
          <Column>
            <h2 className="text-[14px] font-medium leading-5 text-pv-muted">{pointsLabel}</h2>
          </Column>
        )}
        <Points items={points} tight />
      </div>
    </section>
  );
}
