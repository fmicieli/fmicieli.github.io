"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { BrowserScreen } from "@/data/projects";
import { SectionHeading } from "@/components/case-study/SectionHeading";
import { Modal } from "@/components/Modal";

/**
 * A desktop screenshot inside a browser-window frame (title bar with the three
 * window dots and an address pill), drawn entirely in CSS — there is no frame
 * asset, unlike IPhoneMockup. The screenshot is shown whole, never cropped.
 *
 * Every window has exactly the same size: the body is a fixed-ratio box
 * (SCREENSHOT_ASPECT, the tallest screenshot's ratio) and the image sits at
 * its top; a screenshot that is a little shorter just leaves white page below
 * it (the captured admin UI is white), instead of making its window shorter.
 *
 * The frame uses the same translucent surface / hairline border as the other
 * case-study cards, so it reads as part of the page instead of a pasted-in
 * device. The screenshot area is white because the captured admin UI is.
 *
 * Windows are laid out in a CSS Grid with two rows (window, caption) and each
 * column a subgrid spanning both: screenshots with slightly different aspect
 * ratios end up with different window heights, yet every caption still starts
 * on the same line.
 */
/** Ratio of the tallest admin screenshot (1800x1137): all windows use it. */
const SCREENSHOT_ASPECT = "1800 / 1137";

function BrowserWindow({ url, image }: { url: string; image: BrowserScreen["image"] }) {
  return (
    <div className="overflow-hidden rounded-[8px] border border-border border-t-[var(--color-border-top-highlight)] bg-surface shadow-card">
      <div className="flex h-[26px] items-center gap-[10px] border-b border-border bg-white/[0.06] px-[10px]" aria-hidden="true">
        <div className="flex shrink-0 gap-[5px]">
          <span className="h-[8px] w-[8px] rounded-full bg-white/30" />
          <span className="h-[8px] w-[8px] rounded-full bg-white/30" />
          <span className="h-[8px] w-[8px] rounded-full bg-white/30" />
        </div>
        {/* min-w-0 + flex-1 (not a fixed %): the pill shrinks and truncates in a
            narrow column, so the frame never gets wider than its column and
            overlaps its neighbor. */}
        <div className="flex h-[16px] min-w-0 flex-1 items-center justify-center rounded-full bg-white/[0.08] px-2">
          <span className="truncate text-[10px] leading-none text-text-secondary">{url}</span>
        </div>
        {/* Same width as the dots so the address pill stays centered. */}
        <div className="w-[34px] shrink-0" />
      </div>
      <div className="w-full bg-white" style={{ aspectRatio: SCREENSHOT_ASPECT }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.alt} className="block h-full w-full object-contain object-top" />
      </div>
    </div>
  );
}

export function BrowserMockupSection({
  heading,
  subheading,
  url,
  screens,
}: {
  heading: string;
  subheading: string;
  /** Default text for every window's address pill (a screen can set its own). */
  url: string;
  screens: BrowserScreen[];
}) {
  // Index into `screens`, or null when no popup is open — clicking a window
  // opens its screenshot full-size in a Modal (same behavior as the filmstrip),
  // since at a third of the page width the UI text is too small to read.
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openScreen = openIndex !== null ? screens[openIndex] : null;
  // One column per window up to four (3 for the admin trio, 4 for the store flow).
  // Written out in full so Tailwind sees the class names.
  const columns = screens.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3";

  return (
    <div className="flex h-full flex-1 flex-col">
      <SectionHeading heading={heading} subheading={subheading} />
      <div className="mt-title-to-content flex flex-1 flex-col justify-center">
        <div className={`grid grid-cols-1 gap-x-[21px] gap-y-6 pt-1 ${columns} sm:grid-rows-[auto_auto] sm:gap-y-0`}>
          {screens.map((screen, i) => (
            <motion.div
              key={screen.caption}
              className="grid min-w-0 grid-rows-[auto_auto] gap-y-[15px] sm:row-span-2 sm:grid-rows-subgrid"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`View ${screen.caption} in detail`}
                className="block h-fit w-full min-w-0 self-start text-left transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
              >
                <BrowserWindow url={screen.url ?? url} image={screen.image} />
              </button>
              <p className="text-center text-[15px] leading-5 text-text-secondary">{screen.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {openScreen && (
        <Modal open={true} onClose={() => setOpenIndex(null)} title={openScreen.caption}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={openScreen.image.src} alt={openScreen.image.alt} className="mx-auto block h-auto w-full rounded-[2px] bg-white" />
        </Modal>
      )}
    </div>
  );
}
