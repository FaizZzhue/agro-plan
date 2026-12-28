import * as React from "react";
import Link from "next/link";
import { BlurText } from "@/components/motion/blur-text";
import { ParallaxImage } from "@/components/motion/parallax-image";
import type { BreadcrumbItem } from "@/types/navigation";

type PublicHeroProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  align?: "left" | "center" | "right";
  breadcrumbs?: readonly BreadcrumbItem[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
};

export function PublicHero({ imageSrc, imageAlt, title, subtitle, align = "left", breadcrumbs, children, aside }: PublicHeroProps) {
  const crumbAlign = align === "center" ? "justify-center" : align === "right" ? "justify-start lg:justify-end" : "justify-start";
  const boxAlign = align === "center" ? "mx-auto max-w-4xl text-center" : align === "right" ? "ml-auto max-w-3xl text-left lg:text-right" : "max-w-3xl text-left";

  return (
    <section className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#0d1f16]">
      <ParallaxImage src={imageSrc} alt={imageAlt} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#132a1e]/55 to-[#0d1f16]/25" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-24 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className={`mb-5 flex flex-wrap items-center gap-2 text-xs text-white/75 ${crumbAlign}`}>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 ? <span aria-hidden="true">/</span> : null}
                {crumb.href ? <Link href={crumb.href} className="hover:text-white">{crumb.label}</Link> : <span className="font-medium text-[#c5e87d]">{crumb.label}</span>}
              </React.Fragment>
            ))}
          </nav>
        ) : null}

        {aside ? (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <BlurText as="h1" text={title} className="font-display text-[clamp(2.2rem,4.3vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white" />
              <p className="mt-4 max-w-xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base">{subtitle}</p>
              {children ? <div className="mt-7">{children}</div> : null}
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">{aside}</div>
          </div>
        ) : (
          <div className={boxAlign}>
            <BlurText as="h1" text={title} className="font-display text-[clamp(2.15rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white" />
            <p className={align === "center" ? "mx-auto mt-4 max-w-2xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base" : "mt-4 max-w-2xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base"}>{subtitle}</p>
            {children ? <div className="mt-7">{children}</div> : null}
          </div>
        )}
      </div>
    </section>
  );
}
