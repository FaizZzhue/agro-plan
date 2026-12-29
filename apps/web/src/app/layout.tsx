import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agro Plan",
  description:
    "Sistem prediksi produksi TBS kelapa sawit, deteksi anomali, penjelasan SHAP non-teknis, dan perencanaan tenaga pemanen serta armada.",
  icons: {
    icon: [{ url: "/images/agroplan-icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/images/agroplan-apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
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
