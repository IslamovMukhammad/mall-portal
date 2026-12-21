/** Small line icons (24×24, currentColor). Decorative: always aria-hidden. */
type P = { className?: string; size?: number };
const base = (size = 20) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconParking = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M10 17V7h3.5a3 3 0 0 1 0 6H10" /></svg>
);
export const IconPin = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const IconMap = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" /></svg>
);
export const IconMenu = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
);
export const IconClose = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconStore = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 9h16l-1 11H5L4 9zM8 9V7a4 4 0 0 1 8 0v2" /></svg>
);
export const IconTag = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.3" /></svg>
);
export const IconInfo = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.01" /></svg>
);
export const IconKey = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3M15 8l2 2" /></svg>
);
export const IconBriefcase = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 13h18" /></svg>
);
export const IconPhone = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
);
export const IconClock = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconSend = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5" /></svg>
);
export const IconCup = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" /></svg>
);
export const IconBalloon = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 15c-3.3 0-6-3-6-6.5S8.7 2 12 2s6 3 6 6.5-2.7 6.5-6 6.5zM11 15l-1 2h4l-1-2M12 17c0 2-2 2.5-2 5" /></svg>
);
export const IconSearch = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
);
export const IconCar = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M5 16V11l2-5h10l2 5v5M3 16h18v2H3zM5 11h14" /><circle cx="7.5" cy="13.5" r=".8" /><circle cx="16.5" cy="13.5" r=".8" /></svg>
);
export const IconBus = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><rect x="5" y="3" width="14" height="15" rx="3" /><path d="M5 11h14M8 18v2M16 18v2M8 15h.01M16 15h.01" /></svg>
);
export const IconWalk = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="13" cy="4" r="1.8" /><path d="m9 21 2.5-6.5L14 17v4M10.5 9.5 13 8l2.5 3.5H18M12.5 8.5 10 14M10.5 9.5 7 12" /></svg>
);
export const IconTaxi = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M10 4h4l1 2M5 17v-5l2-6h10l2 6v5M3 17h18v2H3zM5 12h14" /><circle cx="7.5" cy="14.5" r=".8" /><circle cx="16.5" cy="14.5" r=".8" /></svg>
);
export const IconBike = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="6" cy="16" r="3.5" /><circle cx="18" cy="16" r="3.5" /><path d="M6 16l4-7h6l2 7M10 9 8 6H6M12 16l4-7" /></svg>
);
export const IconRoute = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.5" /></svg>
);
export const IconMetro = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M7.5 16V8l4.5 6 4.5-6v8" /></svg>
);
