import * as icons from "simple-icons";
import type { ReactNode } from "react";

// Each project gets its own small illustration of what it does, on a tinted
// background, with the logos of its main tools in the corner.

type Art = { bg: string; tint: string; logos: { path: string; title: string }[]; draw: ReactNode };

const P = "#ff3d73"; // accent
const M = "#5eead4"; // mint highlight
const W = "#fafafa";
const D = "#a1a1aa";

const arts: Record<string, Art> = {
  docassist: {
    bg: "#1a1020",
    tint: "#ff3d7322",
    logos: [icons.siPython, icons.siFastapi, icons.siPostgresql, icons.siGooglegemini],
    draw: (
      <g>
        {/* a document with highlighted lines and a citation chip */}
        <rect x="150" y="22" width="100" height="124" rx="8" fill="#26222e" stroke="#3f3a4a" />
        <path d="M220 22v22h30" fill="#3f3a4a" />
        {[48, 62, 76, 104, 118].map((y, i) => (
          <rect key={y} x="164" y={y} width={i % 2 ? 56 : 72} height="6" rx="3" fill="#4a4456" />
        ))}
        <rect x="160" y="86" width="80" height="12" rx="3" fill={`${P}55`} />
        <rect x="164" y="89" width="66" height="6" rx="3" fill={P} />
        <rect x="262" y="78" width="96" height="28" rx="14" fill="#11241f" stroke={M} strokeOpacity=".5" />
        <text x="310" y="96" textAnchor="middle" fontSize="12" fontWeight="600" fill={M}>
          page 2 ✓
        </text>
        <path d="M240 92h22" stroke={M} strokeWidth="2" strokeDasharray="3 3" />
      </g>
    ),
  },
  crisisiq: {
    bg: "#0f1a1f",
    tint: "#5eead422",
    logos: [icons.siCrewai, icons.siFastapi, icons.siReact],
    draw: (
      <g>
        {/* a map with incident pins and agents linked to them */}
        <path d="M70 120 C120 70 170 140 230 90 S330 60 360 100" stroke="#24414a" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M90 50 L330 140" stroke="#1d3138" strokeWidth="8" />
        {[
          [140, 92, P],
          [235, 70, "#fbbf24"],
          [300, 116, P],
        ].map(([x, y, c]) => (
          <g key={`${x}`}>
            <circle cx={x as number} cy={y as number} r="16" fill={`${c}33`} />
            <path d={`M${x} ${(y as number) + 10} l-8 -14 a9 9 0 1 1 16 0 z`} fill={c as string} />
            <circle cx={x as number} cy={(y as number) - 6} r="3" fill="#0f1a1f" />
          </g>
        ))}
        {[80, 360].map((x) => (
          <circle key={x} cx={x} cy="40" r="9" fill="#11241f" stroke={M} />
        ))}
        <path d="M89 40 L131 84 M351 40 L308 108" stroke={M} strokeOpacity=".6" strokeDasharray="4 4" />
      </g>
    ),
  },
  compintel: {
    bg: "#14121f",
    tint: "#a78bfa22",
    logos: [icons.siNextdotjs, icons.siSupabase, icons.siNodedotjs],
    draw: (
      <g>
        {/* a dashboard: rising bars, a trend line and a small AI spark */}
        <rect x="110" y="28" width="220" height="112" rx="10" fill="#1f1c2c" stroke="#35304a" />
        {[46, 70, 58, 92, 80, 104].map((h, i) => (
          <rect key={i} x={130 + i * 30} y={128 - h} width="18" height={h} rx="3" fill={i === 5 ? P : "#4b4566"} />
        ))}
        <path d="M139 96 L169 74 L199 84 L229 52 L259 62 L289 34" stroke={M} strokeWidth="2.5" fill="none" />
        <path d="M352 40l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#a78bfa" />
      </g>
    ),
  },
  "job-search-automation": {
    bg: "#1f1214",
    tint: "#fb718522",
    logos: [icons.siN8n, icons.siNodedotjs],
    draw: (
      <g>
        {/* a workflow: collect, classify, sorted list */}
        {[
          [80, "Collect"],
          [190, "AI sort"],
          [300, "Matches"],
        ].map(([x, label], i) => (
          <g key={label as string}>
            <rect x={x as number} y="62" width="76" height="44" rx="10" fill={i === 1 ? P : "#2a1d20"} stroke={i === 1 ? P : "#45302f"} />
            <text x={(x as number) + 38} y="89" textAnchor="middle" fontSize="12" fontWeight="600" fill={i === 1 ? "#0b0b0f" : W}>
              {label}
            </text>
          </g>
        ))}
        <path d="M156 84h32 M266 84h32" stroke={D} strokeWidth="2" />
        <path d="M184 79l6 5-6 5 M294 79l6 5-6 5" stroke={D} strokeWidth="2" fill="none" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x="306" y={118 + i * 10} width={64 - i * 14} height="5" rx="2.5" fill={i === 0 ? M : "#45302f"} />
        ))}
      </g>
    ),
  },
  "customer-behavior": {
    bg: "#101a14",
    tint: "#86efac22",
    logos: [icons.siPython, icons.siPandas, icons.siMysql],
    draw: (
      <g>
        {/* a bar chart with one highlighted segment and a donut */}
        {[40, 64, 52, 88, 72, 100].map((h, i) => (
          <rect key={i} x={96 + i * 26} y={136 - h} width="16" height={h} rx="3" fill={i === 3 ? P : "#2f4a39"} />
        ))}
        <path d="M84 136h170" stroke="#2f4a39" strokeWidth="2" />
        <circle cx="315" cy="84" r="38" fill="none" stroke="#2f4a39" strokeWidth="16" />
        <circle
          cx="315"
          cy="84"
          r="38"
          fill="none"
          stroke={M}
          strokeWidth="16"
          strokeDasharray="90 240"
          transform="rotate(-90 315 84)"
        />
        <circle cx="315" cy="84" r="38" fill="none" stroke={P} strokeWidth="16" strokeDasharray="50 240" strokeDashoffset="-90" transform="rotate(-90 315 84)" />
      </g>
    ),
  },
  "mobile-price-prediction": {
    bg: "#121520",
    tint: "#60a5fa22",
    logos: [icons.siScikitlearn, icons.siPandas, icons.siPython],
    draw: (
      <g>
        {/* a phone with a price tag and a fitted curve */}
        <rect x="120" y="26" width="64" height="116" rx="12" fill="#1e2230" stroke="#3a4158" strokeWidth="2" />
        <rect x="140" y="32" width="24" height="4" rx="2" fill="#3a4158" />
        <rect x="128" y="44" width="48" height="80" rx="4" fill="#262b3d" />
        <path d="M196 70l52-14h40v40h-40z" fill={`${P}`} />
        <circle cx="256" cy="76" r="4" fill="#121520" />
        <text x="276" y="81" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b0b0f">
          ₹?
        </text>
        {[[300, 128], [318, 116], [334, 110], [350, 96], [362, 92], [376, 74]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" fill="#60a5fa" />
        ))}
        <path d="M294 132 Q340 108 384 66" stroke={M} strokeWidth="2.5" fill="none" />
      </g>
    ),
  },
  "skin-cancer-classification": {
    bg: "#1a1418",
    tint: "#f9a8d422",
    logos: [icons.siPython, icons.siTensorflow],
    draw: (
      <g>
        {/* an image grid feeding into network layers */}
        <g>
          {Array.from({ length: 16 }).map((_, i) => (
            <rect
              key={i}
              x={86 + (i % 4) * 18}
              y={48 + Math.floor(i / 4) * 18}
              width="16"
              height="16"
              rx="2"
              fill={[5, 6, 9, 10].includes(i) ? `${P}aa` : "#35282f"}
            />
          ))}
        </g>
        {[[200, 4], [256, 3], [312, 2]].map(([x, n]) =>
          Array.from({ length: n as number }).map((_, j) => (
            <circle key={`${x}-${j}`} cx={x as number} cy={84 + (j - ((n as number) - 1) / 2) * 26} r="9" fill="#2a2228" stroke="#55424d" />
          )),
        )}
        <path d="M160 84 L191 45 M160 84 L191 71 M160 84 L191 97 M160 84 L191 123" stroke="#55424d" />
        <path d="M209 45 L247 58 M209 71 L247 84 M209 97 L247 110 M209 123 L247 110 M265 58 L303 71 M265 84 L303 97 M265 110 L303 97" stroke="#55424d" />
        <circle cx="312" cy="71" r="9" fill={M} />
        <text x="330" y="75" fontSize="12" fontWeight="600" fill={M}>
          result
        </text>
      </g>
    ),
  },
};

export function hasArt(slug: string) {
  return slug in arts;
}

/** The illustrated cover for one project. Fills its box. */
export function ProjectArt({ slug, title }: { slug: string; title: string }) {
  const art = arts[slug];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: art.bg }} role="img" aria-label={`Illustration for ${title}`}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 75% 20%, ${art.tint}, transparent 70%)` }} />
      <svg viewBox="0 0 440 168" preserveAspectRatio="xMidYMid meet" className="relative h-full w-full" aria-hidden="true">
        {art.draw}
      </svg>
      <div className="absolute top-2.5 left-3 flex gap-1.5" aria-hidden="true">
        {art.logos.map((l) => (
          <span key={l.title} className="grid size-6 place-items-center rounded-md bg-black/35 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="size-3.5 fill-white/85">
              <path d={l.path} />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
