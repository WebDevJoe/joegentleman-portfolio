import { SOCIALS } from "@/lib/contact";

export function Socials({ size }: { size: "small" | "large" }) {
  return (
    <ul className="flex items-center gap-4">
      {SOCIALS.map((s) => (
        <li key={s.name} className="flex">
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.name} (opens in a new tab)`}
            className={`fo-social fo-tap block text-pv-muted hover:text-pv-fg ${
              size === "small" ? "size-5" : "size-6"
            }`}
          >
            <span
              aria-hidden
              className="pv-social"
              style={{ maskImage: `url("${s.icon}")`, WebkitMaskImage: `url("${s.icon}")` }}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
