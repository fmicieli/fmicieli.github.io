"use client";

import { motion } from "framer-motion";
import type { WireframeScreen } from "@/data/projects";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { ImagePlaceholder } from "@/components/case-study/ImagePlaceholder";
import { useTranslation } from "@/lib/i18n/ui";

// Same ratio the wireframe filmstrips lock their cards to — every Stride
// screen (low-fi and hi-fi) shares it, so a pair lines up exactly.
const SCREEN_ASPECT = "375 / 812";

function PairImage({ image }: { image: WireframeScreen["image"] }) {
  if ("placeholder" in image) {
    return <ImagePlaceholder spec={image.placeholder} className="w-full" />;
  }
  return (
    <div className="w-full overflow-hidden rounded-[2px] border border-border" style={{ aspectRatio: SCREEN_ASPECT }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
    </div>
  );
}

// Side-by-side before/after image pairs, one caption line under each. An
// image slot can be a real screen or, until it exists, a placeholder.
export function BeforeAfterPairsSection({
  heading,
  subheading,
  pairs,
}: {
  heading: string;
  subheading?: string;
  pairs: { before: WireframeScreen["image"]; after: WireframeScreen["image"]; caption: string }[];
}) {
  const t = useTranslation();
  return (
    <div className="flex h-full flex-1 flex-col">
      <SectionHeading heading={heading} subheading={subheading} />
      <div className="mt-title-to-content flex flex-1 flex-col justify-center">
        <ul className="grid gap-8 sm:grid-cols-3">
          {pairs.map((pair, i) => (
            <motion.li
              key={i}
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex w-full max-w-[320px] gap-3">
                <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
                  <p className="text-label font-semibold uppercase tracking-[0.08em] text-text-secondary">
                    {t.caseStudy.before}
                  </p>
                  <PairImage image={pair.before} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
                  <p className="text-label font-semibold uppercase tracking-[0.08em] text-accent">
                    {t.caseStudy.after}
                  </p>
                  <PairImage image={pair.after} />
                </div>
              </div>
              <p className="max-w-[320px] text-center text-body leading-relaxed text-text-secondary">
                {pair.caption}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
