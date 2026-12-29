export function CoreValuesRow() {
  return (
    <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:gap-5">
      <div className="flex flex-col justify-between rounded-3xl bg-[#132a1e] p-7 text-white transition-all duration-300 lg:flex-[1.3] lg:hover:flex-[1.5]">
        <p className="text-xs font-semibold text-[#c5e87d]">Komitmen Utama</p>
        <div className="mt-6">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Keandalan Pasokan</h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#cde3da]">Menjaga ketepatan jadwal panen dan pengiriman TBS agar pabrik mitra memperoleh bahan baku sesuai kapasitas olah.</p>
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-3xl bg-[#c5e87d] p-7 text-[#132a1e] transition-all duration-300 lg:flex-1 lg:hover:flex-[1.25] lg:[clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
        <p className="text-xs font-semibold text-[#132a1e]">Transparansi</p>
        <div className="mt-6">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Integritas Data</h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#1f4030]">Setiap catatan produksi terdokumentasi, tervalidasi kewajarannya, dan memiliki jejak audit lintas divisi.</p>
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-3xl bg-white p-7 text-[#132a1e] transition-all duration-300 lg:flex-1 lg:hover:flex-[1.25]">
        <p className="text-xs font-semibold text-[#1e4d36]">Jangka Panjang</p>
        <div className="mt-6">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Keberlanjutan</h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Menjaga daya dukung lahan dan efisiensi sumber daya dari musim ke musim.</p>
        </div>
      </div>
    </div>
  );
}
