"use client";

import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";
import { FormField, INPUT_CLASS } from "@/components/forms/form-field";
import { COMPANY_PROFILE } from "@/constants/company";
import { useZodForm } from "@/hooks/use-zod-form";

const grievanceSchema = z.object({
  reporterName: z.string().trim().min(2, "Nama pelapor minimal 2 karakter."),
  contactEmail: z.string().trim().email("Masukkan alamat email yang valid."),
  category: z.enum(["Operasional & Distribusi", "Lingkungan & Agronomi", "Kemitraan & Administrasi", "Klarifikasi Data & Tata Kelola"]),
  locationOrBlock: z.string().trim().min(2, "Sebutkan wilayah atau kode blok terkait."),
  details: z.string().trim().min(15, "Uraikan kronologi atau klarifikasi minimal 15 karakter."),
});

type GrievanceInput = z.infer<typeof grievanceSchema>;
const INITIAL: GrievanceInput = { reporterName: "", contactEmail: "", category: "Operasional & Distribusi", locationOrBlock: "", details: "" };

export function GrievanceForm() {
  const { values, errors, submitted, setField, handleSubmit, reset } = useZodForm(grievanceSchema, INITIAL);

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9f4ee] text-[#132a1e]"><CheckCircle2 className="h-6 w-6" aria-hidden="true" /></div>
        <h3 className="mt-4 font-display text-xl font-semibold text-[#132a1e]">Laporan Klarifikasi Tervalidasi</h3>
        <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
          Terima kasih, <strong className="text-[#132a1e]">{submitted.reporterName}</strong>. Laporan kategori <strong className="text-[#132a1e]">{submitted.category}</strong> tervalidasi pada pratinjau {COMPANY_PROFILE.name} ({COMPANY_PROFILE.contact.grievanceEmail}).
        </p>
        {/* TODO(BE): Sambungkan ke kanal tiket pengaduan resmi saat produksi diaktifkan. */}
        <button type="button" onClick={reset} className="mt-5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-[#132a1e] hover:bg-muted">Kirim Laporan Lain</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-border bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nama Pelapor / Instansi" error={errors.reporterName}><input type="text" value={values.reporterName} onChange={(e) => setField("reporterName", e.target.value)} placeholder="Nama lengkap atau perwakilan" className={INPUT_CLASS} /></FormField>
        <FormField label="Email Tindak Lanjut" error={errors.contactEmail}><input type="email" value={values.contactEmail} onChange={(e) => setField("contactEmail", e.target.value)} placeholder="nama@instansi.co.id" className={INPUT_CLASS} /></FormField>
        <FormField label="Kategori Laporan">
          <select value={values.category} onChange={(e) => setField("category", e.target.value as GrievanceInput["category"])} className={INPUT_CLASS}>
            <option value="Operasional & Distribusi">Operasional & Distribusi</option>
            <option value="Lingkungan & Agronomi">Lingkungan & Agronomi</option>
            <option value="Kemitraan & Administrasi">Kemitraan & Administrasi</option>
            <option value="Klarifikasi Data & Tata Kelola">Klarifikasi Data & Tata Kelola</option>
          </select>
        </FormField>
        <FormField label="Wilayah / Kode Blok Terkait" error={errors.locationOrBlock}><input type="text" value={values.locationOrBlock} onChange={(e) => setField("locationOrBlock", e.target.value)} placeholder="Afdeling 1 / Jalur Angkut" className={INPUT_CLASS} /></FormField>
      </div>
      <FormField label="Uraian Klarifikasi / Pengaduan" error={errors.details} className="mt-4">
        <textarea rows={4} value={values.details} onChange={(e) => setField("details", e.target.value)} placeholder="Sampaikan kronologi singkat, waktu kejadian, serta harapan tindak lanjut." className={INPUT_CLASS} />
      </FormField>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-[#5c7268]">Validasi sisi klien; belum mengirim email otomatis pada pratinjau.</p>
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d36]"><Send className="h-4 w-4" aria-hidden="true" /><span>Kirim Klarifikasi</span></button>
      </div>
    </form>
  );
}
