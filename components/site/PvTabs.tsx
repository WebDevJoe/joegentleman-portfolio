"use client";

/** Segmented control, from Figma node 85:13472 (Atlas): a #262626 track with
    3px padding and a 10px radius, items 24px tall at 6px/2px with an 8px
    radius, label Geist Medium 14/20. Resting labels sit at 60%; the selected
    one takes a 5% white fill, a 15% white hairline and the design's small
    shadow, and comes up to full strength.
 
    No icons. The kit pairs every item with one, but nothing in Joe's icon set
    means "product" or "game UI", and a borrowed glyph would be the only icon
    on the site that is not his. */
export function PvTabs<T extends string>({
  tabs,
  active,
  onChange,
  label,
}: {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
  label: string;
}) {
  const move = (dir: 1 | -1) => {
    const i = tabs.findIndex((t) => t.id === active);
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    onChange(next.id);
    requestAnimationFrame(() => document.getElementById(`tab-${next.id}`)?.focus());
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex items-center gap-0 rounded-[10px] bg-[#262626] p-[3px]"
    >
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            aria-selected={on}
            aria-controls={`panel-${t.id}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
            }}
            className={`flex h-6 shrink-0 cursor-pointer items-center justify-center rounded-[8px] px-1.5 py-0.5 text-[14px] font-medium leading-[20px] text-pv-fg transition-[background-color,border-color,opacity] duration-150 ease-smooth ${
              on
                ? "border border-white/15 bg-white/5 opacity-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]"
                : "border border-transparent opacity-60 hover:opacity-90"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
