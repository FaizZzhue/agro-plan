# AgroPlan — Smart Plantation Production Forecasting & Operational Planning System

> **IT Competition 2026 — Cabang Web Development (Subtema: Pertanian dan Ketahanan Pangan)**  
> **Tim Dak Lemak Eror:** Achmad Faiz Yudha Ramadhan (`2428240113`) & Wasilah Maulia (`2327240119`)

AgroPlan adalah aplikasi web perencanaan produksi perkebunan kelapa sawit yang menggabungkan pencatatan produksi bulanan per blok, deteksi anomali otomatis (*Isolation Forest*), pelatihan & evaluasi komparatif model (*Random Forest* vs *XGBoost* dengan *time-based split*), prediksi Tandan Buah Segar (TBS) dengan penjelasan SHAP non-teknis, serta kalkulasi kebutuhan tenaga pemanen dan armada angkut berbasis RBAC 4 peran.

---

## Arsitektur Sistem (Decoupled 2-Service Monorepo)

```text
AgroPlan/
├── docs/                  # Spesifikasi inti: PRD.md, ERD.md, API-CONTRACT.md
├── apps/
│   ├── web/               # Next.js (App Router), TS, Tailwind, shadcn/ui, Recharts, Auth.js, Zod, Prisma ORM
│   └── ml-api/            # Python FastAPI (pandas, scikit-learn, xgboost, shap, joblib) + Dockerfile
├── sample-data/           # Template CSV fleksibel & contoh dataset produksi bulanan
├── docker-compose.yml     # Orkestrasi lokal (ml-api + profil opsional local-db)
└── .env.example           # Template seluruh environment variables
```

- **Alur Komunikasi:** `Browser → apps/web (Next.js Route Handlers / BFF) → apps/ml-api (FastAPI)` dengan proteksi header `X-Internal-Key` dan mekanisme fallback saat *cold start*.
- **Database & Storage:** PostgreSQL + Supabase Storage (`DATABASE_URL` pooling, `DIRECT_URL` migrasi, penyimpanan CSV unggahan dan artefak model `.joblib`).
- **Spesifikasi Lengkap:**
  - [PRD](docs/PRD.md)
  - [ERD](docs/ERD.md)
  - [API Contract](docs/API-CONTRACT.md)

---

## Cara Menjalankan Lokal

> **Status Saat Ini:** Repositori sedang berada di tahap **Dokumentasi & Fondasi**. Perintah bootstrap `apps/web` dan `apps/ml-api` di bawah ini akan aktif sepenuhnya setelah tahap implementasi dimulai.

### 1. Prasyarat
- Node.js `>= 20` & `pnpm`
- Python `3.12` (atau Docker Desktop untuk menjalankan `ml-api`)
- Proyek Supabase (PostgreSQL + Storage) atau Docker profile `local-db`

### 2. Konfigurasi Environment
Salin `.env.example` menjadi `.env` (untuk `docker-compose.yml`) dan `apps/web/.env.local`, lalu lengkapi nilainya:
- `DATABASE_URL`, `DIRECT_URL`
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`
- `AUTH_SECRET`, `AUTH_URL`
- `ML_API_URL`, `ML_API_INTERNAL_KEY`, `ALLOWED_ORIGINS`

### 3. Jalankan Layanan ML (`apps/ml-api`)
Menggunakan Docker Compose:
```bash
docker compose up --build ml-api
```
*(Opsional: tambahkan `--profile local-db` untuk PostgreSQL lokal.)*

### 4. Jalankan Web & BFF (`apps/web`)
```bash
pnpm --dir apps/web install
pnpm --dir apps/web prisma validate
pnpm --dir apps/web prisma migrate dev --name init
pnpm --dir apps/web prisma db seed
pnpm --dir apps/web dev
```

---

## Akun Demo (RBAC 4 Peran)

Dibuat secara idempoten melalui `pnpm --dir apps/web prisma db seed` (kata sandi default `AgroPlan2026!`, dapat diubah via `SEED_DEMO_PASSWORD`):

| Peran | Email | Password Default | Akses Utama |
|---|---|---|---|
| `ADMIN` | `admin@agroplan.local` | `AgroPlan2026!` | Manajemen user, blok, parameter operasional, training & aktivasi model |
| `PENGELOLA` | `pengelola@agroplan.local` | `AgroPlan2026!` | Analitik eksekutif, training model, prediksi SHAP, rencana pemanen & armada |
| `SUPERVISOR` | `supervisor@agroplan.local` | `AgroPlan2026!` | Review & resolusi anomali, monitoring prediksi & kebutuhan operasional |
| `PETUGAS_PENCATAT` | `petugas@agroplan.local` | `AgroPlan2026!` | Input produksi bulanan manual & unggah CSV, cek status validasi |

---

## Live Demo

- **Web App (Vercel):** *(TBD — target deploy Hari 10 / 26 Desember 2026)*
- **ML API Health (Railway/Render):** *(TBD — target deploy Hari 10 / 26 Desember 2026)*
