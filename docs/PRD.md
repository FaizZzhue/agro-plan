# Product Requirements Document (PRD) — AgroPlan

- **Produk:** AgroPlan — Smart Plantation Production Forecasting & Operational Planning System
- **Kompetisi:** IT Competition 2026 — Cabang Web Development (Subtema: Pertanian dan Ketahanan Pangan)
- **Tim:** Dak Lemak Eror (Achmad Faiz Yudha Ramadhan `2428240113`, Wasilah Maulia `2327240119`)
- **Versi Dokumen:** 1.0 (Pre-Execution Gate — 17 Desember 2026)
- **Target Code Freeze:** 28 Desember 2026

---

## 1. Latar Belakang & Tujuan

Pengelolaan perkebunan kelapa sawit skala afdeling/blok sering menghadapi tiga kendala operasional utama:
1. **Kualitas data pencatatan bulanan tidak konsisten** (salah ketik tonase, anomali curah hujan, atau lonjakan panen tak wajar yang merusak analisis).
2. **Prediksi hasil panen Tandan Buah Segar (TBS) masih berbasis perkiraan manual**, sehingga sulit membandingkan performa metode prediktif atau memahami faktor penyebab naik-turunnya hasil panen.
3. **Kesenjangan antara angka prediksi dan perencanaan lapangan**, khususnya berapa jumlah tenaga pemanen (HK) dan armada truk angkut yang perlu disiapkan setiap bulan per blok.

**AgroPlan** menyatukan pencatatan produksi, deteksi anomali otomatis (*Isolation Forest*), pelatihan komparatif model (*Random Forest* vs *XGBoost* dengan *time-based split*), prediksi TBS dengan penjelasan SHAP non-teknis, dan kalkulasi kebutuhan tenaga pemanen serta armada dalam satu aplikasi web berbasis RBAC 4 peran.

---

## 2. Alur Utama Sistem (6 Core Workflows)

### Alur 1 — Manajemen Blok, Input Manual & Impor CSV Fleksibel
- Pengguna berwenang dapat mengelola master blok kebun (`Block`) dan menginput catatan produksi bulanan (`ProductionRecord`) secara manual atau melalui unggah file CSV.
- File CSV mentah disimpan ke **Supabase Storage** untuk jejak audit, sedangkan data tervalidasi disimpan ke PostgreSQL.
- **Catatan Audit Dataset Mendeley:** Karena dataset final Mendeley masih menunggu audit kolom final, parser CSV didesain **fleksibel**:
  - **Kolom Inti Wajib:** `block_code`, `year`, `month`, `harvest_area_ha`, `tbs_ton`.
  - **Kolom Inti Opsional (Disarankan):** `bunch_count`, `avg_bunch_weight_kg`, `rainfall_mm`, `rain_days`, `fertilizer_kg`.
  - **Kolom Tambahan Dinamis:** Seluruh kolom numerik/kategorikal lain dari dataset Mendeley (mis. `palm_age_years`, `soil_moisture`, `temperature_c`, `ndvi`, dll.) otomatis ditangkap dan disimpan ke kolom `ProductionRecord.extraFeatures` (`JSONB`) tanpa perlu mengubah skema tabel.
  - Validasi baris menampilkan ringkasan baris valid vs baris gagal beserta alasan error per nomor baris.

### Alur 2 — Deteksi Anomali (*Isolation Forest*) & Resolusi
- Setelah impor CSV atau dipicu manual, Next.js BFF mengirim kumpulan `ProductionRecord` ke `apps/ml-api` (`POST /anomalies/detect`).
- Layanan ML menjalankan *Isolation Forest* untuk menandai catatan produksi yang menyimpang dan mengembalikan `anomalyScore`, `severity` (`LOW`, `MEDIUM`, `HIGH`), serta `reasonSummary` berbahasa Indonesia.
- Hasil disimpan ke `AnomalyFlag` dengan status awal `OPEN`.
- `SUPERVISOR`, `PENGELOLA`, atau `ADMIN` meninjau flag dan mengubah status menjadi:
  - `CONFIRMED_VALID`: anomali valid secara lapangan (mis. panen raya/cuaca ekstrem) dan tetap dipakai saat pelatihan.
  - `REJECTED`: kesalahan pencatatan; dikecualikan dari dataset pelatihan model.

### Alur 3 — Pelatihan & Evaluasi Komparatif Model (`Random Forest` vs `XGBoost`)
- `ADMIN` atau `PENGELOLA` memicu pelatihan model melalui `POST /api/models/train` (diteruskan ke FastAPI `POST /models/train`).
- Sistem hanya mengambil `ProductionRecord` yang bersih (tidak memiliki `AnomalyFlag` berstatus `REJECTED`).
- **Aturan Wajib Time-Based Split:** Data diurutkan kronologis berdasarkan `(year, month)`. Bagian awal (default 80%) digunakan sebagai *train set* dan bagian akhir (default 20%) sebagai *test set* untuk mencegah *temporal data leakage*.
- Kedua model (`Random Forest` dan `XGBoost`) dilatih pada split yang identik dan dievaluasi dengan metrik **MAE**, **RMSE**, **MAPE**, dan **$R^2$**.
- Artefak model `.joblib` disimpan ke **Supabase Storage**, metadata & metrik disimpan ke tabel `ModelVersion`, dan pengguna dapat membandingkan hasil serta mengaktifkan satu versi model terbaik (`isActive = true`).

### Alur 4 — Prediksi TBS & Penjelasan SHAP Non-Teknis
- Pengguna memilih blok dan periode target `(targetYear, targetMonth)` beserta fitur proyeksi (atau default dari rata-rata historis blok).
- Next.js BFF memanggil FastAPI `POST /predict-explain` menggunakan `ModelVersion` aktif.
- FastAPI menghitung prediksi `predictedTbsTon`, rentang estimasi (`lowerBoundTon`, `upperBoundTon`), serta kontribusi fitur menggunakan **SHAP `TreeExplainer`**.
- Nilai SHAP diterjemahkan menjadi **narasi non-teknis** yang ramah operasional kebun, misalnya:
  - *"Curah hujan 245 mm (+12,4 ton) mendorong kenaikan prediksi panen bulan ini."*
  - *"Luas panen efektif lebih rendah dari rata-rata blok (-6,1 ton) menahan potensi produksi."*
- Hasil disimpan ke `ForecastResult` dan `ShapContribution`.

### Alur 5 — Kalkulasi Kebutuhan Tenaga Pemanen & Armada Angkut
- Berdasarkan `predictedTbsTon` dan `OperationalParam` aktif, backend menghitung kebutuhan operasional secara deterministik:
  - **Target TBS Harian:** $\text{tbsHarian} = \frac{\text{predictedTbsTon}}{\text{workingDaysPerMonth}}$
  - **Faktor Buffer:** $\text{multiplier} = 1 + \frac{\text{bufferPercent}}{100}$
  - **Kebutuhan Tenaga Pemanen (orang/hari):**
    $$\text{requiredHarvesters} = \lceil \frac{\text{tbsHarian}}{\text{harvesterCapacityTonPerDay}} \times \text{multiplier} \rceil$$
  - **Kebutuhan Ritase Harian:**
    $$\text{requiredTripsPerDay} = \lceil \frac{\text{tbsHarian}}{\text{truckCapacityTon}} \times \text{multiplier} \rceil$$
  - **Kebutuhan Armada Truk (unit):**
    $$\text{requiredTrucks} = \lceil \frac{\text{requiredTripsPerDay}}{\text{tripsPerTruckPerDay}} \rceil$$
- Parameter operasional dapat disesuaikan oleh `ADMIN` atau `PENGELOLA` dan riwayat parameter yang digunakan tertaut langsung pada setiap `ForecastResult`.

### Alur 6 — Dashboard RBAC 4 Peran
- Setiap peran memperoleh ringkasan KPI, navigasi, dan aksi sesuai tanggung jawabnya dengan penegakan otorisasi ketat di server.

---

## 3. Matriks RBAC 4 Peran

Seluruh izin di bawah ini **wajib ditegakkan di server** (Next.js Route Handlers & Server Components/Actions). Menyembunyikan tombol di UI bukan mekanisme keamanan.

| Modul / Aksi | `ADMIN` | `PENGELOLA` | `SUPERVISOR` | `PETUGAS_PENCATAT` |
|---|:---:|:---:|:---:|:---:|
| Kelola Pengguna & Role | CRUD | — | — | — |
| Kelola Master Blok (`Block`) | CRUD | Read / Update | Read | Read |
| Input Produksi Manual & Impor CSV | Create / Read / Update / Delete | Read | Read | Create / Read (milik sendiri/blok) |
| Jalankan Deteksi Anomali | Execute | Execute | Execute | Auto-trigger pasca-CSV |
| Review & Resolusi Anomali (`CONFIRMED_VALID` / `REJECTED`) | Update | Update | Update | Read status saja |
| Latih Model ML & Aktivasi `ModelVersion` | Execute / Activate | Execute / Activate | Read metrik | — |
| Jalankan Prediksi TBS & Lihat SHAP | Execute / Read | Execute / Read | Execute / Read | — |
| Kelola `OperationalParam` | CRUD | Create / Update / Read | Read | — |
| Lihat Rencana Pemanen & Armada | Read | Read | Read | — |
| Dashboard Ringkasan | Eksekutif + Sistem | Eksekutif & Analitik | Operasional & Anomali | Pencatatan & Status Input |
| Master Operasional (`/master-ops`: Pemanen, Truk, Tarif) | CRUD penuh | Read | Read | — |
| Jembatan Timbang & SPB (`/weighbridge`) | Read / Verifikasi | Read | Verifikasi Sortasi & Selisih | Input Timbang 1 (Bruto) & Timbang 2 (Tara/SPB) |
| Log Jam Kerja Pemanen (`/work-logs`) | Read / Verifikasi | Read | Input & Verifikasi | Input Harian Multi-Baris |
| Rekonsiliasi & Restan (`/reconciliation`) | Pantau & Commit Bulanan | Pantau & Commit Bulanan | Tindak Lanjut Restan | Pantau Restan |

---

## 4. Kebutuhan Non-Fungsional (NFR)

1. **Keamanan:**
   - Autentikasi Auth.js (Credentials, password di-hash dengan `bcryptjs` atau `argon2`, cookie sesi `HttpOnly`, `SameSite=Lax`, `Secure` di produksi).
   - Endpoint `apps/ml-api` selain `/health` wajib memvalidasi header `X-Internal-Key` menggunakan *constant-time comparison* (`hmac.compare_digest`).
   - Seluruh input divalidasi dengan Zod (`apps/web`) dan Pydantic v2 (`apps/ml-api`).
   - Tidak ada kredensial/secret di `NEXT_PUBLIC_*` atau respons error klien.
2. **Resiliensi Cold Start ML Container:**
   - Karena `apps/ml-api` berjalan di container terpisah (Railway/Render), layanan dapat mengalami *cold start* 15–45 detik.
   - `apps/web` wajib mengirim *warm-up ping* ke `GET /health` saat dashboard dibuka, menerapkan *retry* terbatas dengan *backoff*, dan menyediakan **fallback ke hasil prediksi terakhir (`isFallback = true`)** dengan indikator banner jelas bila layanan ML tidak terjangkau.
3. **Performa & Integritas Data:**
   - Seluruh kolom *foreign key* di PostgreSQL wajib diindeks.
   - Daftar data besar (`ProductionRecord`, `AnomalyFlag`, `ForecastResult`) menggunakan paginasi dan filter periode/blok.
4. **Kualitas UI/UX:**
   - Desain bersih, fokus data agronomi & operasional (tanpa gradien dekoratif berlebihan, tanpa *glassmorphism*, tanpa klaster kartu yang membingungkan).
   - Setiap layar memiliki *loading state*, *empty state*, dan *error state* yang jelas.

---

## 5. Batasan MVP & Out of Scope

- **Masuk MVP:** 6 alur utama di atas, 4 peran RBAC dengan akun demo, dataset contoh + dukungan dataset Mendeley, visualisasi Recharts, deployment produksi Vercel + container FastAPI + Supabase.
- **Di luar MVP:** Integrasi IoT/drone/GIS peta poligon, aplikasi mobile native, multi-tenant perkebunan, ekspor akuntansi/payroll, dan *scheduled auto-retraining* berkala.
