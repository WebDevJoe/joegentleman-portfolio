import { Fragment, type ReactNode } from "react";
import { Column } from "./Shell";

export const BODY = "text-[16px] leading-6 text-pv-muted md:text-[18px] md:leading-7";

export function Heading({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      {eyebrow && <p className="text-[14px] font-medium leading-5 text-pv-muted">{eyebrow}</p>}
      <h2 className="fo-grad-text text-[24px] font-medium leading-8 md:text-[32px] md:leading-10">
        {children}
      </h2>
    </div>
  );
}

/** Title, one line about the project, and the facts. */
export function Intro({
  title,
  lead,
  facts,
  wide = false,
}: {
  title: string;
  lead: string;
  facts: readonly string[];
  wide?: boolean;
}) {
  return (
    <div className={`flex w-full flex-col gap-3 md:gap-5 ${wide ? "" : "mx-auto max-w-[760px]"}`}>
      <div className="flex flex-col gap-3 md:gap-4">
        <h1 className="fo-rise text-[40px] font-medium leading-[48px] text-pv-fg md:text-[64px] md:leading-[72px]">
          {title}
        </h1>
        <p className="fo-rise max-w-[900px] text-[16px] [animation-delay:70ms] leading-6 text-pv-muted md:text-[20px] md:leading-7">
          {lead}
        </p>
      </div>
      <ul className="fo-rise flex flex-wrap items-center gap-1 [animation-delay:140ms] text-[14px] font-medium leading-5 text-pv-fg">
        {facts.map((f, i) => (
          <Fragment key={f}>
            {i > 0 && <li aria-hidden className="size-1 bg-[#d9d9d9]" />}
            <li>{f}</li>
          </Fragment>
        ))}
      </ul>
    </div>
  );
}

export type Point = { title: string; text: string };

export function Points({ items, tight = false }: { items: readonly Point[]; tight?: boolean }) {
  return (
    <Column className={`flex flex-col md:gap-6 ${tight ? "gap-5" : "gap-6"}`}>
      {items.map((p) => (
        <PointText key={p.title} {...p} />
      ))}
    </Column>
  );
}

export function PointText({ title, text }: Point) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-[18px] font-medium leading-7 text-pv-fg">{title}</h3>
      <p className="text-[16px] leading-6 text-pv-muted">{text}</p>
    </div>
  );
}

/** The one line to take from a section, beside a lime bar. */
export function KeyLine({ children, quote = false }: { children: ReactNode; quote?: boolean }) {
  const cls =
    "relative pl-[18px] text-[20px] font-medium leading-7 text-pv-fg before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-[linear-gradient(#f1fa38,#faff93)]";
  return quote ? <blockquote className={cls}>{children}</blockquote> : <p className={cls}>{children}</p>;
}

/** Heading, body and, where there is one, the key line. */
export function Story({
  eyebrow,
  title,
  body = [],
  keyLine,
  tight = false,
}: {
  eyebrow: string;
  title: string;
  body?: readonly string[];
  keyLine?: string;
  /** Some phone sections keep the heading closer to the text. */
  tight?: boolean;
}) {
  return (
    <Column className={`flex flex-col md:gap-6 ${tight ? "gap-6" : "gap-8"}`}>
      <Heading eyebrow={eyebrow}>{title}</Heading>
      {body.length > 0 && (
        <div className={`flex flex-col gap-6 md:gap-7 ${BODY}`}>
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}
      {keyLine && <KeyLine>{keyLine}</KeyLine>}
    </Column>
  );
}

/** One decision: what it was, why, and the picture that shows it. */
export function Decision({
  title,
  body,
  children,
}: {
  title: string;
  body: readonly string[];
  children?: ReactNode;
}) {
  return (
    <Column className="flex flex-col gap-6">
      <div className="flex flex-col gap-1 md:gap-3">
        <h3 className="text-[18px] font-medium leading-7 text-pv-fg md:text-[20px]">{title}</h3>
        <div className={`flex flex-col gap-6 md:gap-7 ${BODY}`}>
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      {children}
    </Column>
  );
}

const STAIRS = ["", "lg:ml-[49px]", "lg:ml-[99px]", "lg:ml-[148px]"];

/** How I worked. The steps climb to the right on a computer. */
export function Steps({ items }: { items: readonly Point[] }) {
  return (
    <section className="flex flex-col gap-10 px-4 py-12 md:gap-20 md:px-10 md:py-[120px] xl:px-12">
      <Column>
        <Heading eyebrow="The process">How I worked</Heading>
      </Column>
      <Column>
        <ol className="flex flex-col gap-12 md:gap-14">
          {items.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
              className={`grid grid-cols-[58.8px_1fr] items-center gap-4 md:grid-cols-[98px_minmax(0,482px)] md:gap-x-8 md:gap-y-3 ${STAIRS[i]}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/portfolio/badge-${i + 1}.svg`}
                alt=""
                width={98}
                height={104}
                className="h-auto w-full md:row-span-2"
              />
              <h3 className="text-[18px] font-medium leading-7 text-pv-fg md:self-end md:text-[24px] md:leading-8">
                {s.title}
              </h3>
              <p className={`col-span-2 md:col-span-1 md:col-start-2 md:self-start ${BODY}`}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Column>
    </section>
  );
}
