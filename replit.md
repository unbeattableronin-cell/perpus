# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Sistem Perpustakaan (`artifacts/perpustakaan`)
- React + Vite frontend using Bootstrap 5
- Indonesian library management system
- Pages: Login, Beranda, Struktur Organisasi, Pertanyaan Umum, Kategori Buku, Buku, Anggota, Peminjaman, Aktivitas
- Auth: cookie-based session via Express
- Credentials (dev): admin@perpustakaan.id / admin123

### API Server (`artifacts/api-server`)
- Express 5 server
- Routes: /api/auth, /api/books, /api/categories, /api/members, /api/loans, /api/organization, /api/activities, /api/dashboard/stats

## Database Schema

Tables: users, categories, books, members, loans, organization, activities
