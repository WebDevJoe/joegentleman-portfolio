"use client";

import { useEffect, useRef, useState } from "react";

export const EMAIL = "joegentlemanux@gmail.com";

const BUTTON =
  "pv-primary pv-stroke pv-stroke-btn relative flex h-[44px] w-[156px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] px-[10px] py-2 text-[16px] font-medium leading-[24px] text-pv-bg shadow-[0_0_0_1px_rgba(13,13,13,0.16),0_2px_4px_0_rgba(0,0,0,0.1)] transition-[transform,box-shadow,background-image] duration-150 ease-smooth hover:-translate-y-px hover:shadow-[0_0_0_1px_rgba(13,13,13,0.16),0_10px_22px_-8px_rgba(241,250,56,0.45)] active:translate-y-0 active:scale-[0.97] active:duration-75";

/** Copies the address rather than firing a mailto. A mailto is a gamble: it
    opens whatever the machine thinks is a mail client, which on a lot of
    desktops is nothing or something unwanted, and the address is lost either
    way. Copying always works and leaves it on the clipboard.
 
    Falls back to mailto if the clipboard is unavailable, which it is on an
    insecure origin and in a few older browsers. The width is fixed so the
    label can change without the button resizing under the cursor. */
export function PvEmailButton({ onDone }: { onDone?: () => void }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
    onDone?.();
  };

  return (
    <button type="button" onClick={copy} className={BUTTON} aria-label={`Copy email address, ${EMAIL}`}>
      <span aria-hidden>{copied ? "Email copied" : "Get in touch"}</span>
      {/* Announced on its own so the label swap is not missed by a screen
          reader, which does not re-read a button it is not focused on. */}
      <span className="sr-only" aria-live="polite">
        {copied ? `${EMAIL} copied to clipboard` : ""}
      </span>
    </button>
  );
}
