type IconProps = { className?: string; strokeWidth?: number };

const base = (className?: string) => `shrink-0 ${className ?? "h-5 w-5"}`;

function Svg({
  children,
  className,
  strokeWidth = 1.5,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <line x1="20" y1="20" x2="16.5" y2="16.5" />
  </Svg>
);

export const UserIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4" />
  </Svg>
);

export const CartIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 6h16l-1.3 10.4a2 2 0 0 1-2 1.8H7.3a2 2 0 0 1-2-1.8L4 6Z" />
    <path d="M9 9V6.6a3 3 0 0 1 6 0V9" />
  </Svg>
);

export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <line x1="3.5" y1="7" x2="20.5" y2="7" />
    <line x1="3.5" y1="12" x2="20.5" y2="12" />
    <line x1="3.5" y1="17" x2="20.5" y2="17" />
  </Svg>
);

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </Svg>
);

export const HeartIcon = ({ filled, ...p }: IconProps & { filled?: boolean }) => (
  <Svg {...p}>
    <path
      d="M12 20s-7.2-4.4-8.8-9A4.6 4.6 0 0 1 12 7.4 4.6 4.6 0 0 1 20.8 11c-1.6 4.6-8.8 9-8.8 9Z"
      fill={filled ? "currentColor" : "none"}
    />
  </Svg>
);

export const PlusIcon = (p: IconProps) => (
  <Svg {...p}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </Svg>
);

export const MinusIcon = (p: IconProps) => (
  <Svg {...p}>
    <line x1="5" y1="12" x2="19" y2="12" />
  </Svg>
);

export const ArrowIcon = (p: IconProps) => (
  <Svg {...p}>
    <line x1="4" y1="12" x2="19" y2="12" />
    <polyline points="13.5 6.5 19 12 13.5 17.5" />
  </Svg>
);

export const ChevronIcon = (p: IconProps) => (
  <Svg {...p}>
    <polyline points="8 5 15 12 8 19" />
  </Svg>
);

export const EyeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </Svg>
);

export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 5.1 5.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
  </Svg>
);

export const MailIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.6" />
    <polyline points="3.8 6.5 12 13 20.2 6.5" />
  </Svg>
);

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <polyline points="4.5 12.5 9.5 17.5 19.5 7" />
  </Svg>
);

export const TruckIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="7" width="11" height="9" />
    <path d="M13.5 10.5h4l3 3v2.5h-7v-5.5Z" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </Svg>
);

export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <polyline points="12 7.5 12 12 15.2 14" />
  </Svg>
);

export const MedalIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="14.5" r="5.5" />
    <path d="M8.6 9.6 6.5 3h4l1.5 3.4L13.5 3h4l-2.1 6.6" />
  </Svg>
);

export const BallIcon = (p: IconProps) => (
  <Svg {...p}>
    <ellipse cx="12" cy="12" rx="9.2" ry="6.2" transform="rotate(-25 12 12)" />
    <line x1="9.6" y1="9" x2="10.8" y2="13" />
    <line x1="12.4" y1="8" x2="13.6" y2="12" />
    <line x1="15.2" y1="7" x2="16.4" y2="11" />
  </Svg>
);

export const FrameIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" />
    <rect x="7" y="7" width="10" height="10" />
  </Svg>
);

export const ShieldIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.2 5 6v5.6c0 4 2.9 7.4 7 9.2 4.1-1.8 7-5.2 7-9.2V6l-7-2.8Z" />
  </Svg>
);

export const InstagramIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.6" cy="7.4" r="0.9" fill="currentColor" />
  </Svg>
);

export const FacebookIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M14.5 21v-7.2h2.6l.4-3h-3V9c0-.9.3-1.5 1.6-1.5h1.5V4.8A20 20 0 0 0 15.3 4.6c-2.3 0-3.9 1.4-3.9 4v2.2H8.8v3h2.6V21h3.1Z" />
  </Svg>
);

export const PinterestIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M10.4 20c.4-1.6 1.3-5.2 1.3-5.2-.4-.8-.2-2.1.6-2.1 1.1 0 .6 1.6.4 2.4-.2.9.5 1.6 1.4 1.6 1.6 0 2.7-1.6 2.7-3.5 0-1.8-1.4-3.1-3.4-3.1-2.4 0-3.9 1.7-3.9 3.6 0 .8.3 1.5.8 1.9" />
  </Svg>
);

export const UploadIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 16V5" />
    <polyline points="7.5 9.5 12 5 16.5 9.5" />
    <path d="M4.5 16v2.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V16" />
  </Svg>
);

export const WHY_ICONS = {
  clock: ClockIcon,
  medal: MedalIcon,
  ball: BallIcon,
  frame: FrameIcon,
} as const;
