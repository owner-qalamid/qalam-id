# 🏗 Architecture

> Detailed technical architecture of the Qalam.id monorepo.

---

## 📖 Table of Contents

- [Monorepo Structure](#-monorepo-structure)
- [Apps Overview](#-apps-overview)
- [Packages Overview](#-packages-overview)
- [Atomic Design Rules](#-atomic-design-rules)
- [File Naming Conventions](#-file-naming-conventions)
- [Data Flow Pattern](#-data-flow-pattern)
- [Multi-Tenant Model](#-multi-tenant-model)
- [Authentication Flow](#-authentication-flow)
- [Role Matrix](#-role-matrix)

---

## 📦 Monorepo Structure

Qalam.id uses **Turborepo** with **pnpm workspaces** for monorepo management. The structure follows a clear separation between deployable applications and shared packages.

```
qalam-id/
├── apps/                 # Deployable applications
│   ├── landing/          # Next.js MPA
│   ├── owner/            # Next.js SPA
│   ├── core/             # Next.js PWA
│   ├── web/              # Next.js MPA
│   └── jamaah/           # Next.js PWA
│
├── packages/             # Shared internal packages
│   ├── ui/
│   ├── database/
│   ├── auth/
│   ├── media/
│   ├── seo/
│   ├── email/
│   ├── pwa/
│   ├── config/
│   └── utils/
│
├── turbo.json            # Pipeline configuration
├── pnpm-workspace.yaml   # Workspace definition
└── drizzle.config.ts     # DB config
```

### Turborepo Pipeline

```json
{
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": { "dependsOn": ["^build"] },
    "test": { "dependsOn": ["^build"] },
    "db:generate": { "cache": false },
    "db:push": { "cache": false }
  }
}
```

---

## 🖥 Apps Overview

### 1. `apps/landing` — Marketing & SEO

| Property | Value |
|----------|-------|
| **Type** | Multi-Page Application (MPA) |
| **Rendering** | Static (SSG) + ISR |
| **Purpose** | Marketing site, feature showcase, pricing |
| **Auth** | None (public) |
| **Domain** | `qalam.id` |

**Key Pages:** Home, Features, Pricing, About, Blog, Contact

### 2. `apps/owner` — Platform Admin

| Property | Value |
|----------|-------|
| **Type** | Single-Page Application (SPA) |
| **Rendering** | Client-side (CSR) + API Routes |
| **Purpose** | Platform administration, tenant management |
| **Auth** | Super Admin only |
| **Domain** | `admin.qalam.id` |

**Key Features:** Lembaga CRUD, billing management, platform analytics, user management

### 3. `apps/core` — Multi-Tenant Education App

| Property | Value |
|----------|-------|
| **Type** | Progressive Web App (PWA) |
| **Rendering** | Server-side (SSR) + CSR |
| **Purpose** | Main application for all institution roles |
| **Auth** | All roles (Admin, Guru, Siswa, Ortu) |
| **Domain** | `{slug}.qalam.id` |

**Key Features:** Dashboard, kelas management, nilai/raport, absensi, tagihan, broadcast, pengumuman

### 4. `apps/web` — Public School Website

| Property | Value |
|----------|-------|
| **Type** | Multi-Page Application (MPA) |
| **Rendering** | SSG + ISR |
| **Purpose** | Public-facing school website per tenant |
| **Auth** | None (public) |
| **Domain** | `{slug}.qalam.site` or custom domain |

**Key Pages:** Homepage, profil, berita, galeri, kontak, pendaftaran online

### 5. `apps/jamaah` — Parent & Donor Portal

| Property | Value |
|----------|-------|
| **Type** | Progressive Web App (PWA) |
| **Rendering** | SSR + CSR |
| **Purpose** | Portal for parents (ortu) and donors (donatur) |
| **Auth** | Ortu, Donatur roles |
| **Domain** | `jamaah.qalam.id` |

**Key Features:** Child progress tracking, tagihan/pembayaran, donasi, pengumuman

---

## 📚 Packages Overview

### `packages/ui` — Shared UI Components

```
packages/ui/
├── components/
│   ├── atoms/           # Button, Input, Badge, Avatar, etc.
│   ├── molecules/       # SearchBar, Card, FormField, etc.
│   ├── organisms/       # DataTable, Navbar, Sidebar, etc.
│   └── templates/       # DashboardLayout, AuthLayout, etc.
├── hooks/
├── styles/
└── index.ts
```

### `packages/database` — Drizzle ORM

```
packages/database/
├── schema/
│   ├── lembaga.ts
│   ├── unit.ts
│   ├── siswa.ts
│   ├── guru.ts
│   ├── kelas.ts
│   ├── nilai.ts
│   ├── absensi.ts
│   ├── tagihan.ts
│   ├── pembayaran.ts
│   ├── donasi.ts
│   ├── pendaftaran.ts
│   ├── broadcast.ts
│   ├── pengumuman.ts
│   ├── raport.ts
│   └── ortu.ts
├── migrations/
├── seed/
├── client.ts
└── index.ts
```

### `packages/auth` — Authentication

```
packages/auth/
├── providers/          # Supabase auth provider (client & server)
├── middleware/         # Auth middleware for Next.js
├── guards/            # Role-based route guards
├── hooks/             # useAuth, useRole, useProfile
└── index.ts
```

### `packages/media` — Media Management

Cloudinary integration for image/video uploads, transformations, and delivery.

### `packages/seo` — SEO Utilities

Metadata generators, structured data (JSON-LD), sitemap helpers, Open Graph utilities.

### `packages/email` — Email Service

Resend integration with React Email templates for transactional emails.

### `packages/pwa` — PWA Configuration

Service worker config, offline utilities, install prompt handlers.

### `packages/config` — Shared Configurations

ESLint config, Tailwind config, TypeScript config, Prettier config.

### `packages/utils` — Utility Functions

Common helpers: date formatting (Indonesian locale), currency formatting (IDR), validation, slug generation.

---

## 🧩 Atomic Design Rules

### Component Architecture

Every feature module follows **atomic design** with strict separation of concerns:

```
feature/
├── ui/              # 🎨 Pure UI components (presentational)
│   ├── ComponentName.tsx
│   └── index.ts
├── logic/           # ⚙️ Business logic, hooks, state management
│   ├── useFeatureName.ts
│   └── index.ts
├── data/            # 📡 Data fetching, API calls, type definitions
│   ├── queries.ts
│   ├── mutations.ts
│   └── types.ts
└── index.ts         # Public API barrel export
```

### Component Size Limits

| Metric | Target | Maximum |
|--------|--------|---------|
| **Lines of Code** | 120–150 | 200 |
| **Props** | 3–5 | 8 |
| **Hooks per component** | 2–3 | 5 |
| **Nesting depth** | 2–3 | 4 |

### Rules

1. **No component exceeds 200 LOC.** If it does, split into smaller components.
2. **Target 120–150 LOC** per component for optimal readability.
3. **Data/logic/ui separation is mandatory.** Never mix API calls with UI rendering.
4. **Each file exports one thing.** One component, one hook, one type.
5. **Barrel exports via `index.ts`** — external consumers only import from the barrel.

### Atomic Levels

| Level | Description | Example |
|-------|-------------|---------|
| **Atom** | Smallest UI element | `Button`, `Input`, `Badge` |
| **Molecule** | Combination of atoms | `SearchBar`, `FormField` |
| **Organism** | Complex UI section | `DataTable`, `Sidebar` |
| **Template** | Page layout skeleton | `DashboardLayout` |
| **Page** | Full page with route | `SiswaListPage` |

---

## 📝 File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| **React Components** | PascalCase | `StudentCard.tsx` |
| **Hooks** | camelCase with `use` prefix | `useStudentList.ts` |
| **Utilities** | camelCase | `formatCurrency.ts` |
| **Types/Interfaces** | PascalCase in `.types.ts` | `Student.types.ts` |
| **API Routes** | `route.ts` (Next.js convention) | `api/students/route.ts` |
| **Pages** | `page.tsx` (Next.js convention) | `siswa/page.tsx` |
| **Layouts** | `layout.tsx` | `siswa/layout.tsx` |
| **Tests** | `*.test.ts` / `*.spec.ts` | `StudentCard.test.tsx` |
| **Styles** | Co-located `*.css` or Tailwind | — |
| **Database Schema** | Plural camelCase | `siswa.ts`, `kelas.ts` |
| **Migrations** | Timestamp prefix | `20240101_add_siswa_table.sql` |

---

## 🔀 Data Flow Pattern

```
┌─────────────────────────────────────────────────────────────┐
│                        PAGE LAYER                           │
│  page.tsx → composes features, passes data as props         │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                       UI LAYER                              │
│  feature/ui/ → Pure presentational components               │
│  Receives data via props, emits events via callbacks        │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                      LOGIC LAYER                            │
│  feature/logic/ → Zustand stores, TanStack Query hooks      │
│  Handles state management, caching, optimistic updates      │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                       DATA LAYER                            │
│  feature/data/ → API calls, Drizzle queries                 │
│  Communicates with Supabase via Drizzle ORM                 │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                      DATABASE                               │
│  Supabase (PostgreSQL) with RLS policies                    │
└─────────────────────────────────────────────────────────────┘
```

### Example: Student List Feature

```typescript
// page.tsx (Page Layer)
import { StudentList } from '@/features/siswa/ui'

export default function SiswaPage() {
  return <StudentList />
}

// features/siswa/ui/StudentList.tsx (UI Layer)
export function StudentList() {
  const { data, isLoading } = useStudents()  // from logic layer
  if (isLoading) return <Skeleton />
  return <DataTable data={data} columns={columns} />
}

// features/siswa/logic/useStudents.ts (Logic Layer)
export function useStudents() {
  return useQuery({
    queryKey: ['students'],
    queryFn: fetchStudents,  // from data layer
  })
}

// features/siswa/data/queries.ts (Data Layer)
export async function fetchStudents() {
  return db.select().from(siswa).where(eq(siswa.lembagaId, currentLembaga))
}
```

---

## 🏢 Multi-Tenant Model

### Tenant Hierarchy

```
Lembaga (Tenant)
├── Unit A (e.g., Madrasah Ibtidaiyah)
├── Unit B (e.g., Madrasah Tsanawiyah)
└── Unit C (e.g., Pondok Pesantren)
```

### Domain Routing

| App | Routing Strategy | Example |
|-----|-----------------|---------|
| `core` | Subdomain-based | `alhidayah.qalam.id` |
| `web` | Subdomain-based | `alhidayah.qalam.site` |
| `web` | Custom domain | `www.alhidayah.sch.id` |

### Tenant Resolution Flow

```
1. User visits {slug}.qalam.id
2. Middleware extracts subdomain → "alhidayah"
3. Lookup lembaga by slug
4. Attach lembagaId to request context
5. RLS policies filter all queries by lembagaId
6. Return tenant-scoped data
```

### Data Isolation

All tables include a `lembaga_id` column. Supabase RLS policies enforce:

```sql
-- Example RLS policy
CREATE POLICY "tenant_isolation" ON siswa
  USING (lembaga_id = (current_setting('app.current_lembaga'))::uuid);
```

---

## 🔐 Authentication Flow

### Supabase Auth + RLS

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  Client   │────▶│ Supabase │────▶│   JWT    │────▶│   RLS    │
│  (Browser)│     │   Auth   │     │  Token   │     │  Policy  │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
                       │                                   │
                       ▼                                   ▼
                 ┌──────────┐                       ┌──────────┐
                 │  Profile │                       │ Filtered │
                 │  + Role  │                       │   Data   │
                 └──────────┘                       └──────────┘
```

### Auth Flow Steps

1. **Login** → User authenticates via Supabase Auth (email/password or magic link)
2. **JWT Token** → Supabase returns JWT with user metadata
3. **Profile Lookup** → Middleware fetches user profile (role, lembaga_id, unit_id)
4. **Role Guard** → Route guard checks if user has required role
5. **RLS Enforcement** → Every DB query is filtered by RLS policies based on JWT claims
6. **Session Management** → Supabase manages token refresh automatically

### Middleware Stack

```typescript
// packages/auth/middleware/authMiddleware.ts
1. Extract JWT from cookie
2. Verify token with Supabase
3. Attach user + profile to request
4. Check route permissions
5. Set RLS context (lembaga_id, role)
6. Continue to route handler
```

---

## 👥 Role Matrix

| Feature | Super Admin | Admin Lembaga | Admin Unit | Guru | Siswa | Ortu | Jamaah |
|---------|:-----------:|:------------:|:----------:|:----:|:-----:|:----:|:------:|
| **Platform Management** | | | | | | | |
| Manage Lembaga | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Platform Analytics | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Lembaga Management** | | | | | | | |
| Manage Units | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Manage Staff | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Billing Setup | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Academic** | | | | | | | |
| Manage Kelas | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Input Nilai | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| View Nilai | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Input Absensi | ❌ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Finance** | | | | | | | |
| Create Tagihan | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| View Tagihan | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ❌ |
| Process Pembayaran | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| **Donations** | | | | | | | |
| View Donasi | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Make Donasi | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Communication** | | | | | | | |
| Send Broadcast | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Create Pengumuman | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| View Pengumuman | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## 📐 Key Design Decisions

### Why Turborepo over Nx?
Turborepo is lighter weight, has native pnpm workspace support, and doesn't require a plugin system. Better for our team size.

### Why Drizzle over Prisma?
Drizzle is SQL-first, has better TypeScript inference, smaller bundle size, and works seamlessly with Supabase's existing PostgreSQL setup.

### Why Supabase Auth over NextAuth?
Supabase Auth provides built-in RLS integration, eliminating the need for manual session-to-DB bridging. JWT claims flow directly into RLS policies.

### Why Zustand + TanStack Query?
Zustand handles client-only state (UI state, form state) while TanStack Query handles server state (caching, refetching, optimistic updates). Clean separation.
