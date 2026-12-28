"use client";

import * as React from "react";
import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";
import { COMPANY_PROFILE } from "@/lib/company-profile";

const grievanceSchema = z.object({
  reporterName: z.string().trim().min(2, "Nama pelapor minimal 2 karakter."),
  contactEmail: z.string().trim().email("Masukkan alamat email yang valid."),
  category: z.enum([
    "Operasional & Distribusi",
    "Lingkungan & Agronomi",
    "Kemitraan & Administrasi",
    "Klarifikasi Data & Tata Kelola",
  ]),
  locationOrBlock: z
    .string()
    .trim()
    .min(2, "Sebutkan wilayah atau kode blok terkait."),
  details: z
    .string()
    .trim()
    .min(15, "Uraikan kronologi atau klarifikasi minimal 15 karakter."),
});

type GrievanceInput = z.infer<typeof grievanceSchema>;
type FieldErrors = Partial<Record<keyof GrievanceInput, string>>;

const INITIAL_STATE: GrievanceInput = {
  reporterName: "",
  contactEmail: "",
  category: "Operasional & Distribusi",
  locationOrBlock: "",
  details: "",
};

export function GrievanceForm() {
  const [form, setForm] = React.useState<GrievanceInput>(INITIAL_STATE);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitted, setSubmitted] = React.useState<GrievanceInput | null>(null);

  function updateField<K extends keyof GrievanceInput>(
    key: K,
    value: GrievanceInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = grievanceSchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof GrievanceInput | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    // TODO(BE): Sambungkan ke kanal tiket pengaduan / email resmi saat produksi diaktifkan.
    setSubmitted(parsed.data);
    setErrors({});
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9f4ee] text-[#132a1e]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-[#132a1e]">
          Laporan Klarifikasi Tervalidasi
        </h3>
        <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
          Terima kasih,{" "}
          <strong className="text-[#132a1e]">{submitted.reporterName}</strong>.
          Laporan pada kategori{" "}
          <strong className="text-[#132a1e]">{submitted.category}</strong> telah
          tervalidasi pada lingkungan pratinjau {COMPANY_PROFILE.name}. Pada
          implementasi produksi, laporan akan diteruskan ke kanal resmi{" "}
          <span className="font-medium text-[#132a1e]">
            {COMPANY_PROFILE.contact.grievanceEmail}
          </span>{" "}
          dengan nomor registrasi tindak lanjut.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setForm(INITIAL_STATE);
          }}
          className="mt-5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-[#132a1e] transition-colors hover:bg-muted"
        >
          Kirim Laporan Lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border bg-white p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-medium text-[#132a1e]">
          <span>Nama Pelapor / Instansi</span>
          <input
            type="text"
            value={form.reporterName}
            onChange={(e) => updateField("reporterName", e.target.value)}
            placeholder="Nama lengkap atau perwakilan"
            className="w-full rounded-xl border border-input bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-[#132a1e] focus:border-[#132a1e] focus:outline-none"
          />
          {errors.reporterName ? (
            <span className="block text-[11px] text-destructive">
              {errors.reporterName}
            </span>
          ) : null}
        </label>

        <label className="space-y-1.5 text-xs font-medium text-[#132a1e]">
          <span>Email Tindak Lanjut</span>
          <input
            type="email"
            value={form.contactEmail}
            onChange={(e) => updateField("contactEmail", e.target.value)}
            placeholder="nama@instansi.co.id"
            className="w-full rounded-xl border border-input bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-[#132a1e] focus:border-[#132a1e] focus:outline-none"
          />
          {errors.contactEmail ? (
            <span className="block text-[11px] text-destructive">
              {errors.contactEmail}
            </span>
          ) : null}
        </label>

        <label className="space-y-1.5 text-xs font-medium text-[#132a1e]">
          <span>Kategori Laporan</span>
          <select
            value={form.category}
            onChange={(e) =>
              updateField(
                "category",
                e.target.value as GrievanceInput["category"]
              )
            }
            className="w-full rounded-xl border border-input bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-[#132a1e] focus:border-[#132a1e] focus:outline-none"
          >
            <option value="Operasional & Distribusi">
              Operasional & Distribusi
            </option>
            <option value="Lingkungan & Agronomi">Lingkungan & Agronomi</option>
            <option value="Kemitraan & Administrasi">
              Kemitraan & Administrasi
            </option>
            <option value="Klarifikasi Data & Tata Kelola">
              Klarifikasi Data & Tata Kelola
            </option>
          </select>
        </label>

        <label className="space-y-1.5 text-xs font-medium text-[#132a1e]">
          <span>Wilayah / Kode Blok Terkait</span>
          <input
            type="text"
            value={form.locationOrBlock}
            onChange={(e) => updateField("locationOrBlock", e.target.value)}
            placeholder="Contoh: Afdeling 1 / Jalur Angkut"
            className="w-full rounded-xl border border-input bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-[#132a1e] focus:border-[#132a1e] focus:outline-none"
          />
          {errors.locationOrBlock ? (
            <span className="block text-[11px] text-destructive">
              {errors.locationOrBlock}
            </span>
          ) : null}
        </label>
      </div>

      <label className="mt-4 block space-y-1.5 text-xs font-medium text-[#132a1e]">
        <span>Uraian Klarifikasi / Pengaduan</span>
        <textarea
          rows={4}
          value={form.details}
          onChange={(e) => updateField("details", e.target.value)}
          placeholder="Sampaikan kronologi singkat, waktu kejadian, serta harapan tindak lanjut."
          className="w-full rounded-xl border border-input bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-[#132a1e] focus:border-[#132a1e] focus:outline-none"
        />
        {errors.details ? (
          <span className="block text-[11px] text-destructive">
            {errors.details}
          </span>
        ) : null}
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-[#5c7268]">
          Validasi sisi klien; belum mengirim email otomatis pada pratinjau.
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e4d36]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Kirim Klarifikasi</span>
        </button>
      </div>
    </form>
  );
}
