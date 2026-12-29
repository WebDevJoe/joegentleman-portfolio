import { EmailButton } from "./EmailButton";
import { Socials } from "./Socials";
import { Tiles } from "./Tiles";

export function Cta() {
  return (
    <section className="fo-grid-box">
      <div className="fo-grid relative flex flex-col items-center justify-center gap-8 px-4 py-6">
        <Tiles />
        <div data-reveal className="relative flex w-full flex-col items-center gap-3 text-center md:gap-4">
          <p className="fo-chip fo-pill relative flex h-6 items-center gap-2 rounded-[32px] px-4 text-[14px] leading-none text-pv-fg">
            <span aria-hidden className="pv-dot-pulse relative block size-4 rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/cta-dot.svg" alt="" className="relative size-full" />
            </span>
            Available for projects
            <span aria-hidden className="fo-orbit" />
          </p>
          <h2 className="text-pv-fg text-[36px] font-medium leading-10 md:text-[56px] md:leading-[64px]">
            Like what you see?
            <br />
            Let’s talk.
          </h2>
          <p className="text-balance text-[16px] leading-6 text-pv-muted">
            I’m looking for a product design role, <br className="md:hidden" />
            and I’m open to freelance too.
            <br />
            I’ll reply within 48 hours.
          </p>
        </div>
        <div data-reveal className="relative" style={{ transitionDelay: "80ms" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/portfolio/hand-arrow.svg"
            alt=""
            className="fo-arrow absolute -left-[36px] -top-[35px] h-[27.4px] w-[67.3px] max-w-none origin-top-left [transform:matrix(-0.866,0.5,0.5,0.866,0,0)]"
          />
          <EmailButton shape="cta" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-[22px] px-4 pb-[52px] pt-10 md:pb-[68px] md:pt-14">
      <Socials size="large" />
      <p className="text-[14px] leading-5 text-pv-muted">© 2026 Joe Gentleman</p>
    </footer>
  );
}
