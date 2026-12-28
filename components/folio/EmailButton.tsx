"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/lib/contact";
import { IconMail } from "./Icons";

/** Copies the address, because a mailto opens nothing on many computers. It
    falls back to a mailto where the clipboard isn't available. */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return { copied, copy };
}

const SHAPES = {
  // Floating bar on a computer.
  nav: {
    ring: "h-[34px] w-[123px] rounded-[17px]",
    face: "rounded-[16px] fo-face-lime",
    mail: "text-[#0a0a0a]",
  },
  // End of every page: 42 tall on a phone, 34 on a computer.
  cta: {
    ring: "h-[42px] w-[127px] rounded-[10px] md:h-[34px] md:w-[123px]",
    face: "rounded-[8px] fo-face-lime",
    mail: "text-[#0a0a0a]",
  },
  // Phone hero.
  hero: {
    ring: "h-[42px] w-[129px] rounded-[10px] !p-0 before:hidden",
    face: "rounded-[10px] fo-face-grey",
    mail: "",
  },
} as const;

export function EmailButton({ shape, className = "" }: { shape: keyof typeof SHAPES; className?: string }) {
  const { copied, copy } = useCopyEmail();
  const s = SHAPES[shape];
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Get in touch, copies ${EMAIL}`}
      className={`fo-ring fo-press fo-tap block shrink-0 cursor-pointer ${s.ring} ${className}`}
    >
      <span
        aria-hidden
        className={`fo-face grid size-full place-items-center whitespace-nowrap text-[14px] font-medium leading-none tracking-[-0.02em] ${s.face}`}
      >
        <span data-on={!copied} className="fo-swap flex items-center gap-1.5">
          Get in touch
          <IconMail className={`size-[14px] ${s.mail}`} />
        </span>
        <span data-on={copied} className="fo-swap">
          Email copied
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${EMAIL} copied` : ""}
      </span>
    </button>
  );
}
