import { Home, Users, CreditCard, Heart, Settings } from 'lucide-react';

export interface BottomNavItem {
  label: string;
  href: string;
  icon: typeof Home;
}

export const bottomNavItems: BottomNavItem[] = [
  {
    label: 'Beranda',
    href: '/',
    icon: Home,
  },
  {
    label: 'Anak Saya',
    href: '/anak-saya',
    icon: Users,
  },
  {
    label: 'Tagihan',
    href: '/tagihan',
    icon: CreditCard,
  },
  {
    label: 'Donasi',
    href: '/donasi',
    icon: Heart,
  },
  {
    label: 'Profil',
    href: '/profil',
    icon: Settings,
  },
];
