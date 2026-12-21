"use client";

import { motion } from "framer-motion";
import type { SimpleTable } from "@/data/projects";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { ImagePlaceholder } from "@/components/case-study/ImagePlaceholder";
import { DataTable } from "@/components/case-study/DataTable";

// A row of concept sketches (image slots, placeholder until real ones land)
// above a comparison table of the directions they represent.
export function ConceptExplorationsSection({
  heading,
  subheading,
  images,
  table,
}: {
  heading: string;
  subheading?: string;
  images: { placeholder: string }[];
  table: SimpleTable;
}) {
  return (
    <div className="flex h-full flex-1 flex-col">
      <SectionHeading heading={heading} subheading={subheading} />
      <div className="mt-title-to-content flex flex-1 flex-col justify-center gap-8">
        <ul className="grid grid-cols-3 gap-4 sm:gap-6">
          {images.map((image, i) => (
            <motion.li
              key={i}
              className="flex justify-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ImagePlaceholder spec={image.placeholder} className="w-full max-w-[150px]" />
            </motion.li>
          ))}
        </ul>
        <DataTable table={table} dense />
      </div>
    </div>
  );
}
