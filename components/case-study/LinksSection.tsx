"use client";

import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/case-study/SectionHeading";

const CARD_CLASS =
  "flex flex-col rounded-card border border-border border-t-[var(--color-border-top-highlight)] bg-surface p-5 shadow-card backdrop-blur-card";

// A project's outbound links (repo, live demo, docs...). Last block of the
// page, so — like NextStepsSection/ClosingSection — it carries the Footer,
// pinned to the bottom of its viewport. An entry with no `href` yet renders
// as plain text rather than a link to nowhere.
export function LinksSection({
  heading,
  subheading,
  links,
}: {
  heading: string;
  subheading?: string;
  links: { label: string; description?: string; href?: string }[];
}) {
  return (
    <div className="flex h-full flex-1 flex-col">
      <SectionHeading heading={heading} subheading={subheading} />
      <div className="mt-title-to-content flex flex-1 flex-col justify-center">
        <ul className="grid gap-4 sm:grid-cols-2">
          {links.map((link, i) => {
            const body = (
              <>
                <p className="font-display text-card-title font-bold text-text-primary">{link.label}</p>
                {link.description && (
                  <p className="mt-1.5 text-body leading-relaxed text-text-secondary">{link.description}</p>
                )}
              </>
            );
            return (
              <motion.li
                key={link.label + i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {link.href ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${CARD_CLASS} h-full transition-colors hover:border-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={`${CARD_CLASS} h-full`}>{body}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
