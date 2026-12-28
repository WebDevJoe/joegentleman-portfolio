/** The most the grid ever shows, on a wide screen. Smaller screens show fewer,
    and the rest fall outside the section. The counts are set in globals.css. */
const COLUMNS = 30;
const ROWS = 12;

/** The same scattered number for the same square every time, from 0 to 99. */
const scatter = (x: number, y: number, salt: number) => {
  let h = Math.imul(x + 101, 374761393) ^ Math.imul(y + 53, 668265263) ^ Math.imul(salt + 7, 974634557);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) % 100;
};

/** Which squares light up. Those right behind the words are left out. */
const LIT = Array.from({ length: COLUMNS * ROWS }, (_, i) => ({
  x: i % COLUMNS,
  y: Math.floor(i / COLUMNS),
})).filter(({ x, y }) => scatter(x, y, 0) < 30 && !(x >= 9 && x <= 20 && y >= 3 && y <= 7));

const at = (n: number) => `calc(var(--tile) * ${n})`;

export function Tiles() {
  return (
    <div aria-hidden className="fo-tiles pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: COLUMNS - 1 }, (_, i) => (
        <i key={`column ${i}`} className="inset-y-0 w-px" style={{ left: at(i + 1) }} />
      ))}
      {Array.from({ length: ROWS - 1 }, (_, i) => (
        <i key={`row ${i}`} className="inset-x-0 h-px" style={{ top: at(i + 1) }} />
      ))}
      {LIT.map(({ x, y }) => (
        <span
          key={`${x} ${y}`}
          className={`fo-tile ${scatter(x, y, 1) < 16 ? "bg-fo-lime" : "bg-white"}`}
          style={{
            left: at(x),
            top: at(y),
            // Each one is part way through its own pulse, so as some fade
            // others are always lighting up.
            animationDelay: `${-scatter(x, y, 2) / 20}s`,
            animationDuration: `${3.2 + scatter(x, y, 3) / 60}s`,
          }}
        />
      ))}
    </div>
  );
}
