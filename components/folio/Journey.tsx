import { Frame } from "./Picture";

export type Stage = {
  stage: string;
  feeling: string;
  happens: string;
  designed: string;
  /** Height of the line at this stage, as the centre of its dot in the design. */
  y: number;
};

const COL = 208;

/** One smooth line through every stage, running on to both edges. Worked out
    in the computer layout's units and then scaled into the phone's. */
function curve(ys: number[], edge: [number, number], x: (n: number) => number, y: (n: number) => number) {
  const pts = [[0, edge[0]], ...ys.map((v, i) => [32.5 + COL * i, v]), [1104, edge[1]]];
  const slope = (i: number) => (pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]);
  const last = pts.length - 1;
  const tangent = (i: number) =>
    i === 0 ? slope(0) : i === last ? slope(last - 1) : (slope(i - 1) + slope(i)) / 2;
  const f = (n: number) => Math.round(n * 100) / 100;
  let d = `M${f(x(pts[0][0]))} ${f(y(pts[0][1]))}`;
  for (let i = 0; i < last; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const t = (x1 - x0) / 3;
    d += `C${f(x(x0 + t))} ${f(y(y0 + tangent(i) * t))} ${f(x(x1 - t))} ${f(y(y1 - tangent(i + 1) * t))} ${f(x(x1))} ${f(y(y1))}`;
  }
  return d;
}

const same = (n: number) => n;
// Phone: dots 72 apart in a 329 wide frame, and the line about three quarters as tall.
const phoneX = (n: number) => (n <= 32.5 ? (n / 32.5) * 20.5 : 20.5 + ((n - 32.5) / COL) * 72);
const phoneY = (n: number) => 32.5 + (n - 44.5) * (80 / 108);

/** When the drawn line reaches a point this far across. Matches .fo-line. */
const arrives = (far: number) =>
  `${Math.round(150 + 1000 * (far < 0.5 ? Math.sqrt(far / 2) : 1 - Math.sqrt((1 - far) / 2)))}ms`;

function Arrow({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 8 9" className={`absolute h-[8.66px] w-[7.5px] ${className}`}>
      <path d="M0 0 8 4.5 0 9Z" fill="#f1fa38" />
    </svg>
  );
}

/** How someone feels from first hearing about the app to relying on it. */
export function Journey({
  id,
  stages,
  edge,
  caption,
}: {
  id: string;
  stages: readonly Stage[];
  /** Height of the line at the left and right edges. */
  edge: [number, number];
  caption: string;
}) {
  const ys = stages.map((s) => s.y);
  return (
    <figure className="flex w-full flex-col gap-6">
      <Frame className="hidden bg-[#161616] xl:block">
        <div className="relative pb-9 pt-[204px]">
          <svg
            aria-hidden
            viewBox="0 0 1104 200"
            className="fo-line absolute left-0 top-0 h-[200px] w-[1104px]"
            fill="none"
          >
            <path d={curve(ys, edge, same, same)} stroke={`url(#${id}-wide)`} strokeWidth="2" />
            <defs>
              <linearGradient id={`${id}-wide`} x1="0" x2="1104" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff" />
                <stop offset="1" stopColor="#f1fa38" />
              </linearGradient>
            </defs>
          </svg>
          {stages.map((s, i) => (
            <div key={s.stage} aria-hidden>
              <span
                className="absolute bottom-9 w-px bg-[#333333]"
                style={{ left: 32 + COL * i, top: s.y }}
              />
              <span
                className="fo-dot absolute size-[11px] rounded-full bg-fo-lime shadow-[0_0_0_4px_#161616]"
                style={{
                  left: 27 + COL * i,
                  top: s.y - 5.5,
                  transitionDelay: arrives((32.5 + COL * i) / 1104),
                }}
              />
              <span
                className="absolute text-[14px] font-medium leading-5 text-pv-fg"
                style={{ left: 48 + COL * i, top: s.y + 13.5 }}
              >
                {s.feeling}
              </span>
            </div>
          ))}
          <ol className="ml-8 grid w-[1040px] grid-flow-col grid-cols-5 grid-rows-[auto_auto] gap-y-7">
            {stages.map((s) => (
              <li key={s.stage} className="contents">
                <div className="flex w-[188px] flex-col gap-1.5 pl-4">
                  <p className="text-[16px] font-medium leading-6 text-pv-fg">{s.stage}</p>
                  <p className="sr-only">Feels {s.feeling.toLowerCase()}.</p>
                  <p className="text-[14px] leading-5 text-pv-muted">{s.happens}</p>
                </div>
                <div className="relative min-h-[60px] w-[188px] pl-4">
                  <span aria-hidden className="fo-marker absolute left-0 top-0 h-[60px] w-px" />
                  <Arrow className="left-px top-[25.67px]" />
                  <p className="text-[14px] leading-5 text-pv-fg">{s.designed}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Frame>

      <Frame className="bg-[#161616] xl:hidden">
        <div className="relative h-[152px]">
          <svg
            aria-hidden
            viewBox="0 0 329 152"
            preserveAspectRatio="none"
            className="fo-line absolute inset-0 size-full"
            fill="none"
          >
            <path
              d={curve(ys, edge, phoneX, phoneY)}
              stroke={`url(#${id}-phone)`}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <defs>
              <linearGradient id={`${id}-phone`} x1="0" x2="329" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff" />
                <stop offset="1" stopColor="#f1fa38" />
              </linearGradient>
            </defs>
          </svg>
          {stages.map((s, i) => (
            <span
              key={s.stage}
              aria-hidden
              className="fo-dot absolute size-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fo-lime shadow-[0_0_0_4px_#161616]"
              style={{
                left: `${((20.5 + 72 * i) / 329) * 100}%`,
                top: phoneY(s.y),
                transitionDelay: arrives((20.5 + 72 * i) / 329),
              }}
            />
          ))}
        </div>
        <ol className="relative ml-5 flex flex-col gap-8 pb-7 pr-5 before:absolute before:bottom-7 before:left-0 before:top-0 before:w-px before:bg-[#333333]">
          {stages.map((s) => (
            <li key={s.stage} className="flex flex-col gap-4 pl-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[16px] font-medium leading-6 text-pv-fg">{s.stage}</p>
                  <p className="text-[14px] font-medium leading-5 text-pv-muted">{s.feeling}</p>
                </div>
                <p className="text-[16px] leading-6 text-pv-muted">{s.happens}</p>
              </div>
              <div className="relative">
                <span aria-hidden className="fo-marker absolute -left-4 top-1/2 h-12 w-px -translate-y-1/2" />
                <Arrow className="-left-[15px] top-1/2 -translate-y-1/2" />
                <p className="text-[16px] leading-6 text-pv-fg">{s.designed}</p>
              </div>
            </li>
          ))}
        </ol>
      </Frame>
      <figcaption className="text-[14px] leading-5 text-pv-muted">{caption}</figcaption>
    </figure>
  );
}
