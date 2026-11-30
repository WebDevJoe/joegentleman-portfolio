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

// Written for the old light site in July and never published: it sat behind a
// lock on the case-study/reconpass branch. Same story and the same screens,
// rebuilt on the current system. The exports were 9.3MB of PNG, now webp at
// 1600 wide, comfortably above the 1150 the column ever shows.
const PROCESS = [
  {
    n: "01",
    title: "Started ahead of the brief",
    body: "The feature had not been confirmed when I started. I worked on the pass in the background between other projects, designing what the game might want if it ever came in.",
  },
  {
    n: "02",
    title: "Went back into the design system",
    body: "I move between games often, so I cannot trust muscle memory. Before drawing anything I went back through the Operation: New Earth design system, its components, tokens and icons, so the pass would look like part of the game and not something carried in from another project.",
  },
  {
    n: "03",
    title: "Second time through the format",
    body: "This was my second battle pass. The first one taught me the conventions: both lanes on screen, tiers running left to right, clear claim states, timers where players look for them. I did not have to work the format out again, so the time went on fitting it to this game instead.",
  },
  {
    n: "04",
    title: "Finalised against the spec with my manager",
    body: "When the feature was greenlit the brief set the tiers, rewards, pricing and mechanics. The draft I already had took those in over a few rounds of feedback with my manager, then went to handoff.",
  },
];

const DECISIONS: { title: string; body: string; src: string; caption: string }[] = [
  {
    title: "Put the pass inside Routine Missions, and point at it with a banner",
    body: "The obvious move for a new feature is a new HUD button. There was nowhere to put one without demoting something else or asking players to learn another piece of chrome. Recon Points were earned from Routine Missions, so the pass belonged next to them: a card pinned to the Routine tab of the Missions screen, in the same card shape the rest of the game already uses. To point players at it, a banner in the slot the HUD already runs event and sale banners in. That was the sensible call over a new button. The banner comes and goes with the season, it sits where players already look for new things, and the HUD stays the size it was.",
    src: "/media/rp-missions.webp",
    caption: "The Missions screen, with the Recon Pass card pinned to the Routine tab.",
  },
  {
    title: "Taught the loop in one modal",
    body: "A player opening the pass for the first time cannot work the loop out from the tier screen on its own. So the first time they open it they get one modal: a single sentence with the important words picked out, delivered by the commander character the game already uses rather than a plain UI overlay. One screen, one tap, and they know what they are looking at before they start reading tiers.",
    src: "/media/rp-tutorial.webp",
    caption: "The first time modal, delivered by the commander the game already uses.",
  },
  {
    title: "Chevrons that show the skip",
    body: "The progress bar shows Recon Points as a fraction, 1650 of 2000. The number on its own does not do much. I ran three chevrons out of the progress bar into the next tier number, so the eye travels along them into what comes next. They also hint at the other half of the loop: points can be spent to jump ahead, and the arrow invites it.",
    src: "/media/rp-hero.webp",
    caption: "The tier screen: Recon Points, and the chevrons running into the next tier.",
  },
  {
    title: "Kept the earning activity one tap from the rewards",
    body: "Once a player is in the pass they still need points to unlock the next tier. Rather than making them back out to Routine Missions each time, there is a Routine Missions button pinned in the pass header. See a tier, jump to the activity, come back and claim. Same thinking as the entry point: the pass lives inside missions, so missions stay one tap away from anywhere in it.",
    src: "/media/rp-pass-free.webp",
    caption: "The Routine Missions shortcut, pinned in the pass header.",
  },
  {
    title: "Let the bundle sell itself",
    body: "The brief gave me two things to sell: a Premium Pass, and a Premium Bundle that adds a Recon Points top up. Instead of explaining the difference in copy, the two sit side by side in the same card shape and one of them has a Recon Points ribbon on it. Same colours as the rest of the pass, so the upsell reads as part of the game rather than a shop dropped into it.",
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
        status="Shipped"
      />

      <PvBand />

      <PvSectionBleed eyebrow="Overview" heading="New Earth Recon Pass" flush>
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
        heading="The brief defined a battle pass. It did not say where to put one."
      >
        <PvBody>
          <PvP>
            The spec covered the pass itself: free and premium lanes, Recon Points earned from
            Routine Missions, tiers and rewards. It did not cover how a player would reach any of
            it. That part was mine, and there was no empty space left to put it in.
          </PvP>
          <PvQuote>
            The game already had a HUD. My job was to fit a new feature into it without asking
            players to relearn where anything was.
          </PvQuote>
        </PvBody>
      </PvSection>

      <PvBand />

      <PvSectionBleed eyebrow="The HUD" heading="Every corner already had a job" flush>
        <PvPInset>
          Operation: New Earth is a mobile sci fi base builder, played in landscape. Resource bar
          along the top, VIP and build timers down the left, sale and event nudges on the right,
          chat and the menu bar across the bottom. Nothing was free.
        </PvPInset>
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

      <PvSectionBleed eyebrow="Key Decisions" heading="How it fits inside the game" flush>
        <div className="flex w-full shrink-0 flex-col items-start gap-4 pt-2">
          {DECISIONS.map((d) => (
            <div key={d.src} className="flex w-full shrink-0 flex-col items-start gap-4">
              <div className="flex w-full max-w-[820px] flex-col items-start px-4 lg:px-16">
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
            One rule carried the whole project: nest, do not add. Every decision above avoids
            extending the HUD. The pass sits inside Routine Missions, the entry point uses the
            game&apos;s existing card pattern, the premium colour is the game&apos;s premium
            currency colour, and the earning activity is one tap away rather than a new
            destination. On a game this far along, the better move is usually not to add something.
            It is to find where the new thing can live inside what is already there.
          </PvP>
          <PvP>
            It was also a background project. The feature had not been confirmed when I started, so
            I built it slowly between other work, with rounds of feedback from my manager. When the
            ask officially landed the design was already most of the way there. Reading the roadmap
            and getting work ready before it is asked for makes greenlit to handed over a much
            shorter jump.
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
