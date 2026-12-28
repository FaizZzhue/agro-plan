"use client";

import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";
import { FormField, INPUT_CLASS } from "@/components/forms/form-field";
import { COMPANY_PROFILE } from "@/constants/company";
import { useZodForm } from "@/hooks/use-zod-form";

const partnershipSchema = z.object({
  fullName: z.string().trim().min(2, "Nama lengkap minimal 2 karakter."),
  organization: z.string().trim().min(2, "Nama perusahaan atau instansi wajib diisi."),
  roleTitle: z.string().trim().min(2, "Jabatan wajib diisi."),
  businessEmail: z.string().trim().email("Masukkan alamat email bisnis yang valid."),
  partnershipType: z.enum(["Pasokan TBS Terjadwal", "Kolaborasi Logistik & Operasional", "Kemitraan Riset & Uji Coba Agronomi"]),
  message: z.string().trim().min(10, "Ringkasan kebutuhan minimal 10 karakter."),
});

type PartnershipInput = z.infer<typeof partnershipSchema>;
const INITIAL: PartnershipInput = { fullName: "", organization: "", roleTitle: "", businessEmail: "", partnershipType: "Pasokan TBS Terjadwal", message: "" };

export function PartnershipForm() {
  const { values, errors, submitted, setField, handleSubmit, reset } = useZodForm(partnershipSchema, INITIAL);

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9f4ee] text-[#132a1e]"><CheckCircle2 className="h-6 w-6" aria-hidden="true" /></div>
        <h3 className="mt-4 font-display text-lg font-semibold text-[#132a1e]">Permintaan Kemitraan Tervalidasi</h3>
        <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
          Terima kasih, <strong className="text-[#132a1e]">{submitted.fullName}</strong> dari <strong className="text-[#132a1e]">{submitted.organization}</strong>. Pengajuan <strong className="text-[#132a1e]">{submitted.partnershipType}</strong> tervalidasi pada pratinjau {COMPANY_PROFILE.name}.
        </p>
        {/* TODO(BE): Sambungkan ke endpoint email / CRM korporat saat integrasi produksi diaktifkan. */}
        <button type="button" onClick={reset} className="mt-5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-[#132a1e] hover:bg-muted">Kirim Permintaan Lain</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-border bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nama Lengkap" error={errors.fullName}><input type="text" value={values.fullName} onChange={(e) => setField("fullName", e.target.value)} placeholder="Contoh: Hendra Wijaya" className={INPUT_CLASS} /></FormField>
        <FormField label="Perusahaan / Instansi" error={errors.organization}><input type="text" value={values.organization} onChange={(e) => setField("organization", e.target.value)} placeholder="Nama PKS, perusahaan, atau lembaga" className={INPUT_CLASS} /></FormField>
        <FormField label="Jabatan" error={errors.roleTitle}><input type="text" value={values.roleTitle} onChange={(e) => setField("roleTitle", e.target.value)} placeholder="Manajer Pengadaan / Operasional" className={INPUT_CLASS} /></FormField>
        <FormField label="Email Bisnis" error={errors.businessEmail}><input type="email" value={values.businessEmail} onChange={(e) => setField("businessEmail", e.target.value)} placeholder="nama@perusahaan.co.id" className={INPUT_CLASS} /></FormField>
      </div>
      <FormField label="Jenis Kemitraan" className="mt-4">
        <select value={values.partnershipType} onChange={(e) => setField("partnershipType", e.target.value as PartnershipInput["partnershipType"])} className={INPUT_CLASS}>
          <option value="Pasokan TBS Terjadwal">Pasokan TBS Terjadwal</option>
          <option value="Kolaborasi Logistik & Operasional">Kolaborasi Logistik & Operasional</option>
          <option value="Kemitraan Riset & Uji Coba Agronomi">Kemitraan Riset & Uji Coba Agronomi</option>
        </select>
      </FormField>
      <FormField label="Pesan & Kebutuhan Kerja Sama" error={errors.message} className="mt-4">
        <textarea rows={4} value={values.message} onChange={(e) => setField("message", e.target.value)} placeholder="Sampaikan estimasi volume kebutuhan, lokasi PKS, atau agenda diskusi." className={INPUT_CLASS} />
      </FormField>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-[#5c7268]">Validasi sisi klien; belum mengirim email otomatis pada pratinjau.</p>
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d36]"><Send className="h-4 w-4" aria-hidden="true" /><span>Ajukan Kemitraan</span></button>
      </div>
    </form>
  );
}
