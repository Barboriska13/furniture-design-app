type P = { size?: number; color?: string };

const base = (size: number, color: string, children: React.ReactNode, fill = 'none', sw = 2) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const IconCheck = ({ size = 24, color = 'currentColor' }: P) => base(size, color, <path d="M5 12l5 5L20 7" />, 'none', 3);
export const IconLock = ({ size = 24, color = 'currentColor' }: P) =>
  base(size, color, <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>);
export const IconTrophy = ({ size = 24, color = 'currentColor' }: P) =>
  base(size, color, <><path d="M8 4h8v5a4 4 0 0 1-8 0V4z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" /><path d="M12 13v4M8 20h8" /></>);
export const IconChair = ({ size = 24, color = 'currentColor' }: P) =>
  base(size, color, <><path d="M7 3v18" /><path d="M7 12h10v9" /><path d="M17 12V9" /></>, 'none', 2.4);
export const IconClose = ({ size = 22, color = 'currentColor' }: P) => base(size, color, <path d="M6 6l12 12M18 6L6 18" />, 'none', 2.4);
export const IconBook = ({ size = 22, color = 'currentColor' }: P) =>
  base(size, color, <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></>);
export const IconArrow = ({ size = 18, color = 'currentColor' }: P) => base(size, color, <path d="M9 6l6 6-6 6" />, 'none', 2.2);
export const IconHome = ({ size = 24, color = 'currentColor' }: P) => base(size, color, <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />);
export const IconReview = ({ size = 24, color = 'currentColor' }: P) => base(size, color, <><path d="M20 11a8 8 0 1 0-2 6" /><path d="M20 4v7h-7" /></>);
export const IconSofa = ({ size = 24, color = 'currentColor' }: P) =>
  base(size, color, <><path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" /><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z" /><path d="M5 18v2M19 18v2" /></>);
export const IconUser = ({ size = 24, color = 'currentColor' }: P) => base(size, color, <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
export const IconFlame = ({ size = 20 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#F2C230" stroke="#C99A12" strokeWidth={1.5} strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 2 3 1-2 1-4 1-7z" />
  </svg>
);
export const IconBolt = ({ size = 20 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#2340C8" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
  </svg>
);
