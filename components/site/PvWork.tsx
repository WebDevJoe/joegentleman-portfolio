"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconChevronRight } from "./PvIcons";
import { PvLightbox, type LightboxImage } from "./PvLightbox";
import { PvGutter } from "./PvHatch";
import { PvTabs } from "./PvTabs";
import { COVERS } from "@/lib/work-covers";
import { isHeld, PvImageTemplate } from "./PvImageTemplate";

// Figma nodes 1175:271 (section), 1175:272 (header), then four cards.
// The white to grey gradient is shared with the hero headline.
const HEADING_GRADIENT =
  "linear-gradient(180.11083984928297deg, rgb(255,255,255) 0.81508%, rgb(153,153,153) 111.98%)";
const ACCENT_GRADIENT =
  "linear-gradient(180deg, rgb(241,250,56) 0%, rgb(250,255,147) 100%)";

type Group = "game" | "product";

const TABS: { id: Group; label: string }[] = [
  { id: "product", label: "Product work" },
  { id: "game", label: "Game UI work" },
];

type Card = {
  node: string;
  href: string;
  image: string;
  /** Slot ratio below lg, kept close to each cover's own so nothing is cropped
      hard or scaled up. From lg every slot is 16:10, near the wide covers'
      own shape, so the FS2 logo and nav no longer fall off the sides: the battle pass shot is three screens side by side and a square
      slot threw two of them away and blew the third up almost threefold. */
  ratio: string;
  title: string;
  body: string;
  /** object-position for the cover, when the centre crop loses its top. */
  pos?: string;
  /** Which tab it belongs to. */
  group: Group;
  /** Written up but not published yet: the card shows the cover and the
      summary, with "Coming soon" where the link would be. */
  soon?: boolean;
};

const CARDS: Card[] = [
  {
    node: "1175:289",
    href: "/work/growth-fund-store",
    image: COVERS.growthFund,
    ratio: "aspect-[722/408]",
    pos: "object-left",
    group: "game",
    title: "Growth Fund Bundles",
    body: "A paid progression track shipped into two live App Store games, built inside each one's own store and design system.",
  },
  {
    node: "1175:294",
    href: "/work/fs2",
    image: COVERS.fs2,
    ratio: "aspect-[1440/872]",
    group: "game",
    title: "Fallen Sword II Landing page",
    body: "A pre-launch landing page built in two weeks to drive wishlists, name reservations and press kit downloads.",
  },
  {
    node: "1175:299",
    href: "/work/battle-pass",
    image: COVERS.battlePass,
    ratio: "aspect-[722/388]",
    group: "game",
    title: "Battle Pass Chaos & Conquest",
    body: "A battle pass fitted into a five year old mobile RTS HUD without crowding what was already there.",
  },
  {
    node: "reconpass",
    href: "/work/reconpass",
    image: COVERS.reconPass,
    ratio: "aspect-[16/9]",
    group: "game",
    title: "New Earth Recon Pass",
    body: "The first battle pass for Operation: New Earth, nested inside the missions players already used so the HUD never grew.",
  },
  {
    node: "1175:275",
    href: "/work/worksheets",
    image: COVERS.worksheets,
    ratio: "aspect-[361/329]",
    pos: "object-top",
    group: "product",
    title: "Worksheets",
    body: "Time and attendance for a cleaning contractor in Moray. Timesheets a team will actually fill in.",
  },
  {
    node: "51:1087",
    href: "/work/simmons",
    image: COVERS.simmons,
    ratio: "aspect-[1024/729]",
    group: "product",
    soon: true,
    title: "Simmons Wealth",
    body: "A client dashboard for a wealth manager. Net worth, ISA allowance and the next adviser review, on one screen.",
  },
];

function WorkCard({
  card,
  onZoom,
  className = "",
  style,
}: {
  card: Card;
  onZoom: (img: LightboxImage) => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    // 24 above the text and 24 below it, so the caption block sits evenly
    // between its own cover and the next one.
    <div
      data-node-id={card.node}
      className={`group flex w-full flex-col items-center gap-6 lg:min-w-0 lg:gap-0 ${className}`}
      style={style}
    >
      {isHeld(card.image) ? (
        <div
          className={`relative w-full shrink-0 overflow-hidden border-y border-pv-border ${card.ratio} lg:aspect-[16/10] lg:border-t-0`}
        >
          <PvImageTemplate />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onZoom({ src: card.image, alt: card.title })}
          aria-label={`Preview ${card.title}`}
          className={`relative w-full shrink-0 cursor-zoom-in overflow-hidden border-y border-pv-border ${card.ratio} lg:aspect-[16/10] lg:border-t-0`}
        >
          <Image
            src={card.image}
            alt={card.title}
            fill
            // The column is 1152 at xl, so a flat 361 had Next serving the 750w
            // variant and the browser scaling it up by half.
            sizes="(min-width: 1024px) 46vw, (min-width: 768px) calc(100vw - 128px), (min-width: 640px) calc(100vw - 64px), 100vw"
            quality={90}
            className={`object-cover ${card.pos ?? ""} transition-transform duration-500 ease-smooth group-hover:scale-[1.03]`}
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-pv-bg/0 transition-colors duration-300 ease-smooth group-hover:bg-pv-bg/10"
          />
        </button>
      )}

      <div className="mx-auto flex w-full max-w-[760px] shrink-0 flex-col items-start gap-3 px-4 lg:p-8">
        <div className="flex w-full flex-col items-start gap-1">
          <p className="whitespace-nowrap text-[18px] font-medium leading-[28px] text-pv-fg lg:text-[18px] lg:leading-[26px]">
            {card.title}
          </p>
          <p className="w-full text-[16px] font-normal leading-[24px] text-pv-muted lg:text-[15px] lg:leading-[24px]">
            {card.body}
          </p>
        </div>
        {card.soon ? (
          <p className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-pv-muted">
            Coming soon
          </p>
        ) : (
          <Link
            href={card.href}
            className="group/link flex shrink-0 items-center gap-1 transition-opacity duration-200 ease-smooth hover:opacity-80"
          >
            <p
              className="whitespace-nowrap bg-clip-text text-[14px] font-medium leading-[20px] text-transparent"
              style={{ backgroundImage: ACCENT_GRADIENT }}
            >
              View Case Study
            </p>
            <IconChevronRight className="size-4 transition-transform duration-300 ease-smooth group-hover/link:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}

// From lg the grid runs to the bottom edge of the section: the bottom padding
// left a dead strip between the last row and the band. The section border stays
// and is what closes the grid off along the bottom.
export function PvWork() {
  const [zoom, setZoom] = useState<LightboxImage>(null);
  const [tab, setTab] = useState<Group>("game");

  const shown = CARDS.filter((c) => c.group === tab);

  // Pairs, so the 2x2 becomes however many rows the tab needs. A row with one
  // card left over spans the full width rather than sitting in half a row with
  // a hole beside it.
  const rows: Card[][] = [];
  for (let i = 0; i < shown.length; i += 2) rows.push(shown.slice(i, i + 2));

  // 16px track, then a row, then a 16px track between each pair.
  const template = ["16px", ...rows.flatMap((_, i) => (i ? ["16px", "auto"] : ["auto"]))].join(" ");

  return (
    <section
      id="work"
      className="scroll-mt-[97px] flex w-full flex-col items-center gap-10 border-b border-pv-border py-10 lg:gap-14 lg:pb-0 lg:pt-16"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center gap-4 px-4 text-center lg:px-8">
        <div className="flex w-full flex-col items-start gap-2 text-center">
          <h2
            className="w-full bg-clip-text text-[30px] font-medium leading-[36px] text-transparent lg:text-[44px] lg:leading-[52px]"
            style={{ backgroundImage: HEADING_GRADIENT }}
          >
            My Work
          </h2>
          <p className="w-full text-[16px] font-normal leading-[24px] text-pv-muted lg:text-[18px] lg:leading-[28px]">
            Selected case studies across game UI, product, and web.
          </p>
        </div>
        <PvTabs tabs={TABS} active={tab} onChange={setTab} label="Filter work by discipline" />
      </div>

      {/* One stacked column on the phone. From lg it is a grid with 16px tracks
          between the columns and between the rows, and another across the top.
          The horizontals run unbroken edge to edge and the vertical divider
          breaks at them. Every gutter is hidden below lg, so the phone gets the
          cards in source order with nothing between them. */}
      <div
        id={`panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="flex w-full flex-col items-center gap-6 lg:grid lg:grid-cols-[1fr_16px_1fr] lg:gap-0"
        style={{ gridTemplateRows: template }}
      >
        <PvGutter axis="x" style={{ gridColumn: "1 / span 3", gridRow: 1 }} />

        {rows.flatMap((row, r) => {
          const line = 2 + r * 2; // grid row for this pair
          const cells = [];

          if (row.length === 2) {
            cells.push(
              <WorkCard key={row[0].href} card={row[0]} onZoom={setZoom} style={{ gridColumn: 1, gridRow: line }} />,
              <WorkCard key={row[1].href} card={row[1]} onZoom={setZoom} style={{ gridColumn: 3, gridRow: line }} />,
              <PvGutter key={`v${r}`} axis="y" style={{ gridColumn: 2, gridRow: line }} />,
            );
          } else {
            // A lone card keeps its column and leaves the other one empty.
            // Spanning the full width blew a 722px cover up to 1152 and the
            // text ran the whole page, so the odd card out looked nothing like
            // the ones above it.
            cells.push(
              <WorkCard key={row[0].href} card={row[0]} onZoom={setZoom} style={{ gridColumn: 1, gridRow: line }} />,
              <PvGutter key={`v${r}`} axis="y" style={{ gridColumn: 2, gridRow: line }} />,
            );
          }

          if (r < rows.length - 1) {
            cells.push(
              <PvGutter key={`h${r}`} axis="x" style={{ gridColumn: "1 / span 3", gridRow: line + 1 }} />,
            );
          }
          return cells;
        })}
      </div>
      <PvLightbox image={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}
