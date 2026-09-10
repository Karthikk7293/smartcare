import {
  AirVent,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  Droplets,
  Heart,
  House,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Microwave,
  Phone,
  Play,
  Plus,
  Refrigerator,
  Send,
  ShieldCheck,
  Sparkles,
  Tv,
  WashingMachine,
  Wrench,
  X,
  type LucideProps,
} from "lucide-react";

function Instagram({ size = 20, ...props }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
    </svg>
  );
}

const icons = {
  ac: AirVent,
  washer: WashingMachine,
  fridge: Refrigerator,
  tv: Tv,
  oven: Microwave,
  purifier: Droplets,
  arrow: ArrowRight,
  diagonal: ArrowUpRight,
  down: ArrowDown,
  chevron: ChevronDown,
  left: ChevronLeft,
  right: ChevronRight,
  check: Check,
  doublecheck: CheckCheck,
  success: CircleCheck,
  clock: Clock3,
  heart: Heart,
  home: House,
  instagram: Instagram,
  leaf: Leaf,
  mail: Mail,
  pin: MapPin,
  menu: Menu,
  chat: MessageCircle,
  phone: Phone,
  play: Play,
  plus: Plus,
  send: Send,
  shield: ShieldCheck,
  sparkle: Sparkles,
  wrench: Wrench,
  close: X,
  calendar: CalendarDays,
};
export type IconName = keyof typeof icons;
export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Component = icons[name];
  return (
    <Component
      size={size}
      strokeWidth={1.7}
      aria-hidden="true"
      className={className}
    />
  );
}
