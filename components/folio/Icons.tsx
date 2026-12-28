// Paths as exported from Figma. Colour comes from the text around them.
type P = { className?: string };

export function IconMail({ className = "" }: P) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
      <path
        d="M12.833 4.083 7.601 7.408a1.13 1.13 0 0 1-1.202 0L1.167 4.083m1.166-1.75h9.334c.644 0 1.166.523 1.166 1.167v7c0 .644-.522 1.167-1.166 1.167H2.333A1.167 1.167 0 0 1 1.167 10.5v-7c0-.644.522-1.167 1.166-1.167Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconDown({ className = "" }: P) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
      <path
        d="M7 2.917v8.166M2.917 7 7 11.083 11.083 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconLock({ className = "" }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M4.667 7.333V4.667a3.333 3.333 0 0 1 6.666 0v2.666m-8 0h9.334c.736 0 1.333.597 1.333 1.334v4.666c0 .737-.597 1.334-1.333 1.334H3.333A1.333 1.333 0 0 1 2 13.333V8.667c0-.737.597-1.334 1.333-1.334Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconChevron({ className = "" }: P) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path
        d="M6.75 13.5 11.25 9l-4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
