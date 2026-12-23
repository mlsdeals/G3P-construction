import { useId } from "react";

// Dusk elevations drawn in code. There is no project photography in the repo
// yet, so each project gets its own illustration. These are NOT likenesses of
// the actual homes; keep the "Illustration" caption wherever one is shown large.

type Roof = "flat" | "gable" | "hip" | "shed";
type Mass = { x: number; w: number; h: number; roof: Roof; rise?: number; tone?: 0 | 1 | 2 };
type Glass = { x: number; y: number; w: number; h: number; cols?: number; rows?: number; dim?: boolean };
type Scene = {
  glow: number;
  masses: Mass[];
  glass: Glass[];
  garage?: { x: number; w: number };
  palms?: { x: number; h: number }[];
  cypress?: { x: number; h: number }[];
};

const GROUND = 340;
const TONES = ["#15171A", "#1C1F23", "#0F1113"];

// Heights and y values are measured up from the ground line.
const scenes: Record<string, Scene> = {
  "morning-grove": {
    glow: 300,
    masses: [
      { x: 430, w: 170, h: 88, roof: "flat", tone: 2 },
      { x: 220, w: 230, h: 172, roof: "flat", tone: 0 },
      { x: 330, w: 150, h: 128, roof: "flat", tone: 1 },
    ],
    glass: [
      { x: 240, y: 152, w: 74, h: 52, cols: 2 },
      { x: 350, y: 108, w: 110, h: 96, cols: 3 },
      { x: 240, y: 74, w: 62, h: 74, cols: 2, dim: true },
      { x: 496, y: 66, w: 88, h: 52, cols: 4 },
    ],
    palms: [{ x: 176, h: 176 }, { x: 640, h: 132 }],
  },
  "alcova-ridge": {
    glow: 520,
    masses: [
      { x: 190, w: 190, h: 104, roof: "gable", rise: 62, tone: 0 },
      { x: 420, w: 190, h: 104, roof: "gable", rise: 62, tone: 0 },
      { x: 340, w: 124, h: 92, roof: "flat", tone: 1 },
    ],
    glass: [
      { x: 246, y: 138, w: 78, h: 118, cols: 2, rows: 3 },
      { x: 352, y: 76, w: 100, h: 76, cols: 4 },
      { x: 480, y: 78, w: 72, h: 46, cols: 2, dim: true },
    ],
    cypress: [{ x: 160, h: 122 }, { x: 640, h: 142 }, { x: 664, h: 104 }],
  },
  "satin-mist": {
    glow: 400,
    masses: [
      { x: 180, w: 440, h: 96, roof: "hip", rise: 58, tone: 0 },
      { x: 326, w: 136, h: 108, roof: "gable", rise: 58, tone: 1 },
    ],
    glass: [
      { x: 206, y: 74, w: 92, h: 48, cols: 3 },
      { x: 368, y: 88, w: 52, h: 88, cols: 2 },
      { x: 490, y: 74, w: 98, h: 48, cols: 3 },
    ],
    palms: [{ x: 640, h: 190 }, { x: 668, h: 150 }],
    cypress: [{ x: 156, h: 78 }],
  },
  "sienna-vista": {
    glow: 250,
    masses: [
      { x: 210, w: 210, h: 152, roof: "shed", rise: 52, tone: 0 },
      { x: 400, w: 210, h: 100, roof: "flat", tone: 1 },
    ],
    glass: [
      { x: 232, y: 146, w: 150, h: 46, cols: 4 },
      { x: 232, y: 80, w: 80, h: 80, cols: 2 },
    ],
    garage: { x: 446, w: 134 },
    palms: [{ x: 172, h: 154 }],
    cypress: [{ x: 640, h: 98 }],
  },
  "hanging-rock": {
    glow: 560,
    masses: [
      { x: 270, w: 260, h: 176, roof: "hip", rise: 52, tone: 0 },
      { x: 184, w: 176, h: 92, roof: "hip", rise: 36, tone: 1 },
      { x: 470, w: 140, h: 84, roof: "flat", tone: 2 },
    ],
    glass: [
      { x: 384, y: 160, w: 52, h: 48, cols: 2 },
      { x: 456, y: 160, w: 52, h: 48, cols: 2, dim: true },
      { x: 384, y: 82, w: 62, h: 82, cols: 2 },
      { x: 490, y: 62, w: 100, h: 62, cols: 4 },
    ],
    garage: { x: 208, w: 126 },
    cypress: [{ x: 640, h: 128 }],
  },
  "camden-hills": {
    glow: 360,
    masses: [
      { x: 300, w: 290, h: 122, roof: "shed", rise: 66, tone: 0 },
      { x: 200, w: 150, h: 84, roof: "flat", tone: 1 },
    ],
    glass: [
      { x: 374, y: 112, w: 190, h: 112, cols: 5, rows: 2 },
      { x: 222, y: 62, w: 104, h: 34, cols: 3, dim: true },
    ],
    palms: [{ x: 172, h: 124 }, { x: 626, h: 200 }],
  },
  "snow-creek": {
    glow: 450,
    masses: [
      { x: 196, w: 150, h: 168, roof: "gable", rise: 60, tone: 0 },
      { x: 330, w: 280, h: 104, roof: "gable", rise: 48, tone: 1 },
    ],
    glass: [
      { x: 240, y: 154, w: 62, h: 58, cols: 2, rows: 2 },
      { x: 232, y: 68, w: 78, h: 68, cols: 2, dim: true },
      { x: 362, y: 82, w: 52, h: 82, cols: 1 },
    ],
    garage: { x: 444, w: 138 },
    cypress: [{ x: 164, h: 134 }, { x: 640, h: 84 }],
  },
  "altura-vista": {
    glow: 320,
    masses: [
      { x: 250, w: 340, h: 94, roof: "flat", tone: 2 },
      { x: 200, w: 270, h: 186, roof: "flat", tone: 0 },
      { x: 440, w: 170, h: 60, roof: "flat", tone: 1 },
    ],
    glass: [
      { x: 218, y: 170, w: 234, h: 60, cols: 5 },
      { x: 218, y: 88, w: 146, h: 88, cols: 3 },
      { x: 384, y: 88, w: 46, h: 88, cols: 1, dim: true },
      { x: 476, y: 46, w: 116, h: 32, cols: 4 },
    ],
    palms: [{ x: 642, h: 168 }],
  },
};

function roofPath({ x, w, h, roof, rise = 40 }: Mass) {
  const top = GROUND - h;
  const o = 14; // eave overhang
  switch (roof) {
    case "gable":
      return `M${x - o} ${top + 4} L${x + w / 2} ${top - rise} L${x + w + o} ${top + 4} Z`;
    case "hip":
      return `M${x - o} ${top + 2} L${x + w * 0.24} ${top - rise} H${x + w * 0.76} L${x + w + o} ${top + 2} Z`;
    case "shed":
      return `M${x - o} ${top - rise} L${x + w + o} ${top - 6} V${top + 2} H${x} V${top - rise + 14} L${x - o} ${top - rise + 9} Z`;
    default:
      return `M${x - 10} ${top - 7} H${x + w + 10} V${top} H${x - 10} Z`;
  }
}

function Palm({ x, h }: { x: number; h: number }) {
  const top = GROUND - h;
  const fronds = [[-40, 12], [-34, -10], [-16, -24], [8, -26], [28, -16], [40, 6], [30, 24], [-26, 28]];
  return (
    <g stroke="#2B2E33" fill="none" strokeLinecap="round">
      <path d={`M${x} ${GROUND} Q${x + 7} ${GROUND - h / 2} ${x} ${top}`} strokeWidth="4" />
      {fronds.map(([dx, dy]) => (
        <path key={dx} d={`M${x} ${top} Q${x + dx * 0.55} ${top + dy - 12} ${x + dx} ${top + dy + 6}`} strokeWidth="2.5" />
      ))}
    </g>
  );
}

export default function ProjectArt({ slug, className = "" }: { slug: string; className?: string }) {
  // Several drawings can share a page, so gradient ids must be unique.
  const id = useId().replace(/:/g, "");
  const scene = scenes[slug] ?? scenes["morning-grove"];
  const url = (name: string) => `url(#${id}${name})`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08090A" />
          <stop offset="0.7" stopColor="#1A1B1D" />
          <stop offset="1" stopColor="#2C261C" />
        </linearGradient>
        <radialGradient id={`${id}sun`}>
          <stop offset="0" stopColor="#E6CC8F" stopOpacity="0.68" />
          <stop offset="0.45" stopColor="#C8A56A" stopOpacity="0.24" />
          <stop offset="1" stopColor="#C8A56A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}lit`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E3B4" />
          <stop offset="0.55" stopColor="#D9B679" />
          <stop offset="1" stopColor="#8F6C38" />
        </linearGradient>
        <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A0B0C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill={url("sky")} />
      <ellipse cx={scene.glow} cy={GROUND - 20} rx="360" ry="210" fill={url("sun")} />

      {/* Distant ridgeline */}
      <path
        d="M0 292 L70 262 L120 274 L196 226 L262 262 L330 238 L402 270 L488 220 L560 258 L628 232 L706 268 L800 240 V340 H0 Z"
        fill="#101113"
        stroke="#E6CC8F"
        strokeOpacity="0.16"
        transform={`translate(${(scene.glow - 400) * -0.12} 0) scale(1.06 1)`}
      />

      <g id={`${id}house`}>
        {scene.cypress?.map(({ x, h }) => (
          <path
            key={x}
            d={`M${x} ${GROUND} C${x - 15} ${GROUND - h * 0.3} ${x - 9} ${GROUND - h * 0.8} ${x} ${GROUND - h} C${x + 9} ${GROUND - h * 0.8} ${x + 15} ${GROUND - h * 0.3} ${x} ${GROUND} Z`}
            fill="#0C0E0E"
            stroke="#2B2E33"
          />
        ))}
        {scene.palms?.map((palm) => <Palm key={palm.x} {...palm} />)}

        {scene.masses.map((mass) => (
          <g key={`${mass.x}-${mass.h}`}>
            <rect
              x={mass.x}
              y={GROUND - mass.h}
              width={mass.w}
              height={mass.h}
              fill={TONES[mass.tone ?? 0]}
              stroke="#F4F5F6"
              strokeOpacity="0.13"
            />
            <path d={roofPath(mass)} fill="#0A0B0C" stroke="#E6CC8F" strokeOpacity="0.6" strokeLinejoin="round" />
          </g>
        ))}

        {scene.glass.map(({ x, y, w, h, cols = 1, rows = 1, dim }) => {
          const top = GROUND - y;
          return (
            <g key={`${x}-${y}`}>
              {!dim && <ellipse cx={x + w / 2} cy={top + h / 2} rx={w} ry={h} fill={url("sun")} />}
              <rect x={x} y={top} width={w} height={h} fill={url("lit")} opacity={dim ? 0.3 : 1} />
              <g stroke="#0A0B0C" strokeWidth="2">
                {Array.from({ length: cols - 1 }, (_, i) => (
                  <line key={i} x1={x + (w / cols) * (i + 1)} x2={x + (w / cols) * (i + 1)} y1={top} y2={top + h} />
                ))}
                {Array.from({ length: rows - 1 }, (_, i) => (
                  <line key={i} y1={top + (h / rows) * (i + 1)} y2={top + (h / rows) * (i + 1)} x1={x} x2={x + w} />
                ))}
              </g>
            </g>
          );
        })}

        {scene.garage && (
          <g>
            <rect x={scene.garage.x} y={GROUND - 66} width={scene.garage.w} height="66" fill="#0C0D0F" stroke="#C8A56A" strokeOpacity="0.45" />
            {[13, 26, 39, 52].map((dy) => (
              <line
                key={dy}
                x1={scene.garage!.x}
                x2={scene.garage!.x + scene.garage!.w}
                y1={GROUND - dy}
                y2={GROUND - dy}
                stroke="#F4F5F6"
                strokeOpacity="0.1"
              />
            ))}
            <rect x={scene.garage.x} y={GROUND - 70} width={scene.garage.w} height="3" fill="#E6CC8F" />
          </g>
        )}
      </g>

      {/* Mirror of the house in the dark foreground */}
      <rect y={GROUND} width="800" height={500 - GROUND} fill="#0B0C0D" />
      <use href={`#${id}house`} transform={`matrix(1 0 0 -1 0 ${GROUND * 2})`} opacity="0.32" />
      <rect y={GROUND} width="800" height={500 - GROUND} fill={url("floor")} />
      <line x1="0" x2="800" y1={GROUND} y2={GROUND} stroke="#C8A56A" strokeOpacity="0.5" />
    </svg>
  );
}
