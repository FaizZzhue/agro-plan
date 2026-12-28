import { FadeContent } from "@/components/motion/fade-content";
import { TiltedCard } from "@/components/motion/tilted-card";
import type { PartnershipScheme } from "@/types/public";

type PartnershipSchemesBentoProps = { schemes: readonly PartnershipScheme[] };

export function PartnershipSchemesBento({ schemes }: PartnershipSchemesBentoProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
      {schemes.map((scheme, idx) => (
        <FadeContent key={scheme.title} delay={idx * 0.07} className={scheme.span}>
          <TiltedCard maxTilt={3} scaleOnHover={1.012} className="h-full">
            <div className={`flex h-full min-h-[230px] flex-col justify-between rounded-3xl p-6 sm:p-7 ${scheme.surface}`}>
              <p className={`text-xs font-semibold ${scheme.tagColor}`}>{scheme.tag}</p>
              <div className="mt-5">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{scheme.title}</h3>
                <p className={`mt-2 text-sm leading-[1.65] ${scheme.descColor}`}>{scheme.description}</p>
              </div>
            </div>
          </TiltedCard>
        </FadeContent>
      ))}
    </div>
  );
}
