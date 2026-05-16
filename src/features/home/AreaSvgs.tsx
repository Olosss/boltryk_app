const SVG_PROPS = {
  viewBox: "0 0 200 120",
  "aria-hidden": true,
  className:
    "h-[80%] w-[70%] max-w-[280px] text-muted opacity-50 transition-[opacity,transform] duration-300 ease-out-quart group-hover:opacity-90 group-hover:scale-[1.03]",
} as const;

export const BleSvg = () => (
  <svg {...SVG_PROPS} fill="none" stroke="currentColor" strokeWidth={1.5}>
    <circle cx="100" cy="60" r="52" />
    <circle cx="100" cy="60" r="36" />
    <circle cx="100" cy="60" r="20" />
    <circle cx="100" cy="60" r="5" className="fill-accent" stroke="none" />
  </svg>
);

export const HealthGamesSvg = () => (
  <svg {...SVG_PROPS} fill="currentColor">
    <circle cx="18" cy="100" r="3" />
    <circle cx="42" cy="86" r="3" />
    <circle cx="66" cy="74" r="3" />
    <circle cx="92" cy="60" r="3" />
    <circle cx="118" cy="48" r="3" />
    <circle cx="144" cy="36" r="3" />
    <circle cx="168" cy="24" r="3" />
    <circle cx="182" cy="14" r="7" className="fill-accent" />
  </svg>
);

export const EcommerceSvg = () => (
  <svg {...SVG_PROPS} fill="none" stroke="currentColor" strokeWidth={1.5}>
    <rect x="14" y="16" width="28" height="24" rx="3" />
    <rect x="50" y="16" width="28" height="24" rx="3" />
    <rect x="86" y="16" width="28" height="24" rx="3" />
    <rect x="122" y="16" width="28" height="24" rx="3" />
    <rect x="158" y="16" width="28" height="24" rx="3" />
    <rect x="14" y="48" width="28" height="24" rx="3" />
    <rect
      x="50"
      y="48"
      width="28"
      height="24"
      rx="3"
      className="fill-accent stroke-accent"
      fillOpacity={0.25}
    />
    <rect x="86" y="48" width="28" height="24" rx="3" />
    <rect x="122" y="48" width="28" height="24" rx="3" />
    <rect x="158" y="48" width="28" height="24" rx="3" />
    <rect x="14" y="80" width="28" height="24" rx="3" />
    <rect x="50" y="80" width="28" height="24" rx="3" />
    <rect x="86" y="80" width="28" height="24" rx="3" />
    <rect x="122" y="80" width="28" height="24" rx="3" />
    <rect x="158" y="80" width="28" height="24" rx="3" />
  </svg>
);

export const HeavyDataSvg = () => (
  <svg {...SVG_PROPS} fill="currentColor">
    <rect x="14" y="66" width="20" height="44" rx="2" />
    <rect x="42" y="46" width="20" height="64" rx="2" />
    <rect x="70" y="58" width="20" height="52" rx="2" />
    <rect x="98" y="30" width="20" height="80" rx="2" />
    <rect x="126" y="40" width="20" height="70" rx="2" />
    <rect x="154" y="14" width="20" height="96" rx="2" className="fill-accent" />
  </svg>
);

export const EdHealthTechSvg = () => (
  <svg {...SVG_PROPS} fill="none" stroke="currentColor" strokeWidth={1.5}>
    <rect x="14" y="14" width="100" height="28" rx="14" />
    <rect x="60" y="50" width="120" height="28" rx="14" />
    <rect
      x="14"
      y="86"
      width="86"
      height="28"
      rx="14"
      className="fill-accent stroke-accent"
      fillOpacity={0.18}
    />
  </svg>
);

export const FoodieSvg = () => (
  <svg {...SVG_PROPS} stroke="currentColor" strokeWidth={2} strokeLinecap="round" fill="none">
    <line x1="30" y1="14" x2="150" y2="14" />
    <line x1="30" y1="32" x2="170" y2="32" />
    <line x1="30" y1="50" x2="120" y2="50" />
    <line x1="30" y1="68" x2="170" y2="68" className="stroke-accent" />
    <line x1="30" y1="86" x2="100" y2="86" />
    <line x1="30" y1="104" x2="140" y2="104" />
  </svg>
);
