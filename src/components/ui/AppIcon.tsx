"use client";

import { 
  Activity, 
  MapPin, 
  Phone, 
  Clock, 
  Leaf, 
  MessageCircle, 
  Star, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Calendar, 
  Menu, 
  X, 
  ShieldCheck, 
  HeartHandshake, 
  Sparkles, 
  Eye, 
  ArrowUpRight, 
  FileText,
  User,
  Heart,
  Droplet,
  Flower,
  Stethoscope,
  ChevronDown
} from "lucide-react";

export const icons = {
  activity: Activity,
  mapPin: MapPin,
  phone: Phone,
  clock: Clock,
  leaf: Leaf,
  whatsapp: MessageCircle,
  star: Star,
  chevronRight: ChevronRight,
  chevronLeft: ChevronLeft,
  check: Check,
  calendar: Calendar,
  menu: Menu,
  x: X,
  shield: ShieldCheck,
  handshake: HeartHandshake,
  sparkles: Sparkles,
  eye: Eye,
  arrowUpRight: ArrowUpRight,
  fileText: FileText,
  user: User,
  heart: Heart,
  droplet: Droplet,
  flower: Flower,
  stethoscope: Stethoscope,
  chevronDown: ChevronDown
};

export type IconName = keyof typeof icons;

interface AppIconProps {
  name: IconName;
  className?: string;
  size?: number;
}

export default function AppIcon({ name, className = "", size = 20 }: AppIconProps) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} size={size} />;
}
