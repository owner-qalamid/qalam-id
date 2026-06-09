import {
  LayoutDashboard,
  Building2,
  Users,
  Settings,
  type LucideIcon,
} from 'lucide-react';

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const sidebarItems: SidebarItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Lembaga',
    href: '/dashboard/lembaga',
    icon: Building2,
  },
  {
    label: 'Pengguna',
    href: '/dashboard/pengguna',
    icon: Users,
  },
  {
    label: 'Pengaturan',
    href: '/dashboard/pengaturan',
    icon: Settings,
  },
];
