import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import {
  Armchair,
  ArrowDown,
  ArrowDownRight,
  ArrowDownToLine,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgePercent,
  Baby,
  Bell,
  BookOpen,
  ChartPie,
  Check,
  CircleAlert,
  CircleCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Clock,
  Coins,
  Compass,
  CreditCard,
  Copy,
  Ellipsis,
  Eye,
  EyeOff,
  GraduationCap,
  MessageSquare,
  Heart,
  Home,
  House,
  IdCard,
  Info,
  Landmark,
  ListFilter,
  PanelLeftClose,
  PanelLeftOpen,
  Loader2,
  Moon,
  PiggyBank,
  Plane,
  Plus,
  Search,
  Send,
  Sparkles,
  Square,
  Share,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Snowflake,
  Star,
  Terminal,
  Sun,
  Target,
  Trash2,
  Umbrella,
  User,
  X,
  DollarSign,
  Monitor,
  Pencil,
  Percent,
  RefreshCw,
  Zap,
  KeyRound,
  Lock,
  LockOpen,
} from "lucide-react";
import {
  BankIcon,
  CalendarIcon,
  CoinsHandIcon,
  CoinsStackedIcon,
  FlagIcon,
  PauseCircleIcon,
  PieChartIcon,
  RocketLaunchIcon,
  SlashCircleIcon,
  SwitchVerticalIcon,
} from "./custom-icons";
import { BankingIcon } from "./racional/banking";
import { CashBillIcon } from "./racional/cash-bill";
import { ChevronRightBoldIcon } from "./racional/chevron-right-bold";
import { ChevronRightThinIcon } from "./racional/chevron-right-thin";
import { ClockRewindIcon } from "./racional/clock-rewind";
import { CoinsDoubleStackIcon } from "./racional/coins-double-stack";
import { FileDocumentIcon } from "./racional/file-document";
import { Certificate01Icon } from "./racional/certificate-01";
import { PieChart01Icon } from "./racional/pie-chart-01";
import { FileLinesIcon } from "./racional/file-lines";
import { FingerprintIcon } from "./racional/fingerprint";
import { GiftIcon } from "./racional/gift";
import { OrderActivationIcon } from "./racional/order-activation";
import { OrderLimitIcon } from "./racional/order-limit";
import { OrderLimitSellIcon } from "./racional/order-limit-sell";
import { OrderStopIcon } from "./racional/order-stop";
import { HelpCircleIcon } from "./racional/help-circle";
import { LightbulbIcon } from "./racional/lightbulb";
import { LogoutIcon } from "./racional/logout";
import { SettingsIcon } from "./racional/settings";
import { SmartphoneIcon } from "./racional/smartphone";
import { TrendUpIcon } from "./racional/trend-up";
import { WalletIcon } from "./racional/wallet";
import { iconVariants } from "./icons.variants";

export const icons = {
  check: Check,
  circleCheck: CircleCheck,
  eye: Eye,
  eyeOff: EyeOff,
  loader: Loader2,
  home: Home,
  wallet: WalletIcon,
  rocket: RocketLaunchIcon,
  chartPie: ChartPie,
  coins: Coins,
  user: User,
  compass: Compass,
  creditCard: CreditCard,
  banking: BankingIcon,
  transactions: ArrowLeftRight,
  heart: Heart,
  reads: BookOpen,
  search: Search,
  close: X,
  gift: GiftIcon,
  cashBill: CashBillIcon,
  orderLimit: OrderLimitIcon,
  orderLimitSell: OrderLimitSellIcon,
  orderStop: OrderStopIcon,
  orderActivation: OrderActivationIcon,
  help: HelpCircleIcon,
  info: Info,
  copy: Copy,
  share: Share,
  moon: Moon,
  sun: Sun,
  star: Star,
  shield: Shield,
  shieldCheck: ShieldCheck,
  key: KeyRound,
  lock: Lock,
  lockOpen: LockOpen,
  fingerprint: FingerprintIcon,
  bell: Bell,
  idCard: IdCard,
  clock: Clock,
  circleAlert: CircleAlert,
  logOut: LogoutIcon,
  lightbulb: LightbulbIcon,
  settings: SettingsIcon,
  smartphone: SmartphoneIcon,
  slidersHorizontal: SlidersHorizontal,
  smile: Smile,
  snowflake: Snowflake,
  circle: Circle,
  plus: Plus,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  trendingUp: TrendUpIcon,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  arrowDown: ArrowDown,
  arrowDownRight: ArrowDownRight,
  arrowDownToLine: ArrowDownToLine,
  zap: Zap,
  plane: Plane,
  house: House,
  umbrella: Umbrella,
  graduationCap: GraduationCap,
  piggyBank: PiggyBank,
  armchair: Armchair,
  baby: Baby,
  landmark: Landmark,
  target: Target,
  send: Send,
  monitor: Monitor,
  file: FileLinesIcon,
  fileText: FileDocumentIcon,
  percent: Percent,
  badgePercent: BadgePercent,
  dollarSign: DollarSign,
  sparkles: Sparkles,
  messageSquare: MessageSquare,
  pencil: Pencil,
  recurring: RefreshCw,
  trash: Trash2,
  square: Square,
  history: ClockRewindIcon,
  ellipsis: Ellipsis,
  terminal: Terminal,
  calendar: CalendarIcon,
  flag: FlagIcon,
  pauseCircle: PauseCircleIcon,
  slashCircle: SlashCircleIcon,
  rocketLaunch: RocketLaunchIcon,
  switchVertical: SwitchVerticalIcon,
  pieChart: PieChartIcon,
  pieChart01: PieChart01Icon,
  certificate01: Certificate01Icon,
  coinsStacked: CoinsStackedIcon,
  coinsHand: CoinsHandIcon,
  coinsDoubleStack: CoinsDoubleStackIcon,
  chevronRightBold: ChevronRightBoldIcon,
  chevronRightThin: ChevronRightThinIcon,
  bank: BankIcon,
  listFilter: ListFilter,
  panelLeftOpen: PanelLeftOpen,
  panelLeftClose: PanelLeftClose,
} as const;

export type IconName = keyof typeof icons;

export interface IconProps
  extends Omit<ComponentProps<"svg">, "name" | "className" | "fill">,
    VariantProps<typeof iconVariants> {
  name: IconName;
}

export function Icon({
  name,
  size,
  tone,
  motion,
  fill,
  strokeWidth = 1.75,
  ...props
}: IconProps) {
  const IconComponent = icons[name];
  return (
    <IconComponent
      strokeWidth={strokeWidth}
      className={iconVariants({ size, tone, motion, fill })}
      {...props}
    />
  );
}
