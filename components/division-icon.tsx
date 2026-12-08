import {
  Box,
  Boxes,
  ClipboardList,
  Code,
  DollarSign,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  LifeBuoy,
  Map,
  Megaphone,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  GraduationCap,
  PenTool,
  Code,
  DollarSign,
  Gamepad2,
  Map,
  Stethoscope,
  Megaphone,
  Target,
  Box,
  ClipboardList,
  Search,
  TrendingUp,
  ShieldCheck,
  Boxes,
  Sparkles,
  LifeBuoy,
  FlaskConical,
};

export function DivisionIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = icons[icon] || Sparkles;
  return <Icon className={className} />;
}
