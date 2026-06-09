# 🗄 Database Documentation

> Complete database schema, naming conventions, and management guide for Qalam.id.

---

## 📖 Table of Contents

- [Tenant Hierarchy](#-tenant-hierarchy)
- [Universal Naming Convention](#-universal-naming-convention)
- [Schema Overview](#-schema-overview)
- [Tables Reference](#-tables-reference)
- [RLS Policies](#-rls-policies)
- [Migration Workflow](#-migration-workflow)
- [Connection Pooling](#-connection-pooling)

---

## 🏢 Tenant Hierarchy

```
Lembaga (Tenant / Institution)
│
├── Unit A  (e.g., Madrasah Ibtidaiyah)
│   ├── Kelas 1A
│   ├── Kelas 1B
│   └── Kelas 2A
│
├── Unit B  (e.g., Madrasah Tsanawiyah)
│   ├── Kelas 7A
│   └── Kelas 7B
│
└── Unit C  (e.g., Pondok Pesantren)
    └── ...
```

### Isolation Model

- **Lembaga** is the top-level tenant. All data belongs to exactly one lembaga.
- **Unit** is a child institution within a lembaga (e.g., a yayasan with MI + MTs + MA).
- Every table with user data includes `lembaga_id` for RLS enforcement.
- Tables scoped to a unit additionally include `unit_id`.

---

## 📐 Universal Naming Convention

Qalam.id uses consistent Indonesian terminology across the entire database:

| Term | English | Table Prefix / Usage |
|------|---------|---------------------|
| `lembaga` | Institution/Tenant | `lembaga` table |
| `unit` | Sub-institution | `unit` table |
| `siswa` | Student | `siswa` table |
| `ortu` | Parent (Orang Tua) | `ortu` table |
| `guru` | Teacher | `guru` table |
| `kelas` | Class/Classroom | `kelas` table |
| `tagihan` | Bill/Invoice | `tagihan` table |
| `pembayaran` | Payment | `pembayaran` table |
| `donasi` | Donation | `donasi` table |
| `pendaftaran` | Registration/Enrollment | `pendaftaran` table |
| `broadcast` | Broadcast message | `broadcast` table |
| `pengumuman` | Announcement | `pengumuman` table |
| `absensi` | Attendance | `absensi` table |
| `nilai` | Grade/Score | `nilai` table |
| `raport` | Report card | `raport` table |

### Column Naming Rules

| Pattern | Example | Description |
|---------|---------|-------------|
| `id` | `id` | UUID primary key |
| `{entity}_id` | `siswa_id` | Foreign key reference |
| `created_at` | `created_at` | Timestamp with timezone |
| `updated_at` | `updated_at` | Timestamp with timezone |
| `is_{state}` | `is_active` | Boolean flags |
| `{entity}_{count}` | `siswa_count` | Counter columns |
| `nama_{thing}` | `nama_kelas` | Name fields |

---

## 📊 Schema Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        TENANT LAYER                              │
│  lembaga ──────┬────── unit ────────┐                           │
│                 │                     │                           │
├─────────────────┼─────────────────────┼───────────────────────────┤
│                  ACADEMIC LAYER                                  │
│  kelas ─────────┼────── siswa ───────┼────── ortu               │
│                 │                     │                           │
│  guru ──────────┼────── absensi ─────┼────── nilai              │
│                 │                     │                           │
│                 └────── raport ───────┘                           │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                        FINANCIAL LAYER                           │
│  tagihan ───────────── pembayaran                               │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                       ENGAGEMENT LAYER                           │
│  donasi ────── pendaftaran ────── broadcast ────── pengumuman   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 📋 Tables Reference

### `lembaga` — Tenant Institution

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK, default `gen_random_uuid()` | Unique identifier |
| `nama` | `varchar(255)` | NOT NULL | Institution name |
| `slug` | `varchar(100)` | UNIQUE, NOT NULL | URL-friendly identifier |
| `tipe` | `varchar(50)` | NOT NULL | Type: `madrasah`, `pesantren`, `tpa`, `yayasan` |
| `logo_url` | `text` | NULLABLE | Cloudinary logo URL |
| `alamat` | `text` | NULLABLE | Full address |
| `telepon` | `varchar(20)` | NULLABLE | Phone number |
| `email` | `varchar(255)` | NULLABLE | Contact email |
| `website` | `varchar(255)` | NULLABLE | Custom domain |
| `paket` | `varchar(20)` | DEFAULT `'starter'` | Tier: `starter`, `premium` |
| `is_active` | `boolean` | DEFAULT `true` | Active status |
| `pengaturan` | `jsonb` | DEFAULT `{}` | Custom settings |
| `created_at` | `timestamptz` | DEFAULT `now()` | Creation timestamp |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Last update timestamp |

### `unit` — Sub-institution

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Parent institution |
| `nama` | `varchar(255)` | NOT NULL | Unit name |
| `slug` | `varchar(100)` | NOT NULL | URL-friendly identifier |
| `tipe` | `varchar(50)` | NOT NULL | Type: `mi`, `mts`, `ma`, `smk`, `pondok` |
| `jenjang` | `varchar(20)` | NULLABLE | Level: `sd`, `smp`, `sma` |
| `alamat` | `text` | NULLABLE | Address |
| `telepon` | `varchar(20)` | NULLABLE | Phone |
| `is_active` | `boolean` | DEFAULT `true` | Active status |
| `pengaturan` | `jsonb` | DEFAULT `{}` | Custom settings |
| `created_at` | `timestamptz` | DEFAULT `now()` | Creation timestamp |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Last update timestamp |

### `siswa` — Student

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `unit_id` | `uuid` | FK → `unit.id`, NOT NULL | School unit |
| `user_id` | `uuid` | FK → `auth.users.id`, NULLABLE | Linked auth user |
| `nis` | `varchar(50)` | NOT NULL | Student ID number (NIS) |
| `nisn` | `varchar(20)` | NULLABLE | National student number (NISN) |
| `nama_lengkap` | `varchar(255)` | NOT NULL | Full name |
| `nama_panggilan` | `varchar(100)` | NULLABLE | Nickname |
| `jenis_kelamin` | `varchar(1)` | NOT NULL | `L` (male) / `P` (female) |
| `tempat_lahir` | `varchar(100)` | NULLABLE | Birthplace |
| `tanggal_lahir` | `date` | NULLABLE | Date of birth |
| `alamat` | `text` | NULLABLE | Home address |
| `telepon` | `varchar(20)` | NULLABLE | Phone |
| `foto_url` | `text` | NULLABLE | Photo URL (Cloudinary) |
| `kelas_id` | `uuid` | FK → `kelas.id`, NULLABLE | Current class |
| `ortu_id` | `uuid` | FK → `ortu.id`, NULLABLE | Parent link |
| `tahun_masuk` | `varchar(9)` | NOT NULL | Enrollment year (e.g., `2024/2025`) |
| `status` | `varchar(20)` | DEFAULT `'aktif'` | `aktif`, `lulus`, `pindah`, `keluar` |
| `is_active` | `boolean` | DEFAULT `true` | Active flag |
| `metadata` | `jsonb` | DEFAULT `{}` | Additional data |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `ortu` — Parent (Orang Tua)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `user_id` | `uuid` | FK → `auth.users.id`, NULLABLE | Linked auth user |
| `nama_ayah` | `varchar(255)` | NULLABLE | Father's name |
| `nama_ibu` | `varchar(255)` | NULLABLE | Mother's name |
| `telepon_ayah` | `varchar(20)` | NULLABLE | Father's phone |
| `telepon_ibu` | `varchar(20)` | NULLABLE | Mother's phone |
| `email` | `varchar(255)` | NULLABLE | Contact email |
| `alamat` | `text` | NULLABLE | Home address |
| `pekerjaan_ayah` | `varchar(100)` | NULLABLE | Father's occupation |
| `pekerjaan_ibu` | `varchar(100)` | NULLABLE | Mother's occupation |
| `foto_url` | `text` | NULLABLE | Photo URL |
| `is_active` | `boolean` | DEFAULT `true` | Active flag |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `guru` — Teacher

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `unit_id` | `uuid` | FK → `unit.id`, NOT NULL | School unit |
| `user_id` | `uuid` | FK → `auth.users.id`, NULLABLE | Linked auth user |
| `nip` | `varchar(50)` | NULLABLE | Employee number (NIP) |
| `nuptk` | `varchar(20)` | NULLABLE | National teacher ID (NUPTK) |
| `nama_lengkap` | `varchar(255)` | NOT NULL | Full name |
| `jenis_kelamin` | `varchar(1)` | NOT NULL | `L` / `P` |
| `tempat_lahir` | `varchar(100)` | NULLABLE | Birthplace |
| `tanggal_lahir` | `date` | NULLABLE | Date of birth |
| `alamat` | `text` | NULLABLE | Address |
| `telepon` | `varchar(20)` | NULLABLE | Phone |
| `email` | `varchar(255)` | NULLABLE | Email |
| `foto_url` | `text` | NULLABLE | Photo URL |
| `mata_pelajaran` | `varchar(100)` | NULLABLE | Subject specialty |
| `jabatan` | `varchar(100)` | NULLABLE | Position (e.g., Wali Kelas) |
| `status` | `varchar(20)` | DEFAULT `'aktif'` | `aktif`, `pensiun`, `keluar` |
| `is_active` | `boolean` | DEFAULT `true` | Active flag |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `kelas` — Class/Classroom

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `unit_id` | `uuid` | FK → `unit.id`, NOT NULL | School unit |
| `nama_kelas` | `varchar(50)` | NOT NULL | Class name (e.g., `7A`) |
| `tingkat` | `varchar(10)` | NOT NULL | Grade level (e.g., `7`) |
| `tahun_ajaran` | `varchar(9)` | NOT NULL | Academic year (e.g., `2024/2025`) |
| `wali_kelas_id` | `uuid` | FK → `guru.id`, NULLABLE | Homeroom teacher |
| `kapasitas` | `integer` | DEFAULT `30` | Max students |
| `is_active` | `boolean` | DEFAULT `true` | Active flag |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `absensi` — Attendance

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `siswa_id` | `uuid` | FK → `siswa.id`, NOT NULL | Student |
| `kelas_id` | `uuid` | FK → `kelas.id`, NOT NULL | Class |
| `tanggal` | `date` | NOT NULL | Attendance date |
| `status` | `varchar(20)` | NOT NULL | `hadir`, `sakit`, `izin`, `alpha` |
| `keterangan` | `text` | NULLABLE | Notes |
| `dicatat_oleh` | `uuid` | FK → `guru.id`, NULLABLE | Recorded by |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |

### `nilai` — Grade/Score

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `siswa_id` | `uuid` | FK → `siswa.id`, NOT NULL | Student |
| `kelas_id` | `uuid` | FK → `kelas.id`, NOT NULL | Class |
| `mata_pelajaran` | `varchar(100)` | NOT NULL | Subject name |
| `jenis_nilai` | `varchar(20)` | NOT NULL | `tugas`, `uts`, `uas`, `harian` |
| `nilai` | `decimal(5,2)` | NOT NULL | Score (0-100) |
| `semester` | `varchar(20)` | NOT NULL | `ganjil` / `genap` |
| `tahun_ajaran` | `varchar(9)` | NOT NULL | Academic year |
| `keterangan` | `text` | NULLABLE | Notes |
| `dicatat_oleh` | `uuid` | FK → `guru.id`, NULLABLE | Recorded by |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `raport` — Report Card

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `siswa_id` | `uuid` | FK → `siswa.id`, NOT NULL | Student |
| `kelas_id` | `uuid` | FK → `kelas.id`, NOT NULL | Class |
| `semester` | `varchar(20)` | NOT NULL | `ganjil` / `genap` |
| `tahun_ajaran` | `varchar(9)` | NOT NULL | Academic year |
| `nilai_rata` | `decimal(5,2)` | NULLABLE | Average grade |
| `peringkat` | `integer` | NULLABLE | Class rank |
| `catatan_wali` | `text` | NULLABLE | Homeroom teacher notes |
| `catatan_kepala` | `text` | NULLABLE | Principal notes |
| `status` | `varchar(20)` | DEFAULT `'draft'` | `draft`, `published` |
| `published_at` | `timestamptz` | NULLABLE | Publish timestamp |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `tagihan` — Bill/Invoice

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `siswa_id` | `uuid` | FK → `siswa.id`, NOT NULL | Student |
| `jenis_tagihan` | `varchar(50)` | NOT NULL | `spp`, `uang_gedung`, `seragam`, `lainnya` |
| `deskripsi` | `text` | NOT NULL | Bill description |
| `jumlah` | `decimal(15,2)` | NOT NULL | Amount (IDR) |
| `jatuh_tempo` | `date` | NOT NULL | Due date |
| `status` | `varchar(20)` | DEFAULT `'belum_bayar'` | `belum_bayar`, `lunas`, `sebagian` |
| `jumlah_dibayar` | `decimal(15,2)` | DEFAULT `0` | Amount paid |
| `semester` | `varchar(20)` | NULLABLE | Semester |
| `tahun_ajaran` | `varchar(9)` | NULLABLE | Academic year |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `pembayaran` — Payment

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `tagihan_id` | `uuid` | FK → `tagihan.id`, NOT NULL | Linked invoice |
| `siswa_id` | `uuid` | FK → `siswa.id`, NOT NULL | Student |
| `jumlah` | `decimal(15,2)` | NOT NULL | Payment amount |
| `metode` | `varchar(50)` | NOT NULL | `transfer`, `tunai`, `ewallet`, `va` |
| `bukti_url` | `text` | NULLABLE | Payment proof (image) |
| `tanggal_bayar` | `date` | NOT NULL | Payment date |
| `status` | `varchar(20)` | DEFAULT `'pending'` | `pending`, `verified`, `rejected` |
| `dicatat_oleh` | `uuid` | FK → `guru.id`, NULLABLE | Recorded by |
| `catatan` | `text` | NULLABLE | Notes |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `donasi` — Donation

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `donatur_nama` | `varchar(255)` | NOT NULL | Donor name |
| `donatur_email` | `varchar(255)` | NULLABLE | Donor email |
| `donatur_telepon` | `varchar(20)` | NULLABLE | Donor phone |
| `user_id` | `uuid` | FK → `auth.users.id`, NULLABLE | Registered user |
| `jumlah` | `decimal(15,2)` | NOT NULL | Amount (IDR) |
| `jenis` | `varchar(50)` | NOT NULL | `zakat`, `infaq`, `sedekah`, `wakaf`, `lainnya` |
| `metode` | `varchar(50)` | NOT NULL | Payment method |
| `pesan` | `text` | NULLABLE | Donor message |
| `is_anonymous` | `boolean` | DEFAULT `false` | Anonymous donation |
| `status` | `varchar(20)` | DEFAULT `'pending'` | `pending`, `verified`, `rejected` |
| `tanggal` | `date` | NOT NULL | Donation date |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |

### `pendaftaran` — Registration/Enrollment

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `unit_id` | `uuid` | FK → `unit.id`, NOT NULL | Target unit |
| `nama_lengkap` | `varchar(255)` | NOT NULL | Student name |
| `nama_ortu` | `varchar(255)` | NOT NULL | Parent name |
| `telepon` | `varchar(20)` | NOT NULL | Contact phone |
| `email` | `varchar(255)` | NULLABLE | Contact email |
| `tanggal_lahir` | `date` | NULLABLE | Date of birth |
| `jenis_kelamin` | `varchar(1)` | NULLABLE | `L` / `P` |
| `alamat` | `text` | NULLABLE | Address |
| `asal_sekolah` | `varchar(255)` | NULLABLE | Previous school |
| `tahun_ajaran` | `varchar(9)` | NOT NULL | Target academic year |
| `dokumen_url` | `jsonb` | DEFAULT `[]` | Uploaded documents |
| `status` | `varchar(20)` | DEFAULT `'menunggu'` | `menunggu`, `diterima`, `ditolak` |
| `catatan` | `text` | NULLABLE | Admin notes |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

### `broadcast` — Broadcast Message

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `judul` | `varchar(255)` | NOT NULL | Subject |
| `isi` | `text` | NOT NULL | Message body |
| `tipe` | `varchar(20)` | NOT NULL | `email`, `wa`, `in_app` |
| `target_role` | `varchar(50)` | NOT NULL | Target: `siswa`, `ortu`, `guru`, `all` |
| `target_kelas_id` | `uuid` | FK → `kelas.id`, NULLABLE | Specific class target |
| `pengirim_id` | `uuid` | NOT NULL | Sender user ID |
| `status` | `varchar(20)` | DEFAULT `'draft'` | `draft`, `sent`, `failed` |
| `sent_at` | `timestamptz` | NULLABLE | Send timestamp |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |

### `pengumuman` — Announcement

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | `uuid` | PK | Unique identifier |
| `lembaga_id` | `uuid` | FK → `lembaga.id`, NOT NULL | Tenant |
| `unit_id` | `uuid` | FK → `unit.id`, NULLABLE | Specific unit (null = all) |
| `judul` | `varchar(255)` | NOT NULL | Title |
| `isi` | `text` | NOT NULL | Content (Markdown) |
| `gambar_url` | `text` | NULLABLE | Cover image |
| `kategori` | `varchar(50)` | NULLABLE | `akademik`, `keuangan`, `umum`, `kegiatan` |
| `is_urgent` | `boolean` | DEFAULT `false` | Urgent flag |
| `is_published` | `boolean` | DEFAULT `false` | Publish status |
| `published_at` | `timestamptz` | NULLABLE | Publish date |
| `expires_at` | `timestamptz` | NULLABLE | Expiration date |
| `penulis_id` | `uuid` | NOT NULL | Author user ID |
| `created_at` | `timestamptz` | DEFAULT `now()` | Created |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Updated |

---

## 🔒 RLS Policies

### Policy Architecture

All RLS policies are defined in Supabase and enforced at the database level. The application sets the RLS context via JWT claims and session variables.

### Core Policies

```sql
-- Enable RLS on all tables
ALTER TABLE siswa ENABLE ROW LEVEL SECURITY;
ALTER TABLE guru ENABLE ROW LEVEL SECURITY;
-- ... (all tables)

-- Tenant isolation policy
CREATE POLICY "tenant_isolation" ON siswa
  FOR ALL
  USING (lembaga_id = (current_setting('app.current_lembaga'))::uuid);

-- Super admin bypass
CREATE POLICY "super_admin_bypass" ON lembaga
  FOR ALL
  USING (current_setting('app.current_role') = 'super_admin');

-- Unit-level isolation for staff
CREATE POLICY "unit_isolation" ON siswa
  FOR SELECT
  USING (
    unit_id IN (
      SELECT unit_id FROM guru WHERE user_id = auth.uid()
    )
  );

-- Students can view own data
CREATE POLICY "student_own_data" ON siswa
  FOR SELECT
  USING (user_id = auth.uid());

-- Parents can view children's data
CREATE POLICY "parent_children_data" ON siswa
  FOR SELECT
  USING (ortu_id IN (
    SELECT id FROM ortu WHERE user_id = auth.uid()
  ));
```

### Policy Summary Table

| Table | Super Admin | Admin Lembaga | Admin Unit | Guru | Siswa | Ortu |
|-------|:-----------:|:------------:|:----------:|:----:|:-----:|:----:|
| `lembaga` | Full CRUD | Read own | — | — | — | — |
| `unit` | Full CRUD | CRUD own | Read own | — | — | — |
| `siswa` | Full CRUD | CRUD own lembaga | CRUD own unit | Read/Write own unit | Read self | Read children |
| `guru` | Full CRUD | CRUD own lembaga | CRUD own unit | Read self | — | — |
| `kelas` | Full CRUD | CRUD own lembaga | CRUD own unit | Read own unit | Read own | Read children's |
| `nilai` | Full CRUD | CRUD own lembaga | CRUD own unit | CRUD own | Read self | Read children |
| `absensi` | Full CRUD | CRUD own lembaga | CRUD own unit | CRUD own | Read self | Read children |
| `tagihan` | Full CRUD | CRUD own lembaga | CRUD own unit | — | Read self | Read/Process children |
| `pembayaran` | Full CRUD | CRUD own lembaga | CRUD own unit | — | Read self | Read/Create children |
| `donasi` | Full CRUD | Read own lembaga | — | — | — | Create |
| `pengumuman` | Full CRUD | CRUD own lembaga | CRUD own unit | Read/Write own unit | Read published | Read published |

---

## 🔄 Migration Workflow

### Drizzle Kit Configuration

```typescript
// drizzle.config.ts
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './packages/database/schema/*',
  out: './packages/database/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  migrations: {
    prefix: 'timestamp',
  },
})
```

### Migration Commands

```bash
# Generate migration from schema changes
pnpm db:generate

# Apply migration to database
pnpm db:migrate

# Push schema directly (dev only, skips migration file)
pnpm db:push

# Open Drizzle Studio (visual DB browser)
pnpm db:studio

# Reset database (WARNING: drops all data)
pnpm db:reset
```

### Migration Workflow

1. **Modify schema** in `packages/database/schema/*.ts`
2. **Generate migration**: `pnpm db:generate`
3. **Review generated SQL** in `packages/database/migrations/`
4. **Test locally**: `pnpm db:migrate`
5. **Commit both** schema and migration files
6. **CI/CD applies** migration on deploy

### Best Practices

- Never modify a migration that has been applied to production
- Always test migrations on a copy of production data
- Use transactions for complex migrations
- Add data migrations as separate migration files

---

## 🔌 Connection Pooling

### Supabase Connection Modes

| Mode | URL Pattern | Use Case |
|------|------------|----------|
| **Direct** | `db.xxxx.supabase.co:5432` | Drizzle migrations, admin scripts |
| **Transaction** | `aws-0-xxx.pooler.supabase.com:6543` | API routes (short-lived connections) |
| **Session** | `aws-0-xxx.pooler.supabase.com:5432` | Long-lived connections (rare) |

### Recommended Setup

```env
# For Drizzle migrations & db:push (direct connection)
DATABASE_URL=postgresql://postgres:***@db.xxxx.supabase.co:5432/postgres

# For app runtime (transaction pooler — recommended)
DATABASE_POOL_URL=postgresql://postgres.xxxx:***@aws-0-xxx.pooler.supabase.com:6543/postgres
```

### Connection Pool Sizing

| App | Pool Size | Reasoning |
|-----|-----------|-----------|
| `core` | 10–20 | High traffic, many concurrent users |
| `web` | 5–10 | Public pages, mostly reads |
| `owner` | 5 | Low traffic, admin only |
| `jamaah` | 5–10 | Moderate traffic |
| `landing` | 0 | Static, no DB access |

### Client Setup

```typescript
// packages/database/client.ts
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

// Direct connection (for migrations)
export const migrationClient = postgres(process.env.DATABASE_URL!)

// Pooled connection (for app runtime)
const poolClient = postgres(process.env.DATABASE_POOL_URL!, {
  max: 10,
  idle_timeout: 20,
  connect_timeout: 10,
})

export const db = drizzle(poolClient)
```
