# 🚀 Deployment Guide

> Complete deployment guide for Qalam.id on Vercel with multi-app strategy.

---

## 📖 Table of Contents

- [Vercel Setup](#-vercel-setup)
- [Environment Variables](#-environment-variables)
- [Build Configuration](#-build-configuration)
- [Multi-App Deployment Strategy](#-multi-app-deployment-strategy)
- [Domain Setup](#-domain-setup)
- [Monitoring](#-monitoring)
- [CI/CD with GitHub Actions](#-cicd-with-github-actions)

---

## 🌐 Vercel Setup

### 1. Connect Repository

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import `qalam-id/qalam-id` from GitHub
3. Vercel will detect the Turborepo monorepo structure

### 2. Create Separate Vercel Projects

Each app requires its own Vercel project:

| Vercel Project | Source Directory | Production Domain |
|---------------|-----------------|-------------------|
| `qalam-landing` | `apps/landing` | `qalam.id` |
| `qalam-owner` | `apps/owner` | `admin.qalam.id` |
| `qalam-core` | `apps/core` | `*.qalam.id` |
| `qalam-web` | `apps/web` | `*.qalam.site` |
| `qalam-jamaah` | `apps/jamaah` | `jamaah.qalam.id` |

### 3. Root Directory Configuration

For each Vercel project, set the **Root Directory** in project settings:

- `qalam-landing` → Root Directory: `apps/landing`
- `qalam-owner` → Root Directory: `apps/owner`
- `qalam-core` → Root Directory: `apps/core`
- `qalam-web` → Root Directory: `apps/web`
- `qalam-jamaah` → Root Directory: `apps/jamaah`

---

## 🔑 Environment Variables

### Shared Variables (All Apps)

```env
# ── Supabase ─────────────────────────────────────────
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# ── Database ─────────────────────────────────────────
DATABASE_URL=postgresql://postgres:***@db.xxxx.supabase.co:5432/postgres
DATABASE_POOL_URL=postgresql://postgres.xxxx:***@aws-0-xxx.pooler.supabase.com:6543/postgres

# ── Cloudinary ───────────────────────────────────────
CLOUDINARY_CLOUD_NAME=qalam
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=abcdefg

# ── Resend ───────────────────────────────────────────
RESEND_API_KEY=re_abc123

# ── Sentry ───────────────────────────────────────────
SENTRY_DSN=https://xxx@sentry.io/123
SENTRY_ORG=qalam-id
SENTRY_AUTH_TOKEN=sntrys-xxx
```

### Per-App Variables

| Variable | landing | owner | core | web | jamaah |
|----------|:-------:|:-----:|:----:|:---:|:------:|
| `NEXT_PUBLIC_APP_URL` | `https://qalam.id` | `https://admin.qalam.id` | `https://{slug}.qalam.id` | `https://{slug}.qalam.site` | `https://jamaah.qalam.id` |
| `NEXT_PUBLIC_APP_NAME` | `Qalam.id` | `Qalam Admin` | `Qalam` | — | `Qalam Jamaah` |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | — | — | `qalam-core` | `qalam-web` | — |

### Setting Variables in Vercel

```bash
# Via Vercel CLI
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_URL preview
vercel env add NEXT_PUBLIC_SUPABASE_URL development

# Or set via Vercel Dashboard → Project → Settings → Environment Variables
```

### Environment Scopes

| Scope | When Used |
|-------|-----------|
| `production` | Pushes to `main` branch |
| `preview` | PR preview deployments |
| `development` | `vercel dev` locally |

---

## ⚙️ Build Configuration

### Vercel Build Settings (per project)

| Setting | Value |
|---------|-------|
| **Framework Preset** | Next.js |
| **Build Command** | `cd ../.. && npx turbo run build --filter={app-name}...` |
| **Output Directory** | `.next` |
| **Install Command** | `cd ../.. && pnpm install` |
| **Node.js Version** | 20.x |

### Turbo-Aware Build

Vercel automatically detects Turborepo and runs `turbo build`. The `--filter` flag ensures only the target app and its dependencies are built:

```bash
# Example: Building core app
cd ../.. && npx turbo run build --filter=core...
```

### Next.js Configuration

```typescript
// apps/core/next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@qalam/ui', '@qalam/database', '@qalam/auth'],
  
  images: {
    remotePatterns: [
      { hostname: 'res.cloudinary.com' },
      { hostname: '*.supabase.co' },
    ],
  },

  // Enable PWA service worker in production
  headers: async () => [
    {
      source: '/sw.js',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
      ],
    },
  ],
}

export default nextConfig
```

---

## 🏗 Multi-App Deployment Strategy

### Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Vercel Platform                         │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ landing  │  │  owner   │  │   core   │  │  jamaah  │   │
│  │ qalam.id │  │ admin.   │  │  *.      │  │ jamaah.  │   │
│  │          │  │ qalam.id │  │ qalam.id │  │ qalam.id │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌──────────┐                                               │
│  │   web    │                                               │
│  │  *.      │                                               │
│  │qalam.site│                                               │
│  └──────────┘                                               │
└─────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Supabase (Backend)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │   Auth   │  │ Database │  │  Storage  │                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

### Deploy Order

1. Deploy shared packages first (handled automatically by Turborepo)
2. Deploy `landing` (no dependencies on Supabase)
3. Deploy `owner` (platform admin)
4. Deploy `core` (main app)
5. Deploy `web` (public sites)
6. Deploy `jamaah` (parent portal)

---

## 🌍 Domain Setup

### DNS Configuration

#### qalam.id (Landing)

```
Type    Name    Value
A       @       76.76.21.21 (Vercel)
CNAME   www     cname.vercel-dns.com
```

#### admin.qalam.id (Owner)

```
Type    Name    Value
CNAME   admin   cname.vercel-dns.com
```

#### *.qalam.id (Core — Multi-tenant)

```
Type    Name    Value
CNAME   *       cname.vercel-dns.com
```

This wildcard catches all subdomains: `alhidayah.qalam.id`, `annur.qalam.id`, etc.

#### jamaah.qalam.id

```
Type    Name    Value
CNAME   jamaah  cname.vercel-dns.com
```

#### *.qalam.site (Web — Public sites)

```
Type    Name    Value
CNAME   *       cname.vercel-dns.com
```

### Custom Domain Support

Lembaga can use their own domain (e.g., `www.alhidayah.sch.id`).

#### Setup Flow

1. Admin adds custom domain in dashboard
2. User adds CNAME record: `www.alhidayah.sch.id → cname.vercel-dns.com`
3. App calls Vercel API to add domain to `qalam-web` project
4. Vercel provisions SSL certificate automatically

```typescript
// lib/domain.ts — Add custom domain via Vercel API
export async function addCustomDomain(domain: string) {
  const response = await fetch(
    `https://api.vercel.com/v10/projects/${PROJECT_ID}/domains`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${VERCEL_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: domain }),
    }
  )
  return response.json()
}
```

### Tenant Resolution Middleware

```typescript
// apps/core/middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host')!
  const slug = hostname.split('.')[0]

  // Skip for non-tenant routes
  if (['www', 'admin', 'jamaah', 'api'].includes(slug)) {
    return NextResponse.next()
  }

  // Resolve lembaga by slug
  const url = request.nextUrl.clone()
  url.pathname = `/_tenant/${slug}${url.pathname}`
  return NextResponse.rewrite(url)
}
```

---

## 📊 Monitoring

### Sentry Integration

#### Setup

```bash
pnpm add @sentry/nextjs
```

```typescript
// apps/core/sentry.client.config.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1, // 10% of transactions
  environment: process.env.VERCEL_ENV || 'development',
  integrations: [
    Sentry.replayIntegration(),
  ],
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
})
```

```typescript
// apps/core/sentry.server.config.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  environment: process.env.VERCEL_ENV || 'development',
})
```

```typescript
// apps/core/next.config.ts
import { withSentryConfig } from '@sentry/nextjs'

const nextConfig = {
  // ... your config
}

export default withSentryConfig(nextConfig, {
  org: 'qalam-id',
  project: 'qalam-core',
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: '/monitoring',
  hideSourceMaps: true,
  disableLogger: true,
})
```

#### Alert Rules

| Alert | Condition | Severity |
|-------|-----------|----------|
| Error spike | > 50 errors in 5 min | Critical |
| Slow response | p95 > 3s | Warning |
| Crash | Unhandled exception | Critical |
| DB timeout | Connection timeout | High |

### Vercel Analytics

Enable in Vercel Dashboard → Project → Analytics → Enable.

```typescript
// apps/core/app/layout.tsx
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### Web Vitals Targets

| Metric | Target | Description |
|--------|--------|-------------|
| LCP | < 2.5s | Largest Content Paint |
| FID | < 100ms | First Input Delay |
| CLS | < 0.1 | Cumulative Layout Shift |
| TTFB | < 800ms | Time to First Byte |
| INP | < 200ms | Interaction to Next Paint |

---

## 🔄 CI/CD with GitHub Actions

### Workflow File

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  lint:
    name: Lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint

  type-check:
    name: Type Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm type-check

  test:
    name: Unit Tests
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: coverage
          path: coverage/

  build:
    name: Build
    runs-on: ubuntu-latest
    needs: [lint, type-check, test]
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build

  e2e:
    name: E2E Tests
    runs-on: ubuntu-latest
    needs: [build]
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps
      - run: pnpm test:e2e
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/

  db-migrate:
    name: Database Migration
    runs-on: ubuntu-latest
    needs: [build]
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm db:migrate
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
```

### Deployment Flow

```
Push to main
    │
    ▼
┌─────────────┐
│  CI Checks  │ (lint, type-check, test, build)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  E2E Tests  │ (Playwright)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  DB Migrate │ (if schema changed)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Vercel    │ (auto-deploys on push to main)
│  Deploys    │ (each app deployed independently)
└─────────────┘
```

### Branch Previews

Every PR gets automatic preview deployments on Vercel:

- `qalam-id-qalam-core-git-feat-xxx.vercel.app`
- Each app gets its own preview URL
- Preview environments use preview environment variables

### Secrets Management

```bash
# Add secrets to GitHub repo
gh secret set SUPABASE_SERVICE_ROLE_KEY --body "your-key"
gh secret set DATABASE_URL --body "postgresql://..."
gh secret set SENTRY_AUTH_TOKEN --body "sntrys-xxx"
```

---

## 📋 Deployment Checklist

### Before First Deploy

- [ ] Supabase project created and configured
- [ ] All environment variables set in Vercel
- [ ] DNS records configured
- [ ] Sentry project created for each app
- [ ] Cloudinary configured with upload presets
- [ ] Resend domain verified

### Before Each Release

- [ ] All CI checks pass
- [ ] E2E tests pass
- [ ] Database migration tested locally
- [ ] Environment variables reviewed
- [ ] Sentry release created
- [ ] Changelog updated

### Post-Deploy Verification

- [ ] All apps accessible at production URLs
- [ ] Authentication flow works end-to-end
- [ ] Multi-tenant routing works (test with slug)
- [ ] RLS policies enforced (verify data isolation)
- [ ] Sentry receiving events
- [ ] Vercel Analytics showing data
- [ ] PWA installable on mobile
- [ ] Custom domains resolving correctly
