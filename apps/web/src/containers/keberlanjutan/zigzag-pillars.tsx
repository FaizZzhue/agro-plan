import { FadeContent } from "@/components/motion/fade-content";
import { ParallaxPhotoFrame } from "@/components/motion/parallax-photo-frame";
import type { ZigZagPillar } from "@/types/public";

type ZigZagPillarsProps = { pillars: readonly ZigZagPillar[] };

export function ZigZagPillars({ pillars }: ZigZagPillarsProps) {
  return (
    <div className="space-y-12">
      {pillars.map((pillar) => (
        <FadeContent key={pillar.title} className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className={pillar.reverse ? "order-2 lg:order-2 lg:col-span-6" : "order-2 lg:order-1 lg:col-span-6"}>
            <p className="text-xs font-semibold text-[#1e4d36]">{pillar.category}</p>
            <h3 className="mt-2 font-display text-[clamp(1.55rem,2.5vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#132a1e]">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">{pillar.description}</p>
          </div>
          <div className={pillar.reverse ? "order-1 lg:order-1 lg:col-span-6" : "order-1 lg:order-2 lg:col-span-6"}>
            <ParallaxPhotoFrame src={pillar.image} alt={pillar.alt} maskClass={pillar.maskClass} />
          </div>
        </FadeContent>
      ))}
    </div>
  );
}
