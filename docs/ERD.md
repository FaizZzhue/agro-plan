# Entity Relationship Diagram (ERD) — AgroPlan

Dokumen ini menjadi sumber kebenaran model data relasional PostgreSQL dan memiliki **paritas 1:1** dengan `apps/web/prisma/schema.prisma`.

---

## 1. Diagram Relasi Entitas (Mermaid)

```mermaid
erDiagram
    User ||--o{ ProductionRecord : "records"
    User ||--o{ AnomalyFlag : "reviews"
    User ||--o{ OperationalParam : "configures"
    User ||--o{ ModelVersion : "trains"
    User ||--o{ ForecastResult : "requests"

    Block ||--o{ ProductionRecord : "has_monthly_data"
    Block ||--o{ ForecastResult : "has_forecasts"

    ProductionRecord ||--o| AnomalyFlag : "flagged_as"

    ModelVersion ||--o{ ForecastResult : "generates"
    OperationalParam ||--o{ ForecastResult : "calculates_ops_for"

    ForecastResult ||--o{ ShapContribution : "explained_by"

    User ||--o{ OperationalTariff : "configures_tariff"
    User ||--o{ WeighTicket : "records_or_verifies_ticket"
    User ||--o{ HarvestWorkLog : "records_or_verifies_worklog"
    Block ||--o{ WeighTicket : "ships_tbs"
    Block ||--o{ HarvestWorkLog : "harvested_by"
    Truck ||--o{ WeighTicket : "hauls_tbs"
    Harvester ||--o{ HarvestWorkLog : "logs_daily_work"

    User {
        string id PK "cuid"
        string name
        string email UK
        string passwordHash
        Role role "ADMIN|PENGELOLA|SUPERVISOR|PETUGAS_PENCATAT"
        boolean isActive
        timestamptz createdAt
        timestamptz updatedAt
    }

    Block {
        string id PK "cuid"
        string code UK
        string name
        string afdeling
        decimal areaHa "Decimal(10,2)"
        int plantingYear
        int palmCount "nullable"
        string soilType "nullable"
        boolean isActive
        timestamptz createdAt
        timestamptz updatedAt
    }

    ProductionRecord {
        string id PK "cuid"
        string blockId FK
        string recordedById FK
        int year
        int month "1..12"
        decimal harvestAreaHa "Decimal(10,2)"
        decimal tbsTon "Decimal(12,2)"
        int bunchCount "nullable"
        decimal avgBunchWeightKg "Decimal(8,2) nullable"
        decimal rainfallMm "Decimal(8,2) nullable"
        int rainDays "nullable"
        decimal fertilizerKg "Decimal(12,2) nullable"
        jsonb extraFeatures "nullable - flexible Mendeley cols"
        DataSourceType sourceType "MANUAL|CSV"
        string sourceFilePath "nullable - Supabase Storage path"
        timestamptz createdAt
        timestamptz updatedAt
    }

    AnomalyFlag {
        string id PK "cuid"
        string productionRecordId FK "UK 1:1"
        float anomalyScore
        AnomalySeverity severity "LOW|MEDIUM|HIGH"
        AnomalyStatus status "OPEN|CONFIRMED_VALID|REJECTED"
        string reasonSummary
        string reviewedById FK "nullable"
        timestamptz reviewedAt "nullable"
        string reviewNote "nullable"
        timestamptz detectedAt
    }

    OperationalParam {
        string id PK "cuid"
        string name
        timestamptz effectiveFrom
        decimal harvesterCapacityTonPerDay "Decimal(8,2)"
        int workingDaysPerMonth
        decimal truckCapacityTon "Decimal(8,2)"
        int tripsPerTruckPerDay
        decimal bufferPercent "Decimal(5,2)"
        boolean isActive
        string updatedById FK
        timestamptz createdAt
        timestamptz updatedAt
    }

    ModelVersion {
        string id PK "cuid"
        string versionTag UK
        ModelAlgorithm algorithm "RANDOM_FOREST|XGBOOST"
        string artifactPath "Supabase Storage .joblib path"
        jsonb featureColumns "ordered feature list"
        string trainStartPeriod "YYYY-MM"
        string trainEndPeriod "YYYY-MM"
        string testStartPeriod "YYYY-MM"
        string testEndPeriod "YYYY-MM"
        int trainRows
        int testRows
        float mae
        float rmse
        float mape
        float r2
        boolean isActive
        string trainedById FK
        timestamptz trainedAt
    }

    ForecastResult {
        string id PK "cuid"
        string blockId FK
        string modelVersionId FK
        string operationalParamId FK
        string requestedById FK
        int targetYear
        int targetMonth "1..12"
        decimal predictedTbsTon "Decimal(12,2)"
        decimal lowerBoundTon "Decimal(12,2) nullable"
        decimal upperBoundTon "Decimal(12,2) nullable"
        int requiredHarvesters
        int requiredTrucks
        int requiredTripsPerDay
        string narrativeSummary
        boolean isFallback
        timestamptz generatedAt
    }

    ShapContribution {
        string id PK "cuid"
        string forecastResultId FK
        string featureName
        string featureLabel
        string featureValue
        float shapValue
        ShapDirection impactDirection "POSITIVE|NEGATIVE|NEUTRAL"
        int rank
        string plainExplanation
    }
```

---

## 2. Daftar Enum

| Enum | Nilai | Kegunaan |
|---|---|---|
| `Role` | `ADMIN`, `PENGELOLA`, `SUPERVISOR`, `PETUGAS_PENCATAT` | RBAC 4 peran di seluruh sistem |
| `DataSourceType` | `MANUAL`, `CSV` | Membedakan sumber input `ProductionRecord` |
| `AnomalySeverity` | `LOW`, `MEDIUM`, `HIGH` | Tingkat keparahan anomali dari *Isolation Forest* |
| `AnomalyStatus` | `OPEN`, `CONFIRMED_VALID`, `REJECTED` | Siklus review anomali (`REJECTED` dikecualikan dari training) |
| `ModelAlgorithm` | `RANDOM_FOREST`, `XGBOOST` | Algoritma yang dibandingkan dalam pelatihan |
| `ShapDirection` | `POSITIVE`, `NEGATIVE`, `NEUTRAL` | Arah pengaruh fitur terhadap prediksi TBS |
| `WeighTicketStatus` | `MENUNGGU_TARA`, `PERLU_VERIFIKASI`, `TERVERIFIKASI`, `DITOLAK` | Siklus dua tahap tiket timbangan (Bruto → Tara/Sortasi → Verifikasi) |
| `AttendanceStatus` | `HADIR`, `IZIN`, `SAKIT`, `ALPA` | Status absensi harian pemanen pada `HarvestWorkLog` |

---

## 2B. Entitas Operasional Panen Harian & Jembatan Timbang (Ekspansi `feat/weighbridge-worklog`)

- **`Harvester`:** Master tenaga pemanen (`employeeCode` UK, `name`, `afdeling`, `phone?`, `isActive`).
- **`Truck`:** Master armada angkut (`plateNumber` UK, `driverName`, `capacityTon Decimal(8,2)`, `standardTareKg Decimal(10,2)`, `isActive`).
- **`OperationalTariff`:** Tarif ilustratif upah/premi & ambang peringatan (`dailyBasisKg`, `baseDailyWageIdr`, `excessBonusPerKgIdr`, `looseFruitBonusPerKgIdr`, `varianceAlertPct`, `tareDeviationAlertKg`, `isActive`, `updatedById` FK).
- **`WeighTicket`:** Tiket jembatan timbang & SPB (`ticketNumber` UK, `spbNumber?`, `blockId` FK, `truckId` FK, `recordedById` FK, `verifiedById?` FK, `ticketDate`, `brutoKg`, `taraKg?`, `refaksiPct`, `deductionKg?`, `nettoKg?`, `bunchCount`, `bjrKg?`, `tphEstimateKg?`, `varianceKg?`, `variancePct?`, `restanKg`, `departedAt?`, `arrivedMillAt?`, `unloadedAt?`, `millWaitMinutes?`, `status`, `verificationNote?`, `verifiedAt?`, `reconciledAt?`).
- **`HarvestWorkLog`:** Log kerja & produktivitas harian pemanen (`workDate`, `blockId` FK, `harvesterId` FK, `recordedById` FK, `verifiedById?` FK, `attendance`, `startTime?`, `endTime?`, `breakMinutes`, `effectiveHours`, `bunchCount`, `harvestedKg`, `looseFruitKg`, `basisKg`, `excessBasisKg`, `estimatedWageIdr`, `isVerified`, `notes?`, `@@unique([workDate, blockId, harvesterId])`).

---

## 3. Aturan Desain PostgreSQL & Prisma

1. **Indeks Eksplisit pada Semua Foreign Key:** PostgreSQL tidak membuat indeks otomatis untuk foreign key. Setiap kolom FK (`blockId`, `recordedById`, `productionRecordId`, `reviewedById`, `updatedById`, `trainedById`, `modelVersionId`, `operationalParamId`, `requestedById`, `forecastResultId`) diberi `@@index` (atau `@unique`) agar operasi `JOIN` dan `ON DELETE` tidak memicu *full table scan*.
2. **Keunikan Tingkat Database:**
   - `User.email` (`@unique`)
   - `Block.code` (`@unique`)
   - `ProductionRecord` (`@@unique([blockId, year, month])` — satu blok memiliki satu catatan produksi per bulan; unggah ulang CSV untuk periode sama melakukan validasi duplikat atau *upsert* terkontrol)
   - `AnomalyFlag.productionRecordId` (`@unique` — satu catatan produksi memiliki satu status anomali aktif yang dapat diperbarui saat deteksi ulang)
   - `ModelVersion.versionTag` (`@unique`)
   - `ShapContribution` (`@@unique([forecastResultId, featureName])`)
3. **Pemilihan Tipe Data Presisi:**
   - Nilai produksi, luas, curah hujan, kapasitas operasional: `Decimal` (`@db.Decimal(...)`) agar tidak terkena galat pembulatan biner.
   - Metrik ML (`mae`, `rmse`, `mape`, `r2`), `anomalyScore`, dan `shapValue`: `Float` (`double precision`) karena output langsung dari pustaka ML/SHAP berbasis IEEE-754.
   - Seluruh timestamp memakai `DateTime @db.Timestamptz` agar konsisten lintas zona waktu (WIB vs UTC di server Vercel/Supabase).
4. **Referential Integrity (`onDelete`):**
   - `ProductionRecord → AnomalyFlag` dan `ForecastResult → ShapContribution` memakai `Cascade` karena child tidak bermakna tanpa parent.
   - Relasi ke `User`, `Block`, `ModelVersion`, dan `OperationalParam` memakai `Restrict` (atau `SetNull` pada `AnomalyFlag.reviewedById`) agar riwayat audit tidak terhapus tidak sengaja.
5. **Fleksibilitas Dataset Mendeley:**
   - Kolom `ProductionRecord.extraFeatures` (`Json?` / `JSONB`) menyimpan atribut tambahan dari CSV Mendeley yang belum masuk kolom inti tanpa memblokir migrasi awal.
