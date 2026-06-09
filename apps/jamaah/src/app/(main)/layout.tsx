'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useTenant } from '@/lib/tenant-context';
import { bottomNavItems } from '@/lib/bottom-nav-items';
import { cn } from '@qalam/ui';
import { User, LogOut } from 'lucide-react';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const { lembagaNama } = useTenant();

  // Protect route — redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Header */}
      <header className="safe-area-top sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold text-white">
              Q
            </div>
            <div>
              <h1 className="text-sm font-semibold text-gray-900">
                {lembagaNama || 'Qalam.id'}
              </h1>
              <p className="text-xs text-gray-500">Jamaah</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/profil')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-teal-700 transition-colors hover:bg-teal-200"
            >
              {user.user_metadata?.avatar_url ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt="Avatar"
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <User className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main content — padding bottom for tab bar */}
      <main className="flex-1 pb-20">{children}</main>

      {/* Bottom Tab Navigation */}
      <nav className="safe-area-bottom fixed bottom-0 left-0 right-0 z-30 border-t border-gray-200 bg-white shadow-lg">
        <div className="flex items-center justify-around">
          {bottomNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-2 text-xs font-medium transition-colors',
                  isActive
                    ? 'text-teal-600'
                    : 'text-gray-400 hover:text-gray-600',
                )}
              >
                <Icon
                  className={cn(
                    'h-6 w-6',
                    isActive && 'text-teal-600',
                  )}
                />
                <span>{item.label}</span>
                {isActive && (
                  <div className="h-0.5 w-6 rounded-full bg-teal-600" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
