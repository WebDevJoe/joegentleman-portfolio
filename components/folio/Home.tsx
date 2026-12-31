import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { PictureName } from "@/lib/pictures";
import { IconDown, IconLock } from "./Icons";
import { LogoTile } from "./Nav";
import { BATTLE_SCREENS, ViewLink } from "./NextProject";
import { Phones, Shot } from "./Picture";
import { Section } from "./Shell";

// Four columns, top to bottom, as they sit in the design.
const LIFE: readonly PictureName[][] = [
  ["me-car", "me-green-kit", "me-temple", "me-red-jacket", "me-brunch", "me-beach-dog"],
  ["me-stadium", "me-bridge-selfie", "me-dog-hug", "me-london", "me-sf-street", "me-fruit"],
  ["me-white-room", "me-graduation", "me-blue-house", "me-red-kit", "me-walk", "me-golden-gate"],
  ["me-team", "me-city-selfie", "me-supercar", "me-harbour", "me-two-dogs"],
];

function Life() {
  return (
    <div
      role="img"
      aria-label="Photos from Joe’s life: football, graduation, travel, food, cars, and the dogs"
      className="fo-life relative -mx-4 h-[395px] overflow-hidden md:mx-0 md:h-[512px] md:min-w-0 md:flex-1"
    >
      <div className="absolute left-1/2 top-0 flex -translate-x-1/2 gap-2.5 md:gap-3">
        {LIFE.map((col, c) => (
          <div
            key={col[0]}
            className={`fo-column ${c % 2 ? "-mt-[18px] md:-mt-6" : "-mt-[81px] md:-mt-[104px]"}`}
            style={{ animationDelay: `${120 + c * 80}ms` }}
          >
            <div
              className={`fo-drift flow-root ${c % 2 ? "fo-drift-slow" : ""}`}
              style={{ "--photos": col.length } as CSSProperties}
            >
              {[...col, ...col].map((name, i) => (
                <Image
                  key={`${name}-${i}`}
                  src={`/portfolio/${name}.webp`}
                  width={148}
                  height={148}
                  alt=""
                  quality={90}
                  priority={i < 4}
                  className="mb-2.5 block size-[116px] max-w-none rounded-[18px] object-cover md:mb-3 md:size-[148px] md:rounded-[23px]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Each letter climbs out from under its line in lime, and turns white as it
    lands. Screen readers get the plain sentence instead. */
function Letters({ words }: { words: readonly string[] }) {
  let n = 0;
  return (
    <span aria-hidden>
      {words.map((word, w) => (
        <Fragment key={word}>
          {w > 0 && " "}
          <span className="fo-word">
            {[...word].map((letter, i) => (
              <span key={i} className="fo-letter" style={{ animationDelay: `${n++ * 45}ms` }}>
                {letter}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="flex flex-col gap-10 px-4 pt-12 md:flex-row md:items-center md:gap-8 md:px-10 md:pb-[72px] md:pt-[88px] xl:gap-12 xl:px-12">
      <div className="flex flex-col items-start gap-10 md:w-[400px] md:shrink-0 xl:w-[428px]">
        <div className="flex flex-col gap-5">
          <div className="fo-rise md:hidden">
            <LogoTile size={48} />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2 md:gap-3">
              <h1
                aria-label="Hey, I’m Joe."
                className="text-[46px] font-medium leading-[50px] tracking-[-0.03em] text-pv-fg md:text-[64px] md:leading-[70px] xl:text-[72px] xl:leading-[76px]"
              >
                <Letters words={["Hey,", "I’m", "Joe."]} />
              </h1>
              <p className="fo-rise max-w-[280px] text-[16px] [animation-delay:380ms] leading-6 text-pv-muted md:max-w-[360px] md:text-[18px] md:leading-7">
                A product designer based in the north east of Scotland.
              </p>
            </div>
            <p className="fo-rise flex items-center gap-1.5 pt-2 [animation-delay:450ms] text-[14px] leading-5 text-pv-muted">
              Currently @
              <Image src="/portfolio/hunted-cow.webp" width={24} height={24} alt="" unoptimized />
              <span className="text-pv-fg">Hunted Cow Studios</span>
            </p>
          </div>
        </div>
        <div className="fo-rise [animation-delay:520ms]">
          <a
            href="#work"
            className="group fo-face fo-face-grey fo-press flex h-[42px] items-center gap-3 rounded-[10px] px-3 md:h-[34px] text-[14px] font-medium leading-none tracking-[-0.02em]"
          >
            See my work
            <IconDown className="size-[14px] transition-transform duration-200 ease-smooth group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
      <Life />
    </section>
  );
}

function Card({
  picture,
  alt,
  media,
  wide = false,
  title,
  text,
  href,
  action,
}: {
  picture?: PictureName;
  alt?: string;
  /** Shown in place of the picture. */
  media?: ReactNode;
  /** Takes the whole row on a computer. */
  wide?: boolean;
  title: string;
  text: string;
  href?: string;
  action: ReactNode;
}) {
  const inside = (
    <>
      {media}
      {picture && (
        <Shot
          name={picture}
          alt={alt ?? ""}
          width={wide ? "full" : "half"}
          shape={`aspect-[329/200] object-left-top ${wide ? "md:aspect-[1104/560]" : "md:aspect-[540/328]"}`}
        />
      )}
      <span className="flex flex-col gap-3">
        <span className="flex flex-col gap-1">
          <h3 className="text-[18px] font-medium leading-7 text-pv-fg">{title}</h3>
          <span className="text-[16px] leading-6 text-pv-muted">{text}</span>
        </span>
        {action}
      </span>
    </>
  );
  return href ? (
    <Link href={href} className={`fo-card group flex flex-col gap-6 ${wide ? "md:col-span-2" : ""}`}>
      {inside}
    </Link>
  ) : (
    <div className="flex flex-col gap-6">{inside}</div>
  );
}

export function Work() {
  return (
    <Section id="work">
      <div className="flex flex-col gap-2">
        <h2 className="fo-grad-text text-[30px] font-medium leading-9 md:text-[40px] md:leading-[48px]">
          My Work
        </h2>
        <p className="text-[16px] leading-6 text-pv-muted">
          Selected case studies across product, web, and game UI.
        </p>
      </div>
      <div className="fo-pair grid gap-12 md:grid-cols-2 md:gap-x-6 md:gap-y-16">
        <Card
          picture="squodge-cover"
          alt="Squodge logos, photos and layouts in one collage"
          title="Squodge"
          text="An exploration of a brand identity for an online learning platform."
          href="/work/squodge"
          action={<ViewLink>View</ViewLink>}
        />
        <Card
          picture="ws-cover-card-2"
          alt="The Worksheets overview dashboard, with hours by day and a payroll countdown"
          title="Worksheets"
          text="A time and attendance tool for staff working across multiple sites."
          href="/work/worksheets"
          action={<ViewLink>View Case Study</ViewLink>}
        />
        <Card
          picture="synergy-cover"
          alt="The Synergy home page, headed Your money, in sync"
          title="Synergy"
          text="A money app that brings your pensions, ISAs and savings together."
          action={
            <span className="flex items-center gap-1 text-[14px] leading-5 text-[#828282]">
              Coming Soon
              <IconLock className="size-4" />
            </span>
          }
        />
        <Card
          picture="gf-cover"
          alt="An active growth fund, with rewards ready to claim"
          title="Growth Funds"
          text="A paid progression track for Godzilla x Kong: Titan Chasers and Operation New Earth."
          href="/work/growth-fund-store"
          action={<ViewLink>View Case Study</ViewLink>}
        />
        <Card
          picture="rp-cover"
          alt="The Recon Pass, with its tiers and rewards"
          title="Recon Pass"
          text="The first battle pass for Operation: New Earth."
          href="/work/reconpass"
          action={<ViewLink>View Case Study</ViewLink>}
        />
        <Card
          media={<Phones panel="card" screens={BATTLE_SCREENS} />}
          title="Battle Pass"
          text="The first battle pass for Warhammer: Chaos & Conquest, a mobile strategy game."
          href="/work/battle-pass"
          action={<ViewLink>View Case Study</ViewLink>}
        />
        <Card
          picture="fs-cover"
          alt="The top of the Fallen Sword II landing page"
          wide
          title="Fallen Sword II"
          text="The pre-launch landing page for the sequel to a long running browser RPG."
          href="/work/fs2"
          action={<ViewLink>View Case Study</ViewLink>}
        />
      </div>
    </Section>
  );
}
