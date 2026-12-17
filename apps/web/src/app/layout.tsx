import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgroPlan — Smart Plantation Forecasting & Operational Planning",
  description:
    "Sistem prediksi produksi TBS kelapa sawit, deteksi anomali, penjelasan SHAP non-teknis, dan perencanaan tenaga pemanen serta armada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
