import {
  Stethoscope, HeartPulse, Clock, Flower2, Eye, Activity, Brain, Calendar, User, MapPin, Lock, Users,
  Smile, House, FileText, Pill, ClipboardList, MessageSquare, Award, BadgeCheck, ChartColumn, ShieldCheck,
  Phone, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ChevronDown, Search, Menu, X, Check, Map,
  Globe, Navigation, Building2, Moon, Sun, Bone, Baby, Mountain, LayoutGrid, Timer,
} from 'lucide-react'

// Custom tooth glyph (lucide has none that reads well at small sizes)
const Tooth = ({ size = 20, strokeWidth = 1.75, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 5.5C10.5 4 8.5 3 6.5 3.5 3.8 4.2 3 7 3.5 9.5c.5 2.5 1.5 4 2 6.5.4 2.2.8 5 2.5 5s1.8-2.5 2.2-4c.3-1.2.9-2 1.8-2s1.5.8 1.8 2c.4 1.5.5 4 2.2 4s2.1-2.8 2.5-5c.5-2.5 1.5-4 2-6.5.5-2.5-.3-5.3-3-6-2-.5-4 .5-5.5 2z" />
  </svg>
)

const map = {
  stethoscope: Stethoscope, heartPulse: HeartPulse, clock: Clock, flower: Flower2, eye: Eye, activity: Activity,
  brain: Brain, calendar: Calendar, user: User, pin: MapPin, lock: Lock, users: Users, smile: Smile, home: House,
  file: FileText, pill: Pill, clipboard: ClipboardList, message: MessageSquare, award: Award, badge: BadgeCheck,
  chart: ChartColumn, shield: ShieldCheck, phone: Phone, arrow: ArrowRight, arrowUp: ArrowUpRight,
  left: ChevronLeft, right: ChevronRight, down: ChevronDown, search: Search, menu: Menu, close: X, check: Check,
  map: Map, globe: Globe, nav: Navigation, building: Building2, tooth: Tooth,
  moon: Moon, sun: Sun, bone: Bone, baby: Baby, mountain: Mountain, grid: LayoutGrid, timer: Timer,
}

export default function Icon({ name, size = 20, stroke = 1.75, className }) {
  const C = map[name]
  return <C size={size} strokeWidth={stroke} className={className} aria-hidden="true" />
}
