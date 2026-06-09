# Qalam.id — Full Debug Report

> Generated: June 09, 2026
> From: TypeScript `tsc --noEmit` across all 5 apps + 9 packages
> Total errors found: **~85+ errors** across 4 apps + 1 shared package

---

## 🔴 CRITICAL (Blocks compilation)

### C1. `DataTable` / `DataTableColumn` tidak di-export dari `@qalam/ui`
- **File:** `packages/ui/src/index.ts`
- **Root cause:** `data-table.tsx` ada di `organisms/` tapi nggak di-export dari entry point. 17 file di core + owner gagal import.
- **Impact:** SEMUA list screens error: absensi, broadcast, donasi, guru, kelas, ortu, pendaftaran, siswa, lembaga, pengguna, unit.
- **Fix:** Tambah ke `packages/ui/src/index.ts`:
  ```typescript
  export { DataTable, DataTableColumn, type DataTableProps, type DataTableColumn } from './organisms/data-table';
  ```

### C2. `useAuth` tidak ada di `@qalam/auth`
- **Files:** `apps/jamaah/src/app/(main)/anak/page.tsx:7`, `apps/jamaah/src/app/(main)/tagihan/page.tsx:3`
- **Root cause:** Import `useAuth` dari `@qalam/auth`, tapi `@qalam/auth` cuma export `createBrowserClient`, `resolveTenant`, dan types.
- **Fix:** Ganti import → `import { useAuth } from '@/lib/auth-context'`

### C3. `@/hooks/use-tenant` dan `@/hooks/use-auth` path salah
- **Files affected (12 files):** donasi, riwayat, broadcast, profile, donasi-form, pendaftaran-form
- **Root cause:** Import dari `@/hooks/use-*` tapi file aktual ada di `@/lib/`
- **Fix:** Ganti semua import `@/hooks/use-tenant` → `@/lib/tenant-context`, `@/hooks/use-auth` → `@/lib/auth-context`

### C4. `NewKelas` tidak di-export dari schema database
- **File:** `packages/database/src/schema/akademik.ts`
- **Root cause:** Hanya export `Guru, NewGuru, Kelas, Absensi, Nilai, Raport` — `NewKelas` tidak ada
- **Fix:** Tambah `export type NewKelas = typeof kelas.$inferInsert;`

### C5. Next.js 15 Route Handler params harus `Promise<T>`
- **Files:** 4 API routes di `apps/owner/src/app/api/lembaga/`)
- **Root cause:** Next.js 15 requires `params: Promise<{ id: string }>`, semua masih sync
- **Fix:** `{ params }: { params: Promise<{ id: string }> }` lalu `const { id } = await params;`

---

## 🟡 MEDIUM (May cause runtime errors)

### M1. Drizzle ORM type issues
- `core/ortu/ortu.query.ts:40` — `SQL<unknown> | undefined` → perlu `!`
- `core/pendaftaran/pendaftaran.query.ts:34` — sama, perlu `!`
- `core/pendaftaran/pendaftaran.query.ts:38` — `db.$raw()` tidak exist, harus `sql\`...\``
- `core/pendaftaran/pendaftaran.mutation.ts:15` — `calonSiswaData` type mismatch
- `owner/lembaga/lembaga.query.ts:3,216` — `inArray` imported duplikat

### M2. Input component tidak punya `label` prop
- **Files:** `apps/jamaah/src/app/(auth)/login/page.tsx`, `register/page.tsx`
- **Fix:** Hapus `label` prop dari usage, pakai `<label>` element terpisah

### M3. Type assertions tanpa `unknown` intermediate
- **Files:** `apps/jamaah/src/lib/auth-context.tsx`, `apps/owner/src/lib/auth-context.tsx`
- **Fix:** `as User` → `as unknown as User`, `as Session` → `as unknown as Session`

### M4. Union type mismatches — status fields
- `apps/jamaah/src/features/anak/data/anak.query.ts:119` — string vs `"hadir"|"sakit"|"izin"|"alpha"`
- `apps/jamaah/src/features/tagihan/data/tagihan.query.ts:67,109` — string vs `"belum_lunas"|"lunas"|"cicil"`

### M5. `null` used as index type
- `apps/core/src/features/broadcast/ui/broadcast-detail.tsx:84` — `targetRole` bisa `null`
- **Fix:** `TARGET_ROLE_LABEL[broadcast.targetRole ?? '']`

### M6. Laporan types → RowData type mismatch
- `apps/core/src/features/laporan/ui/laporan-list.tsx:138`
- **Fix:** Cast via `as unknown as RowData[]`

### M7-10. Minor type issues (lihat file report untuk detail)

---

## 🟢 LOW (Best practices)

### L1. 18 files violate atomic max-200-LOC rule
| File | Lines |
|------|-------|
| `apps/landing/src/app/page.tsx` | **768** |
| `apps/core/src/app/(auth)/daftar/page.tsx` | **384** |
| `apps/core/src/app/(auth)/register/page.tsx` | **351** |
| `apps/core/src/app/(dashboard)/page.tsx` | **307** |
| `apps/owner/src/app/(dashboard)/page.tsx` | **311** |
| `apps/jamaah/src/app/(main)/page.tsx` | **280** |
| 12 more files | 201-274 |

### L2. ~15+ implicit `any` types

---

## SUMMARY BY APP

| App | Critical | Medium | Low |
|-----|----------|--------|-----|
| **apps/core** | C1, C4 | M1, M5, M6 | L1, L2 |
| **apps/jamaah** | C2, C3 | M2, M3, M4 | L1, L2 |
| **apps/owner** | C1, C5 | M7-M9 | L1, L2 |
| **apps/landing** | — | — | L1 |
| **apps/web** | — | — | ✅ clean |
| **packages/auth** | — | M10 | — |

### PRIORITY FIX ORDER
1. 🔴 C1 — Export DataTable (fixes 17 errors)
2. 🔴 C4 — Add NewKelas export (fixes 2 errors)
3. 🔴 C2+C3 — Fix jamaah import paths (fixes ~15 errors)
4. 🔴 C5 — Fix Next.js 15 params (fixes 4 API routes)
5. 🟡 M1-M10 — Remaining medium issues
6. 🟢 L1 — Split oversized files (long-term)
