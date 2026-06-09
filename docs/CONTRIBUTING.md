# 🤝 Contributing to Qalam.id

> Thank you for your interest in contributing! This guide will help you get started.

---

## 📖 Table of Contents

- [Getting Started](#-getting-started)
- [Development Setup](#-development-setup)
- [Branch Naming](#-branch-naming)
- [Commit Convention](#-commit-convention)
- [Pull Request Process](#-pull-request-process)
- [Code Review Checklist](#-code-review-checklist)
- [Architecture Rules](#-architecture-rules)
- [File Naming Rules](#-file-naming-rules)
- [Testing Requirements](#-testing-requirements)
- [Documentation Requirements](#-documentation-requirements)

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 20.x
- pnpm ≥ 9.x
- Git
- Supabase account (for local dev)

### Development Setup

1. **Fork the repository** on GitHub

2. **Clone your fork:**
   ```bash
   git clone https://github.com/<your-username>/qalam-id.git
   cd qalam-id
   ```

3. **Add upstream remote:**
   ```bash
   git remote add upstream https://github.com/qalam-id/qalam-id.git
   ```

4. **Install dependencies:**
   ```bash
   pnpm install
   ```

5. **Set up environment:**
   ```bash
   cp .env.example .env.local
   # Fill in your Supabase credentials
   ```

6. **Set up database:**
   ```bash
   pnpm db:push
   pnpm db:seed
   ```

7. **Start development:**
   ```bash
   pnpm dev
   ```

---

## 🌿 Branch Naming

Use the following format: `{type}/{short-description}`

| Prefix | Use Case | Example |
|--------|----------|---------|
| `feat/` | New feature | `feat/student-attendance` |
| `fix/` | Bug fix | `fix/login-redirect-loop` |
| `chore/` | Maintenance | `chore/update-dependencies` |
| `docs/` | Documentation | `docs/api-endpoints` |
| `refactor/` | Code refactoring | `refactor-auth-middleware` |
| `test/` | Adding tests | `test-student-crud` |
| `style/` | UI/styling changes | `style/dashboard-layout` |
| `perf/` | Performance improvement | `perf-query-optimization` |

### Rules

- Use **lowercase** and **kebab-case**
- Keep descriptions short but meaningful
- Include ticket/issue number if applicable: `feat/STU-123-add-bulk-import`

---

## 📝 Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/).

### Format

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(siswa): add bulk import` |
| `fix` | Bug fix | `fix(auth): resolve token refresh` |
| `docs` | Documentation | `docs(readme): update setup guide` |
| `style` | Formatting (no code change) | `style: run prettier` |
| `refactor` | Code restructuring | `refactor(kelas): extract hook` |
| `test` | Adding/fixing tests | `test(siswa): add unit tests` |
| `chore` | Maintenance | `chore(deps): bump next to 15.1` |
| `perf` | Performance | `perf(dashboard): lazy load charts` |
| `ci` | CI/CD changes | `ci: add deploy workflow` |
| `build` | Build system changes | `build: configure turbo pipeline` |
| `revert` | Revert commit | `revert: feat(siswa): add import` |

### Scopes

Use the app or package name as scope:

```
apps:    landing, owner, core, web, jamaah
packages: ui, database, auth, media, seo, email, pwa, config, utils
```

### Examples

```bash
feat(core): add student attendance page
fix(auth): handle expired JWT gracefully
docs(architecture): update multi-tenant diagram
refactor(packages/ui): split DataTable into atoms
test(core): add unit tests for nilai queries
chore: update turbo to latest version
```

---

## 🔄 Pull Request Process

### 1. Before Opening a PR

- [ ] Rebase on latest `main`: `git rebase upstream/main`
- [ ] Run all checks locally:
  ```bash
  pnpm lint
  pnpm type-check
  pnpm test
  pnpm build
  ```
- [ ] Write/update tests for your changes
- [ ] Update documentation if needed

### 2. PR Title

Follow the same conventional commit format:

```
feat(core): add student bulk import feature
fix(auth): resolve redirect loop on token expiry
```

### 3. PR Description Template

```markdown
## What does this PR do?

Brief description of changes.

## Type of Change

- [ ] 🐛 Bug fix
- [ ] ✨ New feature
- [ ] 🔨 Refactor
- [ ] 📝 Documentation
- [ ] 🧪 Tests
- [ ] 🎨 Style/UI

## Screenshots (if applicable)

## Checklist

- [ ] Code follows the atomic architecture rules
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.log or debug code left
- [ ] Types are properly defined
```

### 4. Review Process

1. Open PR against `main`
2. Automated checks must pass (lint, type-check, tests, build)
3. At least **1 approval** required
4. Address all review comments
5. Squash and merge

---

## ✅ Code Review Checklist

### For Reviewers

- [ ] **Architecture**: Follows atomic design (data/logic/ui separation)?
- [ ] **Size**: No component exceeds 200 LOC?
- [ ] **Types**: All props and returns are typed?
- [ ] **Security**: No hardcoded secrets, proper RLS coverage?
- [ ] **Performance**: No unnecessary re-renders, proper memoization?
- [ ] **Accessibility**: Proper aria labels, keyboard navigation?
- [ ] **Error Handling**: Errors are caught and displayed gracefully?
- [ ] **Tests**: Adequate coverage for new functionality?
- [ ] **Naming**: Follows file naming conventions?
- [ ] **Imports**: Uses barrel exports from packages?

---

## 🏗 Architecture Rules

### Atomic Component Size

| Metric | Target | Maximum | Action if Exceeded |
|--------|--------|---------|-------------------|
| LOC per file | 120–150 | 200 | Split into sub-components |
| Props per component | 3–5 | 8 | Group into config object |
| Hooks per component | 2–3 | 5 | Extract to custom hook |
| Nesting depth | 2–3 | 4 | Extract child components |

### Separation of Concerns

```
feature/
├── ui/         ✅ Presentational only, receives props
│               ❌ No API calls, no business logic
│
├── logic/      ✅ Hooks, Zustand stores, business rules
│               ❌ No JSX, no styling
│
└── data/       ✅ API calls, Drizzle queries, type definitions
                ❌ No React, no UI logic
```

### Rules

1. **Never mix data fetching with rendering.** UI components receive data via props.
2. **Never import from `data/` directly in `ui/`.** Always go through `logic/`.
3. **Each file exports one thing.** One component, one hook, one function.
4. **Use barrel exports** (`index.ts`) for public APIs.
5. **Keep components pure.** Same input → same output.

---

## 📁 File Naming Rules

| Type | Convention | Example |
|------|-----------|---------|
| React Components | PascalCase | `StudentCard.tsx` |
| Hooks | camelCase, `use` prefix | `useStudentList.ts` |
| Utilities | camelCase | `formatCurrency.ts` |
| Types | PascalCase in `.types.ts` | `Student.types.ts` |
| Tests | `*.test.tsx` / `*.spec.ts` | `StudentCard.test.tsx` |
| API Routes | `route.ts` | `api/siswa/route.ts` |
| Pages | `page.tsx` | `siswa/page.tsx` |
| Layouts | `layout.tsx` | `siswa/layout.tsx` |
| DB Schemas | Plural camelCase | `siswa.ts` |
| Migrations | Timestamp prefix | `20240101_init.sql` |

---

## 🧪 Testing Requirements

### Unit Tests (Vitest)

Required for:
- All utility functions in `packages/utils`
- All custom hooks in `packages/*/hooks`
- All business logic in `features/*/logic`
- All data layer functions in `features/*/data`

```typescript
// Example: packages/utils/src/formatCurrency.test.ts
import { describe, it, expect } from 'vitest'
import { formatCurrency } from './formatCurrency'

describe('formatCurrency', () => {
  it('formats IDR correctly', () => {
    expect(formatCurrency(150000)).toBe('Rp 150.000')
  })

  it('handles zero', () => {
    expect(formatCurrency(0)).toBe('Rp 0')
  })
})
```

### E2E Tests (Playwright)

Required for:
- Authentication flows (login, register, logout)
- Critical user journeys (create student, input nilai, process payment)
- Multi-tenant isolation (verify data doesn't leak between tenants)

```typescript
// Example: e2e/auth/login.spec.ts
import { test, expect } from '@playwright/test'

test('admin can login and see dashboard', async ({ page }) => {
  await page.goto('/login')
  await page.fill('[name="email"]', 'admin@test.com')
  await page.fill('[name="password"]', 'password123')
  await page.click('button[type="submit"]')
  await expect(page).toHaveURL('/dashboard')
})
```

### Running Tests

```bash
# Unit tests
pnpm test

# Unit tests with watch mode
pnpm test:watch

# Unit tests with coverage
pnpm test:coverage

# E2E tests
pnpm test:e2e

# E2E tests with UI
pnpm test:e2e:ui
```

---

## 📖 Documentation Requirements

### When to Update Docs

| Change Type | Documentation Required |
|------------|----------------------|
| New feature | Update README, add to relevant doc |
| API change | Update API docs |
| DB schema change | Update `DATABASE.md` |
| New env variable | Update `.env.example` and README |
| Architecture change | Update `ARCHITECTURE.md` |
| Deployment change | Update `DEPLOYMENT.md` |

### Code Documentation

```typescript
/**
 * Calculates the average nilai (grade) for a student across all subjects.
 *
 * @param siswaId - The student's UUID
 * @param semester - Semester identifier (e.g., "2024-ganjil")
 * @returns Promise resolving to the average grade (0-100)
 *
 * @example
 * const avg = await calculateAverageNilai('uuid-here', '2024-ganjil')
 * // avg => 85.5
 */
export async function calculateAverageNilai(
  siswaId: string,
  semester: string
): Promise<number> {
  // ...
}
```

### Rules

- All exported functions must have JSDoc comments
- All components must have prop type documentation
- Complex business logic must have inline comments explaining *why*
- Keep comments up-to-date with code changes

---

## 🙏 Thank You!

Every contribution matters. Whether it's a bug report, feature request, documentation improvement, or code contribution — thank you for helping make Qalam.id better for Islamic education in Indonesia.

**Questions?** Open a discussion on GitHub or reach out to the maintainers.
