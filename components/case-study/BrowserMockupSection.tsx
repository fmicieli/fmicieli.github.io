"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
 *
 * With `perPage` the windows are shown a page at a time (bigger windows), with
 * arrows and dots to move between pages; within a page the windows slide in one
 * after the other.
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

function PagerButton({ direction, disabled, onClick }: { direction: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous screens" : "Next screens"}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-[opacity,color] hover:text-text-primary disabled:cursor-default disabled:opacity-30 disabled:hover:text-text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d={direction === "prev" ? "M9 2 4 7l5 5" : "M5 2l5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

// Written out in full so Tailwind sees the class names.
const COLUMNS: Record<number, string> = { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };

export function BrowserMockupSection({
  heading,
  subheading,
  url,
  screens,
  perPage,
}: {
  heading: string;
  subheading: string;
  /** Default text for every window's address pill (a screen can set its own). */
  url: string;
  screens: BrowserScreen[];
  /** Windows per page; omit to show all at once. */
  perPage?: number;
}) {
  // Index into `screens`, or null when no popup is open — clicking a window
  // opens its screenshot full-size in a Modal (same behavior as the filmstrip),
  // since at a third of the page width the UI text is too small to read.
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openScreen = openIndex !== null ? screens[openIndex] : null;

  const pageSize = Math.min(Math.max(perPage ?? screens.length, 1), 4);
  const pageCount = Math.ceil(screens.length / pageSize);
  const paged = pageCount > 1;
  const [page, setPage] = useState(0);
  // +1 when moving forward, -1 back: windows enter from, and leave toward, that side.
  const [direction, setDirection] = useState(1);
  const goTo = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), pageCount - 1);
    if (clamped === page) return;
    setDirection(clamped > page ? 1 : -1);
    setPage(clamped);
  };
  const first = page * pageSize;
  const visible = screens.slice(first, first + pageSize);

  return (
    <div className="flex h-full flex-1 flex-col">
      <SectionHeading heading={heading} subheading={subheading} />
      <div className="mt-title-to-content flex flex-1 flex-col justify-center">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            className={`grid grid-cols-1 gap-x-[21px] gap-y-6 pt-1 ${COLUMNS[Math.min(visible.length, 4)]} sm:grid-rows-[auto_auto] sm:gap-y-0`}
            // A last page with fewer windows than the others: keep each window the
            // same width as on a full page, and center the group.
            style={
              visible.length < pageSize
                ? { width: `calc((100% - ${(pageSize - 1) * 21}px) / ${pageSize} * ${visible.length} + ${(visible.length - 1) * 21}px)`, marginInline: "auto" }
                : undefined
            }
            exit={{ opacity: 0, x: -direction * 24, transition: { duration: 0.18 } }}
          >
            {visible.map((screen, i) => (
              <motion.div
                key={screen.caption}
                className="grid min-w-0 grid-rows-[auto_auto] gap-y-[15px] sm:row-span-2 sm:grid-rows-subgrid"
                initial={paged ? { opacity: 0, x: direction * 40 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, margin: "-40px" }}
                transition={{ duration: 0.45, delay: paged ? 0.05 + i * 0.22 : i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(first + i)}
                  aria-label={`View ${screen.caption} in detail`}
                  className="block h-fit w-full min-w-0 self-start text-left transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                >
                  <BrowserWindow url={screen.url ?? url} image={screen.image} />
                </button>
                <p className="text-center text-[15px] leading-5 text-text-secondary">{screen.caption}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {paged && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <PagerButton direction="prev" disabled={page === 0} onClick={() => goTo(page - 1)} />
            <div className="flex items-center gap-2" role="group" aria-label="Screens">
              {Array.from({ length: pageCount }, (_, p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => goTo(p)}
                  aria-label={pageSize === 1 || p * pageSize + 1 === Math.min((p + 1) * pageSize, screens.length) ? `Screen ${p * pageSize + 1}` : `Screens ${p * pageSize + 1} to ${Math.min((p + 1) * pageSize, screens.length)}`}
                  aria-current={p === page}
                  className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${p === page ? "w-6 bg-accent" : "w-2 bg-white/25 hover:bg-white/40"}`}
                />
              ))}
            </div>
            <PagerButton direction="next" disabled={page === pageCount - 1} onClick={() => goTo(page + 1)} />
          </div>
        )}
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
