import type { Metadata } from "next";

const SITE_URL = "https://joegentleman.co.uk";

/** Every case study in reading order. Each one ends by linking to the next,
    and the last links back to the first. */
export const PROJECTS = {
  squodge: {
    title: "Squodge",
    blurb: "A concept brand for adult learning, built around short, five minute lessons.",
    next: "worksheets",
  },
  worksheets: {
    title: "Worksheets",
    blurb:
      "A time and attendance app for a cleaning company. Staff log their hours on their phone, and the owner checks them on a dashboard before they go to payroll.",
    next: "fs2",
  },
  fs2: {
    title: "Fallen Sword II",
    blurb:
      "The pre-launch landing page for Fallen Sword II, the sequel to a long running browser RPG. It introduces the game and lets players wishlist it and reserve a name.",
    next: "growth-fund-store",
  },
  "growth-fund-store": {
    title: "Growth Funds",
    blurb:
      "A one-off purchase that pays out rewards as players progress, designed for two live games.",
    next: "reconpass",
  },
  reconpass: {
    title: "Recon Pass",
    blurb:
      "The first battle pass for Operation: New Earth, added without another button on a full main screen.",
    next: "battle-pass",
  },
  "battle-pass": {
    title: "Battle Pass",
    blurb:
      "The first battle pass for Warhammer: Chaos & Conquest, a mobile strategy game that had been live for years.",
    next: "squodge",
  },
} as const;

export type Slug = keyof typeof PROJECTS;

export function caseMetadata(slug: Slug): Metadata {
  const { title, blurb } = PROJECTS[slug];
  const url = `${SITE_URL}/work/${slug}`;
  const full = `${title} | Joe Gentleman`;
  return {
    title,
    description: blurb,
    alternates: { canonical: url },
    openGraph: { type: "article", title: full, description: blurb, url },
    twitter: { card: "summary_large_image", title: full, description: blurb },
  };
}
