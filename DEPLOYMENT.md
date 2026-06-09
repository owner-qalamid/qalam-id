# Panduan Deployment Qalam.id

## Prasyarat

| Layanan | Keperluan | Harga |
|---------|-----------|-------|
| [Vercel](https://vercel.com) | Hosting 5 Next.js apps | Gratis (100GB BW) |
| [Supabase](https://supabase.com) | Database + Auth + Storage | Gratis (500MB DB) |
| [Cloudinary](https://cloudinary.com) | Image optimization | Gratis (25K transforms) |
| [Resend](https://resend.com) | Email transaksional | Gratis (3K email/bln) |
| [Sentry](https://sentry.io) | Error tracking | Gratis (5K errors/bln) |

## Langkah 1: Setup Supabase

1. Buat project di [supabase.com](https://supabase.com)
2. Copy URL & anon key → paste ke `.env.local` semua app
3. Jalankan migrasi: `npm run db:migrate`

## Langkah 2: Setup Environment

Buat `.env.local` di ROOT project (copy dari `.env.example`):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud
NEXT_PUBLIC_BASE_DOMAIN=qalam.id
```

## Langkah 3: Deploy ke Vercel

### 3a. Landing (Marketing Site)
- **Project:** `qalam-landing`
- **Root:** `apps/landing`
- **Framework:** Next.js
- **Build:** `cd .. && npm install && cd landing && next build`

### 3b. Core (Multi-Tenant App)
- **Project:** `qalam-core`
- **Root:** `apps/core`
- **Framework:** Next.js
- **Build:** `cd .. && npm install && cd core && next build`

### 3c. Jamaah (Parent Dashboard PWA)
- **Project:** `qalam-jamaah`
- **Root:** `apps/jamaah`
- **Framework:** Next.js

### 3d. Web (Public MPA)
- **Project:** `qalam-web`
- **Root:** `apps/web`

### 3e. Owner (Admin Panel)
- **Project:** `qalam-owner`
- **Root:** `apps/owner`

## Langkah 4: Domain

- Landing: `qalam.id`
- Core: `app.qalam.id`
- Jamaah: `jamaah.qalam.id`
- Web: `*.qalam.id` (multi-tenant subdomain)
- Owner: `admin.qalam.id`

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Build gagal `@supabase/ssr` error | Set `NEXT_PUBLIC_SUPABASE_URL` asli (bukan placeholder) |
| 404 setelah deploy | Cek `outputDirectory` di vercel.json |
| PWA not installable | Pastikan manifest.json & SW di `public/` |
