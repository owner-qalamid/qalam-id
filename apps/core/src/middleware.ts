import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- Dev mode bypass ---
  const devMode = request.cookies.get('dev_mode')?.value === 'true';
  if (devMode) {
    // Skip auth checks in dev mode — allow all routes
    if (pathname === '/') {
      return NextResponse.next();
    }
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/siswa') || 
        pathname.startsWith('/guru') || pathname.startsWith('/kelas') ||
        pathname.startsWith('/absensi') || pathname.startsWith('/ortu') ||
        pathname.startsWith('/pendaftaran') || pathname.startsWith('/tagihan') ||
        pathname.startsWith('/donasi') || pathname.startsWith('/broadcast') ||
        pathname.startsWith('/laporan') || pathname.startsWith('/dashboard-siswa')) {
      return NextResponse.next();
    }
    if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }
  // --- End dev mode ---

  // Normal Supabase auth — skip if env vars are placeholders
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  if (!supabaseUrl || supabaseUrl.includes('placeholder')) {
    // No real Supabase — allow all routes without auth
    return NextResponse.next();
  }

  // Only proceed with real Supabase auth if URL is configured
  try {
    const { createServerClient } = await import('@supabase/ssr');
    let supabaseResponse = NextResponse.next({ request });

    const supabase = createServerClient(
      supabaseUrl,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return request.cookies.getAll(); },
          setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
            cookiesToSet.forEach(({ name, value }: { name: string; value: string }) => request.cookies.set(name, value));
            supabaseResponse = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }: { name: string; value: string; options?: Record<string, unknown> }) =>
              supabaseResponse.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    const { data: { user } } = await supabase.auth.getUser();
    const isAuthenticated = !!user;

    if (isAuthenticated && (pathname.startsWith('/login') || pathname.startsWith('/register'))) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    if (!isAuthenticated && 
        (pathname.startsWith('/dashboard') || pathname.startsWith('/siswa') ||
         pathname.startsWith('/guru') || pathname.startsWith('/kelas') ||
         pathname.startsWith('/absensi') || pathname.startsWith('/ortu') ||
         pathname.startsWith('/tagihan') || pathname.startsWith('/donasi'))) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    return supabaseResponse;
  } catch {
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
