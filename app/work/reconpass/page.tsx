"use client";

import { useState } from "react";
import Link from "next/link";
import { PvShell } from "@/components/site/PvShell";
import { PvCaseHero } from "@/components/site/PvCaseHero";
import { PvBand } from "@/components/site/PvHatch";
import { PvFooter } from "@/components/site/PvFooter";
import {
  PvBody,
  PvFigure,
  PvP,
  PvPInset,
  PvQuote,
  PvSection,
  PvSectionBleed,
  PvSteps,
} from "@/components/site/PvProse";
import { PvLightbox, type LightboxImage } from "@/components/site/PvLightbox";

const NEXT_HEADING_GRADIENT =
  "linear-gradient(180.10035450598858deg, rgb(255,255,255) 0.81508%, rgb(153,153,153) 111.98%)";
const ACCENT_GRADIENT = "linear-gradient(180deg, #f1fa38 0%, #faff93 100%)";

// Written for the old light site in July and never published: it sat behind a
// lock on the case-study/reconpass branch. Same story and the same screens,
// rebuilt on the current system. The exports were 9.3MB of PNG, now webp at
// 1600 wide, comfortably above the 1150 the column ever shows.
const PROCESS = [
  {
    n: "01",
    title: "Started ahead of the brief",
    body: "The feature had not been confirmed when I started. I worked on the pass in the background between other projects, designing what the game might want if this ever came in.",
  },
  {
    n: "02",
    title: "Went back into the design system",
    body: "I move between games often, so muscle memory cannot be trusted. Before drawing anything I spent time back inside the Operation: New Earth design system, refamiliarising myself with its components, tokens and iconography, so the pass would land as native to the game rather than something imported from elsewhere.",
  },
  {
    n: "03",
    title: "Second time through the format",
    body: "This was my second battle pass. The first taught me the format conventions: both lanes visible, horizontal tier flow, claim states, timer treatments. That let me spend the design budget on the game specific fit instead of re solving what the pattern already answers.",
  },
  {
    n: "04",
    title: "Finalised against the spec with my manager",
    body: "When the feature was greenlit the brief defined tiers, rewards, pricing and mechanics. My mature draft absorbed those specifics through rounds of feedback from my manager, and moved into handoff.",
  },
];

const DECISIONS: { n: string; title: string; body: string; src: string; caption: string }[] = [
  {
    n: "01",
    title: "Made the entry point a card inside Routine Missions",
    body: "The obvious move for a new feature is a new HUD button. The New Earth HUD was already dense with resource bar, VIP timers, build queues, sale banner, event countdown and chat. Adding a new entry meant either demoting something else or asking players to learn another piece of chrome. Recon Points were earned from Routine Missions, so the pass belonged next to them. I made the entry point a card pinned to the Routine tab of the Missions screen, using the same card language the rest of the game already uses. Familiar shape, new content, no HUD change.",
    src: "/media/rp-missions.webp",
    caption: "The Missions screen, with the Recon Pass card pinned to the Routine tab.",
  },
  {
    n: "02",
    title: "Taught the loop in one modal",
    body: "A player seeing the pass for the first time cannot infer the loop from the tier screen alone. I designed a first time modal that surfaces the loop as one sentence with the important nouns highlighted, delivered by the game's existing commander character rather than a UI only overlay. One screen, one tap, mental model set before the player starts scanning tiers.",
    src: "/media/rp-tutorial.webp",
    caption: "The first time modal, delivered by the commander the game already uses.",
  },
  {
    n: "03",
    title: "Chevrons that visualise the skip",
    body: "The progress bar shows Recon Points as a fraction, 1650 of 2000. On its own that number is inert. I added three forward chevrons flowing from the progress bar into the next tier number, so the eye moves along an arrow of progress into what is next. The chevrons also hint at the other half of the loop: you can spend points to jump ahead, and the visual invites you to.",
    src: "/media/rp-hero.webp",
    caption: "The tier screen: Recon Points, and the chevrons running into the next tier.",
  },
  {
    n: "04",
    title: "Kept the earning activity one tap from the rewards",
    body: "Once the player was in the pass they still needed to earn points to unlock rewards. Rather than making them back out to Routine Missions each time, I kept a Routine Missions button pinned in the pass header. View a tier, jump to the activity, come back and claim. It closes the loop and stays consistent with the parent decision: the pass lives inside missions, and missions are one tap from anywhere in the pass.",
    src: "/media/rp-pass-free.webp",
    caption: "The Routine Missions shortcut, pinned in the pass header.",
  },
  {
    n: "05",
    title: "Let the bundle sell itself",
    body: "The brief handed me two SKUs: a Premium Pass and a Premium Bundle that adds a Recon Points top up. Rather than sell the difference in copy, I laid the two side by side using the same card shape and let the visual difference, a Recon Points ribbon on the bundle, carry the pitch. Same colour language as the rest of the pass, so the upsell reads in world instead of like a shop bolted on.",
    src: "/media/rp-upgrade.webp",
    caption: "Premium Pass and Premium Bundle, side by side in the same card shape.",
  },
];

export default function ReconPassCaseStudy() {
  const [zoom, setZoom] = useState<LightboxImage>(null);

  return (
    <PvShell>
      <PvCaseHero
        title="Adding a battle pass without adding to the HUD"
        intro="Operation: New Earth did not have a battle pass. Designing the first one meant fitting a new monetisation feature into a landscape HUD that was already dense corner to corner, without training players on a new button."
        role="UX designer"
        status="In development"
      />

      <PvBand />

      <PvSectionBleed eyebrow="Overview" heading="New Earth Recon Pass">
        <div className="flex w-full shrink-0 flex-col items-start gap-4 pt-2">
          <PvFigure
            src="/media/rp-hero.webp"
            caption="The Recon Pass tier screen, free and premium lanes running together."
            onZoom={setZoom}
          />
        </div>
      </PvSectionBleed>

      <PvBand />

      <PvSection
        eyebrow="The problem"
        heading="The brief defined a battle pass. The HUD had nowhere obvious to put one."
      >
        <PvBody>
          <PvP>
            Operation: New Earth is a mobile sci fi base builder with a landscape HUD packed from
            edge to edge. Resource bar up top, VIP and build timers on the left, sale and event
            nudges on the right, chat and menu bar across the bottom. The product spec defined the
            pass: free and premium lanes, Recon Points earned from Routine Missions, tiers and
            rewards. What it did not define was how any of it would sit inside a HUD that had not
            been built to hold it.
          </PvP>
          <PvQuote>
            The game already had a HUD. My job was to fit a new feature into it without asking
            players to relearn where anything was.
          </PvQuote>
        </PvBody>
      </PvSection>

      <PvBand />

      <PvSectionBleed eyebrow="The HUD" heading="Every corner already had a job">
        <div className="flex w-full shrink-0 flex-col items-start gap-4 pt-2">
          <PvFigure
            src="/media/rp-hud.webp"
            caption="The outpost HUD: resources, timers, build queues, event nudges and chat, corner to corner."
            onZoom={setZoom}
          />
        </div>
      </PvSectionBleed>

      <PvBand />

      <PvSectionBleed eyebrow="The Process" heading="How I got there">
        <PvSteps steps={PROCESS} />
      </PvSectionBleed>

      <PvBand />

      <PvSectionBleed
        eyebrow="Key Decisions"
        heading="Five calls that let the pass fit inside the game"
      >
        <div className="flex w-full shrink-0 flex-col items-start gap-4 pt-2">
          {DECISIONS.map((d) => (
            <div key={d.n} className="flex w-full shrink-0 flex-col items-start gap-4">
              <div className="flex w-full max-w-[820px] flex-col items-start gap-1.5 px-4 lg:px-16">
                <p
                  className="whitespace-nowrap bg-clip-text text-[14px] font-medium leading-[20px] text-transparent"
                  style={{ backgroundImage: ACCENT_GRADIENT }}
                >
                  {d.n}
                </p>
                <h3 className="text-[20px] font-medium leading-[28px] text-pv-fg lg:text-[24px] lg:leading-[32px]">
                  {d.title}
                </h3>
              </div>
              <PvPInset>{d.body}</PvPInset>
              <PvFigure src={d.src} caption={d.caption} onZoom={setZoom} />
            </div>
          ))}
        </div>
      </PvSectionBleed>

      <PvBand />

      <PvSection eyebrow="Outcome" heading="What I learned">
        <PvBody>
          <PvP>
            Working across multiple games means you cannot rely on muscle memory. Before drawing
            this pass I went back into the New Earth design system, refamiliarising myself with its
            components, tokens and iconography, so the work looked like the game rather than
            something carried in from elsewhere. That discipline pointed the whole project in one
            direction: nest, do not add. Every decision above avoids extending the HUD. The pass
            hides inside Routine Missions, the entry point uses the game&apos;s existing card
            pattern, the premium colour is the game&apos;s premium currency colour, the earning
            activity is one tap away rather than a new destination. On a mature product, the more
            experienced move is often not adding. It is finding where the new feature can live
            inside what is already there.
          </PvP>
          <PvP>
            This was also a background project. The feature had not been confirmed when I started,
            so I built it slowly, with rounds of feedback from my manager, on my own time between
            other work. When the ask officially landed the design was already mature. Reading the
            roadmap and getting work ready before it is asked for turns greenlit into landed in a
            much shorter jump.
          </PvP>
          <PvP>
            As with the last battle pass, there was no user testing on this one, and there will not
            be before launch. The decisions are backed by design reasoning, senior critique and the
            game&apos;s design system rather than user data.
          </PvP>
        </PvBody>
      </PvSection>

      <PvBand />

      <section className="flex w-full flex-col items-center border-b border-pv-border px-4 py-10 lg:py-16">
        <div className="flex shrink-0 flex-col items-center gap-6">
          <div className="flex shrink-0 flex-col items-center gap-3">
            <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-pv-muted">
              Next Project
            </p>
            <div className="flex shrink-0 flex-col items-center gap-2">
              <p
                className="w-full max-w-[323px] bg-clip-text text-center text-[24px] font-medium leading-[32px] text-transparent lg:max-w-[560px] lg:text-[34px] lg:leading-[44px]"
                style={{ backgroundImage: NEXT_HEADING_GRADIENT }}
              >
                Battle Pass Chaos &amp; Conquest
              </p>
              <p className="w-full max-w-[297px] text-center text-[14px] font-normal leading-[17.5px] text-[#666] lg:max-w-[520px] lg:text-[16px] lg:leading-[24px]">
                A battle pass fitted into a five year old mobile RTS HUD.
              </p>
            </div>
          </div>
          <Link
            href="/work/battle-pass"
            className="pv-primary pv-stroke pv-stroke-btn relative flex h-[44px] w-[156px] shrink-0 items-center justify-center gap-2 rounded-[10px] px-[10px] py-2 text-[16px] font-medium leading-[24px] text-pv-bg shadow-[0_0_0_1px_rgba(13,13,13,0.16),0_2px_4px_0_rgba(0,0,0,0.1)] transition-[transform,box-shadow,background-image] duration-200 ease-smooth hover:-translate-y-px hover:shadow-[0_0_0_1px_rgba(13,13,13,0.16),0_10px_22px_-8px_rgba(241,250,56,0.45)] active:translate-y-0 active:duration-75"
          >
            View Project
          </Link>
        </div>
      </section>

      <PvBand />

      <PvFooter />

      <PvLightbox image={zoom} onClose={() => setZoom(null)} />
    </PvShell>
  );
}
