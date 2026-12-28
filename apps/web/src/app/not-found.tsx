import Link from "next/link";
import { COMPANY_PROFILE } from "@/lib/company-profile";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f6f2] px-4 text-center text-[#132a1e]">
      <p className="font-mono text-sm font-semibold text-[#1e4d36]">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4a6157]">
        Tautan yang Anda buka tidak tersedia di situs {COMPANY_PROFILE.name}.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-[#132a1e] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e4d36]"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
