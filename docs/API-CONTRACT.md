# API Contract — AgroPlan

Dokumen ini mendefinisikan kontrak REST JSON antara **Next.js BFF Route Handlers (`apps/web`)** dan **FastAPI ML Engine (`apps/ml-api`)**, serta ringkasan endpoint BFF untuk frontend.

---

## 1. Batas Keamanan & Arsitektur Komunikasi

```text
Browser (UI) ──[Auth.js Session Cookie]──▶ apps/web (Next.js Route Handlers / BFF)
                                                    │
                                        [Header: X-Internal-Key]
                                                    ▼
                                           apps/ml-api (FastAPI)
```

1. **Browser tidak pernah memanggil `apps/ml-api` secara langsung.** Seluruh permintaan ML melewati `apps/web/src/app/api/*` dan `apps/web/src/server/services/ml-client.ts`.
2. **Proteksi `X-Internal-Key`:**
   - Semua endpoint FastAPI kecuali `GET /health` mewajibkan header HTTP `X-Internal-Key`.
   - Nilai diambil dari environment variable server-only `ML_API_INTERNAL_KEY` (tidak boleh memakai prefix `NEXT_PUBLIC_`).
   - FastAPI wajib membandingkan kunci menggunakan `hmac.compare_digest(provided_key, expected_key)` (*constant-time comparison*) dan menolak kunci kosong/tidak cocok dengan HTTP `401 Unauthorized`.
3. **Konvensi Error Envelope (Seragam di `apps/web` & `apps/ml-api`):**

```json
{
  "success": false,
  "error": {
    "code": "INVALID_INTERNAL_KEY",
    "message": "Unauthorized internal service request.",
    "details": null
  }
}
```

---

## 2. Kontrak Endpoint FastAPI (`apps/ml-api`)

Base URL internal dikonfigurasi melalui `ML_API_URL` (contoh lokal: `http://localhost:8000`, produksi: URL Railway/Render).

### 2.1 `GET /health`
- **Auth:** Public (untuk healthcheck container & *warm-up ping* dari Next.js; tidak boleh membocorkan secret atau kredensial).
- **Response `200 OK`:**

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "agroplan-ml-api",
    "version": "0.1.0",
    "uptimeSeconds": 142,
    "activeModelLoaded": true,
    "loadedModelVersion": "xgb-20261221-v1"
  }
}
```

---

### 2.2 `POST /anomalies/detect`
Menjalankan deteksi anomali *Isolation Forest* pada kumpulan data produksi bulanan.

- **Auth:** Header `X-Internal-Key: <ML_API_INTERNAL_KEY>`
- **Request Body:**

```json
{
  "contamination": 0.08,
  "records": [
    {
      "recordId": "cm4abc001",
      "blockCode": "AFD1-B01",
      "year": 2025,
      "month": 11,
      "harvestAreaHa": 42.5,
      "tbsTon": 98.4,
      "bunchCount": 6150,
      "avgBunchWeightKg": 16.0,
      "rainfallMm": 230.5,
      "rainDays": 14,
      "fertilizerKg": 4200,
      "extraFeatures": {
        "palmAgeYears": 11
      }
    }
  ]
}
```

- **Aturan Validasi:** Minimal `10` baris pada `records` agar *Isolation Forest* stabil; jika kurang dari `10`, kembalikan `422 Unprocessable Entity` (`code: "INSUFFICIENT_DATA"`).
- **Response `200 OK`:**

```json
{
  "success": true,
  "data": {
    "totalEvaluated": 120,
    "totalAnomalies": 7,
    "anomalies": [
      {
        "recordId": "cm4abc099",
        "anomalyScore": -0.2145,
        "severity": "HIGH",
        "reasonSummary": "Produksi TBS per hektare (4,82 ton/ha) jauh di atas rentang normal blok (1,60–2,45 ton/ha)."
      }
    ]
  }
}
```

---

### 2.3 `POST /models/train`
Melatih dan membandingkan model `RANDOM_FOREST` vs `XGBOOST` menggunakan *time-based split*, lalu menyimpan artefak `.joblib` ke Supabase Storage (atau path artefak yang ditentukan).

- **Auth:** Header `X-Internal-Key: <ML_API_INTERNAL_KEY>`
- **Request Body:**

```json
{
  "trainRatio": 0.8,
  "targetColumn": "tbsTon",
  "artifactPrefix": "models/2026-12-21",
  "records": [
    {
      "blockCode": "AFD1-B01",
      "year": 2023,
      "month": 1,
      "harvestAreaHa": 42.5,
      "tbsTon": 84.2,
      "bunchCount": 5400,
      "avgBunchWeightKg": 15.6,
      "rainfallMm": 210.0,
      "rainDays": 13,
      "fertilizerKg": 4100,
      "extraFeatures": {}
    }
  ]
}
```

- **Aturan Bisnis:**
  - `records` wajib sudah bersih dari `AnomalyFlag.status == REJECTED` (difilter oleh `apps/web` sebelum dikirim).
  - Minimal `24` baris kronologis; jika kurang, kembalikan `422` (`code: "INSUFFICIENT_TRAINING_DATA"`).
  - FastAPI mengurutkan data berdasarkan `(year, month)` dan membagi secara kronologis (`trainRatio` default `0.8`, rentang `0.6–0.9`).
- **Response `200 OK`:**

```json
{
  "success": true,
  "data": {
    "split": {
      "trainStartPeriod": "2022-01",
      "trainEndPeriod": "2024-10",
      "testStartPeriod": "2024-11",
      "testEndPeriod": "2025-10",
      "trainRows": 192,
      "testRows": 48
    },
    "featureColumns": [
      "month",
      "harvestAreaHa",
      "rainfallMm",
      "rainDays",
      "fertilizerKg",
      "tbsTonLag1",
      "tbsTonRolling3"
    ],
    "recommendedAlgorithm": "XGBOOST",
    "models": [
      {
        "versionTag": "rf-20261221-101500",
        "algorithm": "RANDOM_FOREST",
        "artifactPath": "models/2026-12-21/rf-20261221-101500.joblib",
        "metrics": {
          "mae": 4.82,
          "rmse": 6.15,
          "mape": 6.41,
          "r2": 0.874
        }
      },
      {
        "versionTag": "xgb-20261221-101500",
        "algorithm": "XGBOOST",
        "artifactPath": "models/2026-12-21/xgb-20261221-101500.joblib",
        "metrics": {
          "mae": 3.94,
          "rmse": 5.12,
          "mape": 5.18,
          "r2": 0.912
        }
      }
    ]
  }
}
```

---

### 2.4 `POST /predict-explain`
Menghasilkan prediksi TBS per blok untuk periode target beserta kontribusi fitur SHAP yang diterjemahkan ke bahasa operasional non-teknis.

- **Auth:** Header `X-Internal-Key: <ML_API_INTERNAL_KEY>`
- **Request Body:**

```json
{
  "modelVersionTag": "xgb-20261221-101500",
  "artifactPath": "models/2026-12-21/xgb-20261221-101500.joblib",
  "targetYear": 2026,
  "targetMonth": 1,
  "block": {
    "blockCode": "AFD1-B01",
    "harvestAreaHa": 42.5,
    "rainfallMm": 245.0,
    "rainDays": 15,
    "fertilizerKg": 4300,
    "tbsTonLag1": 91.2,
    "tbsTonRolling3": 88.6,
    "extraFeatures": {}
  }
}
```

- **Response `200 OK`:**

```json
{
  "success": true,
  "data": {
    "modelVersionTag": "xgb-20261221-101500",
    "predictedTbsTon": 94.65,
    "lowerBoundTon": 89.53,
    "upperBoundTon": 99.77,
    "baseValueTon": 83.20,
    "narrativeSummary": "Prediksi produksi Blok AFD1-B01 pada Januari 2026 sebesar 94,65 ton TBS, didorong terutama oleh curah hujan optimal dan tren produksi bulan sebelumnya yang kuat.",
    "shapContributions": [
      {
        "featureName": "rainfallMm",
        "featureLabel": "Curah Hujan Bulanan",
        "featureValue": "245 mm",
        "shapValue": 6.42,
        "impactDirection": "POSITIVE",
        "rank": 1,
        "plainExplanation": "Curah hujan 245 mm berada di rentang ideal sehingga mendorong kenaikan estimasi sekitar +6,42 ton."
      },
      {
        "featureName": "tbsTonLag1",
        "featureLabel": "Produksi Bulan Sebelumnya",
        "featureValue": "91,2 ton",
        "shapValue": 5.03,
        "impactDirection": "POSITIVE",
        "rank": 2,
        "plainExplanation": "Capaian panen bulan lalu yang tinggi memperkuat proyeksi sekitar +5,03 ton."
      }
    ]
  }
}
```

---

## 3. Mekanisme Resiliensi & Fallback Cold Start ML

Container `apps/ml-api` pada Railway/Render dapat tidur saat idle dan membutuhkan waktu bangun (*cold start*) 15–45 detik. `apps/web/src/server/services/ml-client.ts` menerapkan kontrak berikut:

1. **Proactive Warm-Up Ping:**
   - Saat pengguna membuka dashboard, `apps/web` memanggil `GET /api/ml/health` (non-blocking) yang meneruskan ping ke `GET /health` FastAPI dengan timeout `5 detik` untuk membangunkan container lebih awal.
2. **Bounded Timeout & Retry Policy:**
   - `/anomalies/detect` & `/predict-explain`: timeout per percobaan `25 detik`, maksimal `1` retry dengan jeda `2 detik` khusus untuk error jaringan / HTTP `502`, `503`, `504`.
   - `/models/train`: timeout `90 detik`, tanpa retry otomatis (mencegah double-training).
3. **Graceful Fallback pada Prediksi (`/api/forecasts/generate`):**
   - Jika FastAPI tetap timeout atau tidak tersedia (`503 ML_SERVICE_UNAVAILABLE`):
     - BFF mencari `ForecastResult` terakhir untuk `blockId` tersebut di PostgreSQL.
     - Jika ada, BFF mengembalikan respons `200 OK` dengan flag `meta.degraded = true`, `meta.fallbackReason = "ML_COLD_START_OR_UNAVAILABLE"`, dan menandai hasil sebagai fallback (UI menampilkan banner kuning yang jujur bahwa data berasal dari proyeksi terakhir sambil menyediakan tombol **Coba Lagi**).
     - Jika belum ada histori prediksi sama sekali, BFF mengembalikan `503 Service Unavailable` dengan pesan ramah dan instruksi mencoba kembali setelah layanan ML siap.

---

## 4. Ringkasan Endpoint Next.js BFF (`apps/web/src/app/api/`)

| Endpoint BFF | Method | Role Diizinkan | Deskripsi Singkat |
|---|---|---|---|
| `/api/auth/[...nextauth]` | `GET`, `POST` | Public | Autentikasi Auth.js Credentials |
| `/api/ml/health` | `GET` | Authenticated | Cek status & warm-up `apps/ml-api` |
| `/api/blocks` | `GET`, `POST` | `GET`: All; `POST`: `ADMIN` | Daftar & tambah master blok |
| `/api/blocks/[id]` | `PATCH`, `DELETE` | `ADMIN`, `PENGELOLA` (`PATCH`) | Ubah / nonaktifkan blok |
| `/api/production` | `GET`, `POST` | `GET`: All; `POST`: `ADMIN`, `PETUGAS_PENCATAT` | Daftar (paginated) & input produksi manual |
| `/api/production/import` | `POST` | `ADMIN`, `PETUGAS_PENCATAT` | Upload CSV fleksibel → Supabase Storage + DB + auto anomaly check |
| `/api/anomalies` | `GET` | All | Daftar anomali terfilter (status, blok, severity) |
| `/api/anomalies/detect` | `POST` | `ADMIN`, `PENGELOLA`, `SUPERVISOR` | Pemicu manual *Isolation Forest* |
| `/api/anomalies/[id]/review` | `PATCH` | `ADMIN`, `PENGELOLA`, `SUPERVISOR` | Setujui (`CONFIRMED_VALID`) atau tolak (`REJECTED`) anomali |
| `/api/models` | `GET` | `ADMIN`, `PENGELOLA`, `SUPERVISOR` | Riwayat & komparasi metrik `ModelVersion` |
| `/api/models/train` | `POST` | `ADMIN`, `PENGELOLA` | Pemicu pelatihan RF vs XGBoost (*time-based split*) |
| `/api/models/[id]/activate` | `PATCH` | `ADMIN`, `PENGELOLA` | Aktifkan 1 `ModelVersion` (transaksi atomic) |
| `/api/forecasts` | `GET` | `ADMIN`, `PENGELOLA`, `SUPERVISOR` | Riwayat prediksi TBS + SHAP + rencana operasional |
| `/api/forecasts/generate` | `POST` | `ADMIN`, `PENGELOLA`, `SUPERVISOR` | Jalankan prediksi TBS + SHAP + hitung pemanen & armada (dengan fallback) |
| `/api/operations/params` | `GET`, `POST`, `PATCH` | `GET`: `ADMIN`, `PENGELOLA`, `SUPERVISOR`; Mutasi: `ADMIN`, `PENGELOLA` | Kelola parameter operasional panen & armada |
| `/api/users` | `GET`, `POST`, `PATCH` | `ADMIN` | Manajemen akun & peran pengguna |

---

## 5. Kode Error Standar

| HTTP Status | `error.code` | Arti |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Payload JSON / CSV gagal validasi Zod atau Pydantic |
| `401` | `UNAUTHORIZED` / `INVALID_INTERNAL_KEY` | Belum login atau `X-Internal-Key` tidak valid |
| `403` | `FORBIDDEN` | Peran pengguna tidak berhak mengakses aksi ini |
| `404` | `NOT_FOUND` | Entitas (blok, model, anomali) tidak ditemukan |
| `409` | `CONFLICT` | Duplikat kode blok, email, atau periode `(blockId, year, month)` |
| `422` | `INSUFFICIENT_DATA` / `NO_ACTIVE_MODEL` | Data tidak cukup untuk ML atau belum ada model aktif |
| `503` | `ML_SERVICE_UNAVAILABLE` | Container FastAPI sedang *cold start* atau tidak merespons |
| `500` | `INTERNAL_ERROR` | Kesalahan internal (tanpa membocorkan stack trace ke klien) |
