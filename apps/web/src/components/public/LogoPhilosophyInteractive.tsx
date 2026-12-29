"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { LOGO_PALETTE_SWATCHES, LOGO_PHILOSOPHY_ITEMS, type LogoPhilosophyItem } from "@/constants/logo-philosophy";
import { computeLeaderLines, LogoPhilosophySvg, type LeaderLineGeometry } from "@/components/public/logo-philosophy-svg";

const LEFT_ITEMS = LOGO_PHILOSOPHY_ITEMS.filter((i) => i.side === "left");
const RIGHT_ITEMS = LOGO_PHILOSOPHY_ITEMS.filter((i) => i.side === "right");

export function LogoPhilosophyInteractive() {
  const reducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [darkSurface, setDarkSurface] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileId, setMobileId] = useState<string>(LOGO_PHILOSOPHY_ITEMS[0]!.id);
  const [geom, setGeom] = useState<{ width: number; height: number; lines: LeaderLineGeometry[] }>({ width: 0, height: 0, lines: [] });

  const activeId = hoveredId ?? selectedId;
  const activeItem = LOGO_PHILOSOPHY_ITEMS.find((i) => i.id === activeId) ?? null;
  const mobileItem = LOGO_PHILOSOPHY_ITEMS.find((i) => i.id === mobileId) ?? LOGO_PHILOSOPHY_ITEMS[0]!;

  const measure = useCallback(() => {
    setGeom(computeLeaderLines(stageRef.current, logoRef.current, cardRefs.current, LOGO_PHILOSOPHY_ITEMS, darkSurface));
  }, [darkSurface]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (logoRef.current) ro.observe(logoRef.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);

  const toggleSelect = (id: string) => setSelectedId((prev) => (prev === id ? null : id));

  const renderExplanation = (item: LogoPhilosophyItem) => {
    const isDimmed = activeId !== null && activeId !== item.id;
    const isFocused = activeId === item.id;
    const accent = darkSurface ? item.darkAccentHex : item.accentHex;
    return (
      <button
        key={item.id}
        ref={(el) => { cardRefs.current[item.id] = el; }}
        type="button"
        aria-pressed={selectedId === item.id}
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
        onFocus={() => setHoveredId(item.id)}
        onBlur={() => setHoveredId(null)}
        onClick={() => toggleSelect(item.id)}
        className={`group w-full border-t pt-4 text-left transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e4d36] ${darkSurface ? "border-white/15" : "border-black/10"} ${isDimmed ? "opacity-35" : "opacity-100"}`}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125" style={{ backgroundColor: accent }} />
          <span className={`text-xs font-medium ${darkSurface ? "text-[#b8d4c8]" : "text-[#4a6157]"}`}>{item.elementName}</span>
        </div>
        <h3 className={`mt-1.5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] ${darkSurface ? "text-white" : "text-[#132a1e]"}`} style={isFocused ? { color: accent } : undefined}>
          {item.title}
        </h3>
        <p className={`mt-1.5 text-sm leading-[1.65] ${darkSurface ? "text-[#dcebe5]/85" : "text-[#4a6157]"}`}>{item.description}</p>
      </button>
    );
  };

  return (
    <section ref={sectionRef} className={`transition-colors duration-300 ${darkSurface ? "bg-[#132a1e] text-white" : "bg-[#f7f6f2] text-[#132a1e]"}`}>
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className={`font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] ${darkSurface ? "text-white" : "text-[#132a1e]"}`}>
              Filosofi identitas AgroPlan
            </h2>
            <p className={`mt-2.5 text-sm leading-[1.65] sm:text-base ${darkSurface ? "text-[#b8d4c8]" : "text-[#4a6157]"}`}>
              Setiap garis, daun, titik data, dan gradasi pada lambang AgroPlan mencerminkan integrasi disiplin agronomi dengan perencanaan berbasis analitik.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {selectedId ? (
              <button type="button" onClick={() => setSelectedId(null)} className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${darkSurface ? "border border-white/20 text-[#dcebe5] hover:bg-white/10" : "border border-black/15 text-[#132a1e] hover:bg-black/5"}`}>
                Lihat Semua
              </button>
            ) : null}
            <div role="group" aria-label="Pratinjau latar belakang logo" className={`relative inline-flex rounded-full p-1 text-xs font-medium ${darkSurface ? "bg-white/10" : "bg-black/[0.06]"}`}>
              {([{ label: "Latar Terang", val: false }, { label: "Latar Gelap", val: true }] as const).map((opt) => (
                <button key={opt.label} type="button" aria-pressed={darkSurface === opt.val} onClick={() => setDarkSurface(opt.val)} className={`relative z-10 rounded-full px-3 py-1 transition-colors ${darkSurface === opt.val ? (darkSurface ? "text-[#132a1e]" : "text-white") : (darkSurface ? "text-[#dcebe5]" : "text-[#4a6157]")}`}>
                  {darkSurface === opt.val ? (
                    <motion.span layoutId="logoSurfacePill" transition={{ duration: reducedMotion ? 0 : 0.22 }} className={`absolute inset-0 -z-10 rounded-full ${darkSurface ? "bg-[#c5e87d]" : "bg-[#132a1e]"}`} />
                  ) : null}
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Interactive Stage with Dynamic SVG Leader Lines */}
        <div ref={stageRef} className="relative mt-10 hidden lg:grid lg:grid-cols-[1fr_minmax(320px,380px)_1fr] lg:items-center lg:gap-10">
          <LogoPhilosophySvg width={geom.width} height={geom.height} lines={geom.lines} activeId={activeId} reducedMotion={reducedMotion} inView={inView} />
          <div className="relative z-10 flex flex-col justify-center gap-12">{LEFT_ITEMS.map(renderExplanation)}</div>
          <div className="relative z-10 flex flex-col items-center">
            <div className={`relative flex aspect-square w-[320px] items-center justify-center rounded-full border ${darkSurface ? "border-white/10" : "border-black/[0.05]"}`}>
              <div className={`pointer-events-none absolute inset-6 rounded-full border ${darkSurface ? "border-white/[0.07]" : "border-black/[0.04]"}`} />
              <motion.div ref={logoRef} initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }} animate={inView || reducedMotion ? { scale: 1, opacity: 1 } : undefined} transition={{ duration: 0.45, ease: "easeOut" }} className="relative h-[270px] w-[270px]">
                <Image src="/images/agroplan-logo.webp" alt="Lambang resmi AgroPlan berbentuk pelepah sawit, jaringan data, dan grafik batang" fill sizes="270px" className="object-contain" />
                {LOGO_PHILOSOPHY_ITEMS.map((item) => {
                  const isFocused = activeId === item.id;
                  const isDimmed = activeId !== null && activeId !== item.id;
                  const accent = darkSurface ? item.darkAccentHex : item.accentHex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Sorot ${item.elementName}: ${item.title}`}
                      aria-pressed={selectedId === item.id}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => toggleSelect(item.id)}
                      style={{ left: `${item.xPct}%`, top: `${item.yPct}%`, backgroundColor: accent }}
                      className={`absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-[#c5e87d] ${darkSurface ? "ring-[#132a1e]/80" : "ring-[#f7f6f2]/90"} ${isFocused ? "scale-125" : ""} ${isDimmed ? "opacity-35" : "opacity-100"}`}
                    />
                  );
                })}
              </motion.div>
            </div>
            <div className="mt-5 min-h-[76px] w-full text-center">
              <AnimatePresence mode="wait">
                {activeItem ? (
                  <motion.div key={activeItem.id} initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -4 }} transition={{ duration: 0.18 }}>
                    <p className={`text-xs font-medium ${darkSurface ? "text-[#c5e87d]" : "text-[#1e4d36]"}`}>{activeItem.elementName}</p>
                    <p className="mt-1 font-display text-base font-semibold">{activeItem.title}</p>
                    <p className={`mt-1 inline-flex items-center gap-1.5 font-mono text-xs ${darkSurface ? "text-[#b8d4c8]" : "text-[#4a6157]"}`}>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeItem.accentHex }} />
                      {activeItem.colorLabel} · {activeItem.accentHex}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="palette" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0 }} className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    {LOGO_PALETTE_SWATCHES.map((sw) => (
                      <span key={sw.hex} className={`inline-flex items-center gap-1.5 text-xs ${darkSurface ? "text-[#b8d4c8]" : "text-[#4a6157]"}`}>
                        <span className="h-3 w-3 rounded-full ring-1 ring-black/15" style={{ backgroundColor: sw.hex }} />
                        <span>{sw.name}</span>
                        <span className="font-mono text-[11px]">{sw.hex}</span>
                      </span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="relative z-10 flex flex-col justify-center gap-8">{RIGHT_ITEMS.map(renderExplanation)}</div>
        </div>

        {/* Mobile & Tablet Interactive Hotspot View */}
        <div className="mt-8 space-y-6 lg:hidden">
          <div className="flex justify-center">
            <div className={`relative flex aspect-square w-[260px] items-center justify-center rounded-full border ${darkSurface ? "border-white/10" : "border-black/[0.06]"}`}>
              <div className="relative h-[220px] w-[220px]">
                <Image src="/images/agroplan-logo.webp" alt="Lambang resmi AgroPlan" fill sizes="220px" className="object-contain" />
                {LOGO_PHILOSOPHY_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.elementName}
                    aria-pressed={mobileId === item.id}
                    onClick={() => setMobileId(item.id)}
                    style={{ left: `${item.xPct}%`, top: `${item.yPct}%`, backgroundColor: darkSurface ? item.darkAccentHex : item.accentHex }}
                    className={`absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 transition-transform ${darkSurface ? "ring-[#132a1e]" : "ring-[#f7f6f2]"} ${mobileId === item.id ? "scale-125" : "opacity-65"}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {LOGO_PHILOSOPHY_ITEMS.map((item) => (
              <button key={item.id} type="button" aria-pressed={mobileId === item.id} onClick={() => setMobileId(item.id)} className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${mobileId === item.id ? (darkSurface ? "bg-[#c5e87d] text-[#132a1e]" : "bg-[#132a1e] text-white") : (darkSurface ? "bg-white/10 text-[#dcebe5]" : "bg-black/[0.06] text-[#4a6157]")}`}>
                {item.elementName}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={mobileItem.id} initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -4 }} transition={{ duration: 0.18 }} className={`border-t pt-4 ${darkSurface ? "border-white/15" : "border-black/10"}`}>
              <div className="flex items-center justify-between gap-2">
                <p className={`text-xs font-medium ${darkSurface ? "text-[#c5e87d]" : "text-[#1e4d36]"}`}>{mobileItem.elementName}</p>
                <span className={`inline-flex items-center gap-1.5 font-mono text-xs ${darkSurface ? "text-[#b8d4c8]" : "text-[#4a6157]"}`}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: mobileItem.accentHex }} />
                  {mobileItem.accentHex}
                </span>
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold">{mobileItem.title}</h3>
              <p className={`mt-1.5 text-sm leading-[1.65] ${darkSurface ? "text-[#dcebe5]/85" : "text-[#4a6157]"}`}>{mobileItem.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
