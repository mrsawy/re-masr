import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export function RecycleIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 19H4.8a2 2 0 0 1-1.7-3l2.2-3.8" />
      <path d="m9.5 5 1.4-2.4a2 2 0 0 1 3.4 0l2.3 4" />
      <path d="m14.5 19 2.3-4a2 2 0 0 1 3.4 0l1.4 2.5a2 2 0 0 1-1.7 3H16" />
      <path d="m8 22-2-3 3.5-.5" />
      <path d="m2.5 12 2-3 2.8 2.2" />
      <path d="m21.5 12-2-3-2.8 2.2" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base({ size: 20, strokeWidth: 2.6, ...props })}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export function MoneyIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

export function QrIcon(props: IconProps) {
  return (
    <svg {...base({ size: 20, strokeWidth: 2.6, ...props })}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M7 12h10M12 7v10" />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
}

export function ZapIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
    </svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <path d="M2 10h20M17 15h.01" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 2 2.6 6.6L21 9.3l-5 4.4L17.5 21 12 17.3 6.5 21 8 13.7l-5-4.4 6.4-.7z" />
    </svg>
  );
}

export function StarFilledIcon(props: IconProps) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", size: 18, ...props })}>
      <path d="m12 2 2.6 6.6L21 9.3l-5 4.4L17.5 21 12 17.3 6.5 21 8 13.7l-5-4.4 6.4-.7z" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })}>
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z" />
      <path d="M8.5 9.5c.4 3 2.9 5.5 6 6" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })}>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m2 7 10 6 10-6" />
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <svg {...base({ size: 22, strokeWidth: 2.6, ...props })} className={`chev ${props.className ?? ""}`}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })}>
      <path d="M10 17h4V5H2v12h3" />
      <path d="M15 17h5v-4l-3-3h-2M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base({ size: 18, ...props })}>
      <path d="M5 12h14M12 5v14" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base({ size: 18, ...props })}>
      <path d="M12 8v4l3 2" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", size: 22, ...props })}>
      <path d="M17.05 12.53c-.02-2.02 1.65-2.99 1.72-3.04-.94-1.37-2.4-1.56-2.92-1.58-1.24-.13-2.42.73-3.05.73-.63 0-1.6-.71-2.63-.69-1.35.02-2.6.79-3.29 2-.14.24-.25.5-.34.77M13 3.5c.56-.7.94-1.66.84-2.63-.81.03-1.79.54-2.37 1.23-.52.6-.98 1.58-.86 2.51.9.07 1.83-.46 2.39-1.11" />
      <path d="M12.1 6.2c1.1 0 2.55-.72 3.35-1.66.72-.85 1.24-2.05 1.04-3.24-1.18.05-2.6.79-3.45 1.78-.75.87-1.4 2.08-1.2 3.12h.26z" />
    </svg>
  );
}

export function PlayStoreIcon(props: IconProps) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", size: 22, ...props })}>
      <path d="M3.6 2.3 13.4 12 3.6 21.7c-.3-.2-.5-.6-.5-1V3.3c0-.4.2-.8.5-1zm11 10.5 2.6 2.6-3.4 1.9-2.4-2.4zm-2.2-2.2 2.4-2.4 3.4 1.9-2.6 2.6zM15.7 6l3.9 2.2c.7.4.7 1.4 0 1.8L15.7 12" />
    </svg>
  );
}

const whyIconMap = {
  home: HomeIcon,
  money: MoneyIcon,
  zap: ZapIcon,
  leaf: LeafIcon,
  check: CheckIcon,
  calendar: CalendarIcon,
} as const;

export function WhyFeatureIcon({
  name,
  ...props
}: IconProps & { name: keyof typeof whyIconMap }) {
  const Icon = whyIconMap[name];
  return <Icon {...props} />;
}

const appIconMap = {
  pin: PinIcon,
  wallet: WalletIcon,
  star: StarIcon,
} as const;

export function AppFeatureIcon({
  name,
  ...props
}: IconProps & { name: keyof typeof appIconMap }) {
  const Icon = appIconMap[name];
  return <Icon {...props} />;
}

const contactIconMap = {
  phone: PhoneIcon,
  whatsapp: WhatsappIcon,
  mail: MailIcon,
} as const;

export function ContactIcon({
  name,
  ...props
}: IconProps & { name: keyof typeof contactIconMap }) {
  const Icon = contactIconMap[name];
  return <Icon {...props} />;
}
