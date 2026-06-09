import {
  Users,
  GraduationCap,
  LayoutGrid,
  ClipboardCheck,
  UserCheck,
  UserPlus,
  FileText,
  DollarSign,
  Heart,
  Megaphone,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';

export interface SidebarItem {
  icon: LucideIcon;
  label: string;
  href: string;
  premium?: boolean;
  module?: string;
}

export const sidebarItems: SidebarItem[] = [
  {
    icon: LayoutGrid,
    label: 'Dashboard',
    href: '/',
    module: 'dashboard',
  },
  {
    icon: Users,
    label: 'Siswa',
    href: '/siswa',
    module: 'siswa',
  },
  {
    icon: GraduationCap,
    label: 'Guru',
    href: '/guru',
    module: 'guru',
  },
  {
    icon: ClipboardCheck,
    label: 'Kelas',
    href: '/kelas',
    module: 'kelas',
  },
  {
    icon: UserCheck,
    label: 'Absensi',
    href: '/absensi',
    module: 'absensi',
  },
  {
    icon: UserCheck,
    label: 'Orang Tua',
    href: '/ortu',
    module: 'ortu',
  },
  {
    icon: UserPlus,
    label: 'Pendaftaran',
    href: '/pendaftaran',
    module: 'pendaftaran',
  },
  {
    icon: FileText,
    label: 'Dashboard Siswa',
    href: '/dashboard-siswa',
    module: 'dashboard_siswa',
  },
  {
    icon: DollarSign,
    label: 'Tagihan',
    href: '/tagihan',
    premium: true,
    module: 'tagihan',
  },
  {
    icon: Heart,
    label: 'Donasi',
    href: '/donasi',
    premium: true,
    module: 'donasi',
  },
  {
    icon: Megaphone,
    label: 'Broadcast',
    href: '/broadcast',
    premium: true,
    module: 'broadcast',
  },
  {
    icon: BarChart3,
    label: 'Laporan',
    href: '/laporan',
    premium: true,
    module: 'laporan',
  },
];
