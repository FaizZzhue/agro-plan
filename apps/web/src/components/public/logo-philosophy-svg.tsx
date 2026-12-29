"use client";

import { motion } from "motion/react";
import type { LogoPhilosophyItem } from "@/constants/logo-philosophy";

export type LeaderLineGeometry = {
  id: string;
  side: "left" | "right";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  accent: string;
};

type LogoPhilosophySvgProps = {
  width: number;
  height: number;
  lines: readonly LeaderLineGeometry[];
  activeId: string | null;
  reducedMotion: boolean;
  inView: boolean;
};

function buildCurvePath(line: LeaderLineGeometry): string {
  const dx = Math.abs(line.x2 - line.x1);
  const offset = Math.max(36, dx * 0.45);
  const cx1 = line.side === "left" ? line.x1 - offset : line.x1 + offset;
  const cx2 = line.side === "left" ? line.x2 + offset * 0.55 : line.x2 - offset * 0.55;
  return `M ${line.x1} ${line.y1} C ${cx1} ${line.y1}, ${cx2} ${line.y2}, ${line.x2} ${line.y2}`;
}

export function LogoPhilosophySvg({ width, height, lines, activeId, reducedMotion, inView }: LogoPhilosophySvgProps) {
  if (width <= 0 || height <= 0 || lines.length === 0) return null;

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
    >
      <defs>
        {lines.map((line) => (
          <marker
            key={`arrow-${line.id}`}
            id={`arrow-${line.id}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={line.accent} />
          </marker>
        ))}
      </defs>

      {lines.map((line, index) => {
        const isHighlighted = activeId === null || activeId === line.id;
        const isFocused = activeId === line.id;
        const d = buildCurvePath(line);

        return (
          <motion.path
            key={line.id}
            d={d}
            fill="none"
            stroke={line.accent}
            strokeLinecap="round"
            markerEnd={`url(#arrow-${line.id})`}
            initial={reducedMotion ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: inView || reducedMotion ? 1 : 0,
              opacity: isFocused ? 1 : isHighlighted ? 0.65 : 0.2,
              strokeWidth: isFocused ? 2.4 : 1.5,
            }}
            transition={{
              pathLength: { duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.15 + index * 0.08, ease: "easeOut" },
              opacity: { duration: 0.2 },
              strokeWidth: { duration: 0.2 },
            }}
          />
        );
      })}
    </svg>
  );
}

export function computeLeaderLines(
  stageEl: HTMLElement | null,
  logoEl: HTMLElement | null,
  cardEls: Record<string, HTMLButtonElement | null>,
  items: readonly LogoPhilosophyItem[],
  darkSurface: boolean,
): { width: number; height: number; lines: LeaderLineGeometry[] } {
  if (!stageEl || !logoEl) return { width: 0, height: 0, lines: [] };
  const stageRect = stageEl.getBoundingClientRect();
  const logoRect = logoEl.getBoundingClientRect();
  const lines: LeaderLineGeometry[] = [];

  for (const item of items) {
    const cardEl = cardEls[item.id];
    if (!cardEl) continue;
    const cardRect = cardEl.getBoundingClientRect();
    const x1 = logoRect.left - stageRect.left + (item.xPct / 100) * logoRect.width;
    const y1 = logoRect.top - stageRect.top + (item.yPct / 100) * logoRect.height;
    const x2 = item.side === "left" ? cardRect.right - stageRect.left + 8 : cardRect.left - stageRect.left - 8;
    const y2 = cardRect.top - stageRect.top + 22;
    lines.push({ id: item.id, side: item.side, x1, y1, x2, y2, accent: darkSurface ? item.darkAccentHex : item.accentHex });
  }

  return { width: stageRect.width, height: stageRect.height, lines };
}
