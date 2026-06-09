# 🕌 Qalam.id

> **Platform Manajemen Pendidikan Islam Terpadu** — Multi-tenant education management system for Islamic institutions across Indonesia.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Turborepo](https://img.shields.io/badge/Turborepo-Monorepo-red?logo=turborepo)](https://turbo.build)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3FCF8E?logo=supabase)](https://supabase.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Architecture](#-architecture)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

Qalam.id is a comprehensive multi-tenant education management platform designed specifically for Islamic educational institutions (*lembaga pendidikan Islam*) in Indonesia. The platform supports multiple institution types including:

- 🏫 **Madrasah** (Islamic schools)
- 🎓 **Pondok Pesantren** (Islamic boarding schools)
- 📚 **TPA/TPQ** (Quran reading groups)
- 🏛️ **Yayasan** (Islamic foundations)

### Key Features

| Feature | Description |
|---------|-------------|
| 🏢 Multi-Tenant | One platform, many institutions — each with isolated data |
| 👥 Role-Based Access | Admin, Guru, Siswa, Orang Tua, Jamaah roles |
| 📊 Academic Management | Kelas, nilai, raport, absensi |
| 💰 Billing & Payments | Tagihan & pembayaran tracking |
| 🎁 Donations | Donasi management for jamaah/donors |
| 📱 PWA Support | Offline-capable progressive web apps |
| 🔒 Secure | Supabase RLS + row-level security |
| 🌐 Public Pages | SEO-optimized public school websites |

---

## 🛠 Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | Next.js (App Router) | 15 |
| **Monorepo** | Turborepo | Latest |
| **Language** | TypeScript | 5.x |
| **Styling** | Tailwind CSS | v4 |
| **UI Components** | shadcn/ui | Latest |
| **Database** | Supabase (PostgreSQL) | — |
| **ORM** | Drizzle ORM | Latest |
| **Auth** | Supabase Auth | — |
| **Media** | Cloudinary | — |
| **Email** | Resend | — |
| **State (Client)** | Zustand | Latest |
| **Server State** | TanStack Query | Latest |
| **Animation** | Framer Motion | Latest |
| **Unit Testing** | Vitest | Latest |
| **E2E Testing** | Playwright | Latest |
| **Monitoring** | Sentry | — |
| **Analytics** | Vercel Analytics | — |
| **Deployment** | Vercel | — |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **pnpm** ≥ 9.x (package manager)
- **Supabase** project (free tier works)
- **Cloudinary** account (for media uploads)

### 1. Clone the Repository

```bash
git clone https://github.com/qalam-id/qalam-id.git
cd qalam-id
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Setup

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

Required environment variables:

```env
# ── Supabase ─────────────────────────────────────────
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# ── Database (Drizzle) ───────────────────────────────
DATABASE_URL=postgresql://user:password@host:5432/qalam

# ── Cloudinary ───────────────────────────────────────
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# ── Resend ───────────────────────────────────────────
RESEND_API_KEY=re_your-api-key

# ── App ──────────────────────────────────────────────
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Setup

```bash
# Generate migrations
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed with sample data
pnpm db:seed
```

### 5. Start Development

```bash
# Start all apps in parallel
pnpm dev

# Or start a specific app
pnpm --filter core dev
pnpm --filter web dev
pnpm --filter owner dev
```

The apps will be available at:

| App | URL | Description |
|-----|-----|-------------|
| `landing` | `localhost:3000` | Marketing landing page |
| `owner` | `localhost:3001` | Platform admin dashboard |
| `core` | `localhost:3002` | Multi-tenant education app |
| `web` | `localhost:3003` | Public school website |
| `jamaah` | `localhost:3004` | Parent/donor portal |

---

## 📁 Project Structure

```
qalam-id/
├── apps/
│   ├── landing/          # 🌐 MPA — Marketing & SEO landing page
│   ├── owner/            # 🔧 SPA — Platform admin dashboard
│   ├── core/             # 📚 PWA — Main multi-tenant education app
│   ├── web/              # 🌍 MPA — Public school website (SEO)
│   └── jamaah/           # 📱 PWA — Parent & donor portal
│
├── packages/
│   ├── ui/               # 🎨 Shared UI components (shadcn-based)
│   ├── database/         # 🗄️ Drizzle schema, migrations, client
│   ├── auth/             # 🔐 Supabase auth helpers & middleware
│   ├── media/            # 📷 Cloudinary integration
│   ├── seo/              # 🔍 SEO utilities & metadata helpers
│   ├── email/            # 📧 Resend email templates & sender
│   ├── pwa/              # 📱 PWA config & service worker utilities
│   ├── config/           # ⚙️ Shared configs (ESLint, Tailwind, TS)
│   └── utils/            # 🔧 Shared utility functions
│
├── docs/                 # 📖 Project documentation
├── turbo.json            # Turborepo pipeline config
├── pnpm-workspace.yaml   # pnpm workspace definition
├── drizzle.config.ts     # Drizzle Kit configuration
└── package.json          # Root package.json
```

---

## 📜 Available Scripts

### Root Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm build` | Build all apps for production |
| `pnpm lint` | Run ESLint across all packages |
| `pnpm format` | Format code with Prettier |
| `pnpm test` | Run unit tests (Vitest) |
| `pnpm test:e2e` | Run E2E tests (Playwright) |
| `pnpm db:generate` | Generate Drizzle migrations |
| `pnpm db:push` | Push schema to database |
| `pnpm db:migrate` | Run pending migrations |
| `pnpm db:seed` | Seed database with sample data |
| `pnpm db:studio` | Open Drizzle Studio |

### Per-App Scripts

```bash
pnpm --filter <app-name> dev       # Start single app in dev mode
pnpm --filter <app-name> build     # Build single app
pnpm --filter <app-name> start     # Start production build
```

---

## 🏗 Architecture

Qalam.id follows a **monorepo architecture** with strict **atomic design principles**. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed documentation.

### Data Flow

```
Page → Feature/UI → Feature/Logic → Feature/Data → Database
```

### Multi-Tenant Model

```
Lembaga (Tenant) → Unit (Child Institution)
```

Each *lembaga* can have multiple *units* (e.g., a yayasan with a madrasah and pesantren). Data isolation is enforced via Supabase Row-Level Security (RLS).

---

## 🚢 Deployment

Qalam.id is deployed on **Vercel** with multiple projects. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the full deployment guide.

| App | Domain Pattern |
|-----|---------------|
| `landing` | `qalam.id` |
| `owner` | `admin.qalam.id` |
| `core` | `{slug}.qalam.id` |
| `web` | `{slug}.qalam.site` or custom domain |
| `jamaah` | `jamaah.qalam.id` |

---

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guide](docs/CONTRIBUTING.md) before submitting a PR.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ for Islamic education in Indonesia**

[Documentation](docs/) · [Report Bug](https://github.com/qalam-id/qalam-id/issues) · [Request Feature](https://github.com/qalam-id/qalam-id/issues)

</div>
