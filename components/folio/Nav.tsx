"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EMAIL } from "@/lib/contact";
import { IconJ } from "@/components/site/PvIcons";
import { EmailButton, useCopyEmail } from "./EmailButton";
import { Socials } from "./Socials";

/** The J with every edge moved onto a whole pixel, by half a pixel at most. An
    ordinary screen blurs the edges that fall between two pixels, so it gets
    these. Sharper screens show the logo exactly as it was drawn. */
const FITTED = {
  32: "M19 17L14 22H9V17H14V12H17V7H14V2H19V17ZM9 17H4V12H9V17ZM14 12H9V7H14V12Z",
  48: "M29 26L21 34H13V26H21V18H25V10H21V2H29V26ZM13 26H5V18H13V26ZM21 18H13V10H21V18Z",
} as const;

export function LogoTile({ size }: { size: 32 | 48 }) {
  const big = size === 48;
  return (
    <span
      className={`fo-ring block shrink-0 bg-[#0a0a0a] ${big ? "size-12 rounded-[13px] !p-[3px]" : "size-8 rounded-[8.67px]"}`}
    >
      <span
        className={`fo-face fo-face-lime grid size-full place-items-center ${big ? "rounded-[10px]" : "rounded-[6.67px]"}`}
      >
        <IconJ className={`fo-j-exact ${big ? "size-9" : "size-6"}`} />
        <svg
          viewBox={big ? "0 0 36 36" : "0 0 24 24"}
          fill="currentColor"
          aria-hidden
          className={`fo-j-fitted ${big ? "size-9" : "size-6"}`}
        >
          <path d={FITTED[size]} />
        </svg>
      </span>
    </span>
  );
}

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

/** Computer: one floating bar with everything in it. Phone: a small pill with
    the page's name that opens the menu. */
export function Nav({ page }: { page: string }) {
  const pathname = usePathname();
  const active = pathname === "/" ? "Home" : "Work";
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopyEmail();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const link = (l: (typeof LINKS)[number], className: string) =>
    l.label === "Resume" ? (
      <a
        key={l.label}
        href={l.href}
        target="_blank"
        rel="noopener"
        className={className}
        onClick={() => setOpen(false)}
      >
        {l.label}
      </a>
    ) : (
      <Link
        key={l.label}
        href={l.href}
        aria-current={l.label === "Home" && active === "Home" ? "page" : undefined}
        className={className}
        onClick={() => setOpen(false)}
      >
        {l.label}
      </Link>
    );

  return (
    <header>
      <div className="fixed inset-x-0 top-6 z-50 hidden px-6 md:block">
        <div className="fo-bar mx-auto grid h-12 w-full max-w-[1104px] grid-cols-[auto_auto_auto] items-center justify-between rounded-full lg:grid-cols-[1fr_auto_1fr] lg:justify-normal pl-6 pr-[7px]">
          <Link href="/" className="flex w-fit items-center gap-1.5 rounded-[8px]">
            <LogoTile size={32} />
            <span className="text-[14px] font-medium leading-6 tracking-[-0.21px] text-pv-fg">
              Joe Gentleman
            </span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-5 lg:gap-8">
            {LINKS.map((l) =>
              link(
                l,
                `text-[14px] font-medium leading-6 tracking-[-0.21px] transition-colors duration-200 hover:text-pv-fg ${
                  l.label === active ? "text-pv-fg" : "text-pv-muted"
                }`,
              ),
            )}
          </nav>
          <div className="flex items-center justify-end gap-4 lg:gap-6">
            <Socials size="small" />
            <EmailButton shape="nav" />
          </div>
        </div>
      </div>

      <div
        ref={root}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 px-4 md:hidden"
      >
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen((v) => !v)}
          className="fo-pill fo-press fo-tap pointer-events-auto flex h-10 cursor-pointer items-center gap-2 rounded-[32px] pl-4 pr-[18px] text-[14px] font-medium leading-6 tracking-[-0.21px] text-pv-fg"
        >
          <span aria-hidden className="relative block size-5">
            <span
              className={`absolute left-[5px] top-[9px] h-0.5 w-2.5 rounded-[1px] bg-current transition-transform duration-200 ease-smooth ${
                open ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute left-[5px] top-[9px] h-0.5 w-2.5 rounded-[1px] bg-current transition-transform duration-200 ease-smooth ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </span>
          <span className="sr-only">Menu, </span>
          {page}
        </button>

        <div
          id="phone-menu"
          data-open={open}
          inert={!open}
          className={`fo-menu flex w-full max-w-[420px] flex-col gap-4 rounded-[12px] bg-[#1c1c1c] p-4 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)] ${
            open ? "pointer-events-auto" : ""
          }`}
        >
          <nav aria-label="Main" className="flex flex-col">
            {LINKS.map((l) =>
              link(l, "py-1 text-[14px] font-medium leading-6 tracking-[-0.21px] text-pv-fg"),
            )}
          </nav>
          <div aria-hidden className="h-px w-full bg-white/10" />
          <button
            type="button"
            onClick={copy}
            className="fo-tap flex cursor-pointer items-center justify-between text-[13px] leading-5 text-pv-muted"
          >
            <span>Send an email</span>
            <span aria-live="polite">
              <span key={String(copied)} className="fo-appear inline-block">
                {copied ? "Email copied" : EMAIL}
              </span>
            </span>
          </button>
          <Socials size="large" />
        </div>
      </div>
    </header>
  );
}
