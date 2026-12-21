"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslation } from "@/lib/i18n/ui";
import { getProjects } from "@/data/getProjects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export function ProjectsGrid() {
  const { language } = useLanguage();
  const t = useTranslation();
  const projects = getProjects(language).filter((project) => !project.hidden);

  return (
    <section id="projects" className="relative flex min-h-screen flex-col px-page-x pt-section-top pb-12">
      <Reveal>
        <h2 className="font-display text-display font-bold text-text-primary">{t.projectsGrid.heading}</h2>
      </Reveal>
      <div className="mt-title-to-content flex flex-1 flex-col justify-center">
        {/* ProjectCard itself switches from a stacked (image on top) to a
            side-by-side row layout at `sm` (640px) — fine as long as the
            card has a full container's worth of width to do that in. Two
            cards per row only on large screens (1700px+): there each card
            is ~660px+ wide, so its text column is wide enough to sit within
            the cover's own height and the cover fits its card exactly. At
            the in-between widths (tablet / laptop) the cards go one under
            the other instead — at ~500px each (two columns on a 1280px
            screen) the text column was squeezed, the card grew taller than
            its cover and the cover stopped fitting. Cards in the same row
            share one height (h-full down to the card) and, being equal
            grid tracks, one width. */}
        <div className="grid gap-8 min-[1700px]:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
