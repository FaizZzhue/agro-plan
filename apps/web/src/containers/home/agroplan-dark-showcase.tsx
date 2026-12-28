import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ShapDivergingChart } from "@/components/charts/shap-diverging-chart";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import type { ModelMetricRow, ShapDatum } from "@/types/public";

type AgroplanDarkShowcaseProps = {
  models: readonly ModelMetricRow[];
  shapData: readonly ShapDatum[];
  blockCode: string;
  period: string;
  baseValueTon: string;
  predictedTon: string;
  footnote: string;
};

export function AgroplanDarkShowcase({ models, shapData, blockCode, period, baseValueTon, predictedTon, footnote }: AgroplanDarkShowcaseProps) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <SpotlightCard className="rounded-[2rem] bg-[#132a1e] p-6 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.45rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">Dukungan analitik internal AgroPlan</h2>
            <p className="text-sm leading-[1.65] text-[#cde3da] sm:text-base">Evaluasi komparatif XGBoost melawan Random Forest pada data uji kronologis memastikan proyeksi bulanan dilengkapi penjelasan faktor SHAP yang transparan bagi manajemen.</p>
            <div className="grid grid-cols-2 gap-4 border-y border-white/15 py-4">
              {models.map((m) => (
                <div key={m.algorithm}>
                  <p className="text-xs font-semibold text-[#c5e87d]">{m.algorithm}</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">R² {m.r2.toFixed(4).replace(".", ",")}</p>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#b8d4c8]">RMSE {m.rmse.toFixed(3).replace(".", ",")} ton</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link href="/operasional/agroplan" className="inline-flex items-center gap-2 rounded-full bg-[#c5e87d] px-5 py-2.5 text-sm font-semibold text-[#132a1e] hover:bg-[#d5f098]">
                <span>Lihat Evaluasi Lengkap</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-[11px] text-[#a8c8bb]">{footnote}</span>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ShapDivergingChart data={shapData} blockCode={blockCode} period={period} baseValueTon={baseValueTon} predictedTon={predictedTon} footnote={footnote} variant="dark" />
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
