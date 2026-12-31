import Link from "next/link";
import type { PictureName } from "@/lib/pictures";
import { PROJECTS, type Slug } from "@/lib/projects";
import { IconChevron } from "./Icons";
import { Phones, Shot } from "./Picture";
import { Column, Section } from "./Shell";
import { Heading } from "./Text";

export const BATTLE_SCREENS = [
  { name: "bp-trials", alt: "The Daily Trials tab, with progress and points for each trial" },
  { name: "bp-rewards", alt: "The rewards tab, with free and premium rewards on each tier" },
  { name: "bp-unlock", alt: "The unlock screen, with both ways to unlock premium" },
] as const;

const COVERS: Record<Exclude<Slug, "battle-pass">, { name: PictureName; alt: string; shape: string }> = {
  squodge: { name: "squodge-cover", alt: "Squodge logos, photos and layouts in one collage", shape: "aspect-[329/200] md:aspect-[760/462]" },
  worksheets: { name: "ws-cover-card-2", alt: "The Worksheets overview dashboard", shape: "aspect-[329/200] md:aspect-[760/462]" },
  fs2: { name: "fs-cover", alt: "The top of the Fallen Sword II landing page", shape: "aspect-[329/200] md:aspect-[760/462]" },
  "growth-fund-store": { name: "gf-cover", alt: "An active growth fund in the Titan Chasers store", shape: "aspect-video" },
  reconpass: { name: "rp-cover", alt: "The Recon Pass, with its tiers and rewards", shape: "aspect-[329/200] md:aspect-[760/462]" },
};

export function ViewLink({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-1 text-[14px] leading-5">
      <span className="fo-lime-text">{children}</span>
      <IconChevron className="size-4 text-fo-lime transition-transform duration-200 ease-smooth group-hover:translate-x-0.5" />
    </span>
  );
}

export function NextProject({ after }: { after: Slug }) {
  const slug = PROJECTS[after].next as Slug;
  const { title, blurb } = PROJECTS[slug];
  return (
    <Section>
      <Column>
        <Heading eyebrow="Next project">More work</Heading>
      </Column>
      <Column>
        <Link href={`/work/${slug}`} className="fo-card group flex flex-col gap-6">
          {slug === "battle-pass" ? (
            <Phones panel="next" screens={BATTLE_SCREENS} />
          ) : (
            <Shot {...COVERS[slug]} />
          )}
          <span className="flex flex-col gap-3">
            <span className="flex flex-col gap-1">
              <span className="text-[18px] font-medium leading-7 text-pv-fg">{title}</span>
              <span className="text-[16px] leading-6 text-pv-muted">{blurb}</span>
            </span>
            <ViewLink>View Case Study</ViewLink>
          </span>
        </Link>
      </Column>
    </Section>
  );
}
