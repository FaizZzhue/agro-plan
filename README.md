# AgroPlan — Smart Plantation Production Forecasting & Operational Planning System

> **IT Competition 2026 — Cabang Web Development (Subtema: Pertanian dan Ketahanan Pangan)**  
> **Tim Dak Lemak Eror:** Achmad Faiz Yudha Ramadhan (`2428240113`) & Wasilah Maulia (`2327240119`)

## Tautan Evaluasi & Demo

- **Live Demo URL (Vercel):** `[TBD — diisi setelah deploy produksi]`
- **ML Engine Health Endpoint (Railway/Render):** `[TBD — diisi setelah deploy produksi]`
- **Video Demo YouTube (Cadangan):** `[TBD — tautan video demo end-to-end]`

---

## Ringkasan Masalah & Solusi

Pengelolaan perkebunan kelapa sawit skala blok/afdeling kerap terkendala oleh tiga tantangan: (1) kesalahan pencatatan produksi bulanan yang merusak analisis, (2) prediksi hasil panen Tandan Buah Segar (TBS) yang masih manual tanpa penjelasan faktor penyebab, serta (3) kesenjangan antara angka prediksi panen dengan perencanaan jumlah tenaga pemanen (HK) dan armada truk angkut.

**AgroPlan** menyatukan seluruh siklus tersebut dalam satu platform web berbasis **RBAC 4 peran**:
1. **Master Blok & Input Produksi Fleksibel:** Input manual dan unggah CSV dengan validasi Zod baris-per-baris serta penyimpanan kolom tambahan dinamis ke `extraFeatures` (`JSONB`).
2. **Deteksi Anomali Hibrida (*Rule-based* + *Isolation Forest*):** Menandai anomali pencatatan dengan alasan Bahasa Indonesia untuk ditinjau manusia (`CONFIRMED_VALID` / `REJECTED` + koreksi tonase) tanpa menghapus data secara otomatis.
3. **Pelatihan & Komparasi Model (`Random Forest` vs `XGBoost`):** Pembagian *train/test* kronologis penuh per bulan (*period-level split*, bebas *data leakage*) dengan metrik `MAE`, `RMSE`, `MAPE`, dan `R²`.
4. **Prediksi TBS & Explainable AI (SHAP Non-Teknis):** Inferensi tunggal maupun *batch* seluruh blok lengkap dengan **grafik diverging SHAP**, agregasi `Pola Musiman (<Nama Bulan>)`, rentang prediksi 80% (`±1.28 × RMSE`), narasi Bahasa Indonesia, serta *graceful fallback* saat container ML mengalami *cold start*.
5. **Kalkulator Tenaga Pemanen & Armada + Analisis Produktivitas:** Perhitungan deterministik instan kebutuhan HK pemanen, ritase harian, dan unit truk; evaluasi *Prediksi vs Realisasi*; serta pemetaan produktivitas antarblok (`ton/ha`) berdasarkan kelompok umur tanaman.
6. **Dashboard Eksekutif & Operasional RBAC 4 Peran:** KPI terkurasi, tren historis vs proyeksi, top/bottom produktivitas blok, daftar anomali terbuka, dan status mesin ML secara langsung.

> **Transparansi Dataset:** Dataset demo bawaan pada repositori ini (`sample-data/demo_agroplan_20blok_36bulan.csv` dan data `seed.ts`) berlabel eksplisit **Simulasi Demo Terkalibrasi** untuk pengujian dan presentasi. Parser CSV (`extraFeatures`) dirancang fleksibel agar dapat langsung menerima dataset perkebunan aktual maupun dataset riset Mendeley tanpa merombak skema basis data.

---

## Arsitektur Sistem (Decoupled 2-Service Monorepo)

```mermaid
flowchart LR
    User["Browser Pengguna<br/>(4 Peran RBAC)"] -->|Auth.js Session Cookie| Web["apps/web<br/>Next.js App Router + BFF + Prisma"]
    Web -->|DATABASE_URL / DIRECT_URL| DB["Supabase PostgreSQL<br/>& Storage"]
    Web -->|Server-to-Server + X-Internal-Key| ML["apps/ml-api<br/>Python FastAPI + scikit-learn + XGBoost + SHAP"]
    ML -->|Artefak .joblib| DB
```

```text
AgroPlan/
├── docs/                  # Spesifikasi: PRD.md, ERD.md, API-CONTRACT.md
├── apps/
│   ├── web/               # Next.js 15 (App Router), TS, Tailwind v4, shadcn/ui, Recharts, Auth.js v5, Zod, Prisma
│   └── ml-api/            # Python 3.12 FastAPI, pandas, scikit-learn, xgboost, shap, joblib + Dockerfile
├── sample-data/           # Template CSV, data uji validasi/anomali, dan dataset referensi
├── docker-compose.yml     # Orkestrasi lokal (ml-api + profil opsional local-db)
└── .env.example           # Template seluruh environment variables
```

- **Keamanan:** Seluruh Route Handler mutasi dan ML menegakkan RBAC di sisi server (`requireRole`). Browser tidak pernah menghubungi `apps/ml-api` secara langsung; komunikasi Next.js → FastAPI dilindungi header `X-Internal-Key` dengan verifikasi *constant-time* (`hmac.compare_digest`, *fail-closed*).
- **Dokumentasi Teknis:** [PRD](docs/PRD.md) · [ERD](docs/ERD.md) · [API Contract](docs/API-CONTRACT.md)

---

## Akun Demo (RBAC 4 Peran)

Dibuat secara idempoten melalui `pnpm --dir apps/web exec prisma db seed` (kata sandi default `AgroPlan2026!`, dapat diubah melalui env `SEED_DEMO_PASSWORD`):

| Peran | Email | Password Default | Hak Akses Utama |
|---|---|---|---|
| `ADMIN` | `admin@agroplan.local` | `AgroPlan2026!` | Kelola blok, input/CSV, review anomali, **latih & aktifkan model ML**, kelola parameter operasional |
| `PENGELOLA` | `pengelola@agroplan.local` | `AgroPlan2026!` | Analitik eksekutif, aktifkan model, prediksi SHAP, kelola parameter pemanen & armada, review anomali |
| `SUPERVISOR` | `supervisor@agroplan.local` | `AgroPlan2026!` | Tinjauan & resolusi anomali, prediksi TBS & SHAP, monitoring rencana operasional & produktivitas |
| `PETUGAS_PENCATAT` | `petugas@agroplan.local` | `AgroPlan2026!` | Input produksi bulanan manual & unggah CSV fleksibel, pantau status validasi/anomali |

---

## Panduan Instalasi & Menjalankan Lokal

### Prasyarat
- Node.js `>= 20` dan `pnpm`
- Python `3.12` (atau Docker Desktop)
- Proyek Supabase (PostgreSQL + Storage), atau jalankan PostgreSQL lokal via `docker compose --profile local-db up -d`

### Langkah 1 — Konfigurasi Environment
Salin `.env.example` ke dua lokasi:
1. Root `.env` (untuk `docker-compose.yml` dan `apps/ml-api`)
2. **`apps/web/.env`** (dibaca langsung oleh Prisma CLI untuk `prisma migrate` & `prisma db seed` serta Next.js)

Pastikan `ML_API_INTERNAL_KEY` di kedua layanan bernilai sama dan acak kuat.

### Langkah 2 — Instalasi Web, Migrasi Database & Seed Demo
```bash
pnpm --dir apps/web install
pnpm --dir apps/web exec prisma validate
pnpm --dir apps/web exec prisma migrate dev --name init
pnpm --dir apps/web exec prisma db seed
```

### Langkah 3 — Jalankan Layanan ML (`apps/ml-api`)
**Opsi A (Python lokal):**
```bash
pip install -r apps/ml-api/requirements.txt
cd apps/ml-api
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
**Opsi B (Docker Compose):**
```bash
docker compose up --build ml-api
```

### Langkah 4 — Jalankan Aplikasi Web (`apps/web`)
```bash
pnpm --dir apps/web dev
```
Buka `http://localhost:3000/login` dan cek kesehatan integrasi pada `http://localhost:3000/api/health`.

---

## Panduan Deployment Produksi (Supabase → Docker ML API → Vercel)

1. **Supabase (Database & Storage):**
   - Buat proyek Supabase, buat bucket Storage (default `agroplan-artifacts`), lalu catat `DATABASE_URL` (Transaction Pooler port `6543` dengan `?pgbouncer=true`) dan `DIRECT_URL` (Direct Connection port `5432`).
   - Terapkan migrasi produksi & seed demo dari mesin lokal (dengan `apps/web/.env` mengarah ke Supabase produksi):
     ```bash
     pnpm --dir apps/web exec prisma migrate deploy
     pnpm --dir apps/web exec prisma db seed
     ```
2. **ML Engine (`apps/ml-api` di Railway / Render):**
   - Deploy dari direktori `apps/ml-api` menggunakan `apps/ml-api/Dockerfile` (mendukung `${PORT:-8000}` dinamis dan sudah membundel `artifacts/baseline/baseline-model.joblib` untuk keamanan *cold start*).
   - Isi env var: `ML_API_INTERNAL_KEY`, `ALLOWED_ORIGINS` (URL Vercel), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`.
   - Verifikasi `GET https://<ml-api-url>/health` mengembalikan `status: "ok"`.
3. **Web & BFF (`apps/web` di Vercel):**
   - Import repositori GitHub di Vercel dengan **Root Directory:** `apps/web`.
   - Build command otomatis menjalankan `prisma generate && next build` (termasuk `postinstall`).
   - Isi env var: `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `AUTH_URL`, `AUTH_TRUST_HOST=true`, `ML_API_URL`, `ML_API_INTERNAL_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`, dan `NEXT_PUBLIC_SHOW_DEMO_CREDENTIALS=true` (untuk memudahkan juri saat evaluasi).
