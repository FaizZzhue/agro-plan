"use client";

import * as React from "react";
import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";
import { COMPANY_PROFILE } from "@/lib/company-profile";

const partnershipSchema = z.object({
  fullName: z.string().trim().min(2, "Nama lengkap minimal 2 karakter."),
  organization: z
    .string()
    .trim()
    .min(2, "Nama perusahaan atau instansi wajib diisi."),
  roleTitle: z.string().trim().min(2, "Jabatan wajib diisi."),
  businessEmail: z
    .string()
    .trim()
    .email("Masukkan alamat email bisnis yang valid."),
  partnershipType: z.enum([
    "Pasokan TBS Terjadwal",
    "Kolaborasi Logistik & Operasional",
    "Kemitraan Riset & Uji Coba Agronomi",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Ringkasan kebutuhan minimal 10 karakter."),
});

type PartnershipInput = z.infer<typeof partnershipSchema>;
type FieldErrors = Partial<Record<keyof PartnershipInput, string>>;

const INITIAL_FORM: PartnershipInput = {
  fullName: "",
  organization: "",
  roleTitle: "",
  businessEmail: "",
  partnershipType: "Pasokan TBS Terjadwal",
  message: "",
};

export function PartnershipForm() {
  const [form, setForm] = React.useState<PartnershipInput>(INITIAL_FORM);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submittedData, setSubmittedData] =
    React.useState<PartnershipInput | null>(null);

  function updateField<K extends keyof PartnershipInput>(
    key: K,
    value: PartnershipInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = partnershipSchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof PartnershipInput | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    // TODO(BE): Sambungkan ke endpoint email / CRM korporat saat integrasi produksi diaktifkan.
    setSubmittedData(parsed.data);
    setErrors({});
  }

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-[#11382a]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          Permintaan Kemitraan Tervalidasi
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Terima kasih,{" "}
          <strong className="font-semibold text-foreground">
            {submittedData.fullName}
          </strong>{" "}
          dari{" "}
          <strong className="font-semibold text-foreground">
            {submittedData.organization}
          </strong>
          . Formulir pengajuan untuk{" "}
          <strong className="font-semibold text-foreground">
            {submittedData.partnershipType}
          </strong>{" "}
          telah tervalidasi pada pratinjau situs perusahaan{" "}
          {COMPANY_PROFILE.name}. Pada lingkungan produksi, formulir ini akan
          diteruskan langsung ke layanan email atau CRM korporat.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            setForm(INITIAL_FORM);
          }}
          className="mt-5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Kirim Permintaan Lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-white p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-medium text-foreground">
          <span>Nama Lengkap</span>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Contoh: Hendra Wijaya"
            className="w-full rounded-xl border border-input bg-[#f8fbfa] px-3.5 py-2.5 text-sm text-foreground focus:border-[#11382a] focus:outline-none"
          />
          {errors.fullName ? (
            <span className="block text-[11px] text-destructive">
              {errors.fullName}
            </span>
          ) : null}
        </label>

        <label className="space-y-1.5 text-xs font-medium text-foreground">
          <span>Perusahaan / Instansi</span>
          <input
            type="text"
            value={form.organization}
            onChange={(e) => updateField("organization", e.target.value)}
            placeholder="Nama PKS, perusahaan, atau lembaga"
            className="w-full rounded-xl border border-input bg-[#f8fbfa] px-3.5 py-2.5 text-sm text-foreground focus:border-[#11382a] focus:outline-none"
          />
          {errors.organization ? (
            <span className="block text-[11px] text-destructive">
              {errors.organization}
            </span>
          ) : null}
        </label>

        <label className="space-y-1.5 text-xs font-medium text-foreground">
          <span>Jabatan</span>
          <input
            type="text"
            value={form.roleTitle}
            onChange={(e) => updateField("roleTitle", e.target.value)}
            placeholder="Contoh: Manajer Pengadaan / Operasional"
            className="w-full rounded-xl border border-input bg-[#f8fbfa] px-3.5 py-2.5 text-sm text-foreground focus:border-[#11382a] focus:outline-none"
          />
          {errors.roleTitle ? (
            <span className="block text-[11px] text-destructive">
              {errors.roleTitle}
            </span>
          ) : null}
        </label>

        <label className="space-y-1.5 text-xs font-medium text-foreground">
          <span>Email Bisnis</span>
          <input
            type="email"
            value={form.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            placeholder="nama@perusahaan.co.id"
            className="w-full rounded-xl border border-input bg-[#f8fbfa] px-3.5 py-2.5 text-sm text-foreground focus:border-[#11382a] focus:outline-none"
          />
          {errors.businessEmail ? (
            <span className="block text-[11px] text-destructive">
              {errors.businessEmail}
            </span>
          ) : null}
        </label>
      </div>

      <label className="mt-4 block space-y-1.5 text-xs font-medium text-foreground">
        <span>Jenis Kemitraan</span>
        <select
          value={form.partnershipType}
          onChange={(e) =>
            updateField(
              "partnershipType",
              e.target.value as PartnershipInput["partnershipType"]
            )
          }
          className="w-full rounded-xl border border-input bg-[#f8fbfa] px-3.5 py-2.5 text-sm text-foreground focus:border-[#11382a] focus:outline-none"
        >
          <option value="Pasokan TBS Terjadwal">Pasokan TBS Terjadwal</option>
          <option value="Kolaborasi Logistik & Operasional">
            Kolaborasi Logistik & Operasional
          </option>
          <option value="Kemitraan Riset & Uji Coba Agronomi">
            Kemitraan Riset & Uji Coba Agronomi
          </option>
        </select>
      </label>

      <label className="mt-4 block space-y-1.5 text-xs font-medium text-foreground">
        <span>Pesan & Kebutuhan Kerja Sama</span>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Sampaikan estimasi volume kebutuhan, lokasi PKS, atau agenda diskusi yang diinginkan."
          className="w-full rounded-xl border border-input bg-[#f8fbfa] px-3.5 py-2.5 text-sm text-foreground focus:border-[#11382a] focus:outline-none"
        />
        {errors.message ? (
          <span className="block text-[11px] text-destructive">
            {errors.message}
          </span>
        ) : null}
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-muted-foreground">
          Formulir tervalidasi sisi klien; belum mengirim email otomatis pada
          lingkungan pratinjau.
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#11382a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#194f3c]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Ajukan Kemitraan</span>
        </button>
      </div>
    </form>
  );
}
