import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Film,
  Github,
  Image as ImageIcon,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ArchitectureFlow } from './ArchitectureFlow';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="thin-scroll relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D8C7F0]/22 bg-[#161220] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#D8C7F0]/14 bg-[#161220]/95 px-6 py-5 backdrop-blur-md sm:px-8">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E4C393]">
                  {project.number} · {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-serif text-[26px] font-normal leading-tight text-[#F5F1EC] sm:text-[30px]"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D8C7F0]/20 bg-white/[0.04] text-[#DDD5E8] transition-colors hover:border-[#E4C393]/55 hover:text-[#E4C393]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="space-y-7 px-6 py-6 sm:px-8 sm:py-7">
              {/* Summary & Role */}
              <div className="space-y-3">
                <p className="text-[16px] leading-[1.74] text-[#F5F1EC]">
                  {project.summary}
                </p>
                <p className="text-[15px] leading-[1.74] text-[#BDB4C9]">
                  {project.roleDetails}
                </p>
                {project.roleNote && (
                  <div className="rounded-lg border border-[#C4B0EC]/28 bg-[#C4B0EC]/10 px-4 py-3 text-[13.5px] text-[#E7DDF7]">
                    {project.roleNote}
                  </div>
                )}
              </div>

              {/* Screenshot / Demo Placeholder */}
              {project.screenshot ? (
                <div className="overflow-hidden rounded-xl border border-[#D8C7F0]/18 bg-[#100D17]">
                  <img
                    src={project.screenshot}
                    alt={`${project.name} preview`}
                    className="w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#D8C7F0]/24 bg-[#110E19] px-6 py-10 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C7F0]/18 bg-[#1D1829] text-[#E4C393]">
                    {project.hasVideoPlaceholder ? (
                      <Film className="h-5 w-5 stroke-[1.5]" />
                    ) : (
                      <ImageIcon className="h-5 w-5 stroke-[1.5]" />
                    )}
                  </div>
                  <p className="text-[13.5px] font-medium text-[#E5DEEF]">
                    {project.screenshotNote}
                  </p>
                  <p className="font-mono text-[11px] text-[#9E95AA]">
                    Add image or video path in src/data/portfolio.js
                  </p>
                </div>
              )}

              {/* Architecture / Workflow diagram */}
              {project.architecture && (
                <ArchitectureFlow
                  title={project.architectureTitle}
                  steps={project.architecture}
                />
              )}

              {/* Grounded Facts */}
              {project.facts && (
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  {project.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-[#D8C7F0]/14 bg-[#120F19] p-4"
                    >
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#E4C393]">
                        {fact.label}
                      </p>
                      <p className="mt-1.5 text-[14px] font-medium leading-snug text-[#F5F1EC]">
                        {fact.value}
                      </p>
                      {fact.note && (
                        <p className="mt-1 text-[12px] text-[#A89FB5]">{fact.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Contributions */}
              <div>
                <h4 className="mb-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#E4C393]">
                  What I Worked On
                </h4>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.7] text-[#C8BFCE]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4B0EC]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div>
                <h4 className="mb-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#9E95AA]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#D8C7F0]/16 bg-[#100D17] px-2.5 py-1 text-[12.5px] text-[#DDD5E8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Configurable links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#D8C7F0]/14 pt-5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C4B0EC] to-[#E4C393] px-4 py-2 text-[13.5px] font-semibold text-[#120F18]"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#D8C7F0]/22 bg-white/[0.02] px-4 py-2 text-[13px] text-[#A89FB5]">
                    <Github className="h-3.5 w-3.5 text-[#C4B0EC]" />
                    <span>GitHub link coming soon</span>
                  </span>
                )}

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D8C7F0]/24 bg-white/[0.04] px-4 py-2 text-[13.5px] font-medium text-[#F5F1EC] transition-colors hover:border-[#E4C393]/55"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#D8C7F0]/22 bg-white/[0.02] px-4 py-2 text-[13px] text-[#A89FB5]">
                    <ExternalLink className="h-3.5 w-3.5 text-[#E4C393]" />
                    <span>Demo preview coming soon</span>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProject = PROJECTS[0];
  const otherProjects = PROJECTS.slice(1);

  return (
    <section
      id="projects"
      className="divider-glow relative bg-[#13101B]/65 py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle atmospheric wash behind featured work */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[360px] w-[360px] rounded-full bg-[#9D82DA]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
              Selected Work
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F1EC]">
              Things I&apos;ve worked on.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.72] text-[#B6AEC0]">
              A few projects that taught me a lot and pushed me to build better things.
            </p>
          </div>
        </Reveal>

        {/* Featured Project 01: Vivan */}
        <Reveal delay={0.08} className="mt-12">
          <SpotlightCard
            as="article"
            spotlightColor="rgba(228, 195, 147, 0.12)"
            className="group rounded-2xl border-[#E4C393]/24 p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4C393]/35 bg-[#E4C393]/12 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#E4C393]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Featured · {featuredProject.number}
                </span>
                <span className="text-[13.5px] text-[#BDB4C9]">
                  {featuredProject.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(featuredProject)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C4B0EC] to-[#E4C393] px-4.5 py-2.5 text-[13.5px] font-semibold text-[#120F18] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(228,195,147,0.6)]"
              >
                <span>Explore Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F1EC]">
                  {featuredProject.name}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.74] text-[#D7CFE2]">
                  {featuredProject.summary}
                </p>
                <p className="mt-3 text-[15px] leading-[1.72] text-[#B2A9BF]">
                  {featuredProject.roleDetails}
                </p>
              </div>

              {/* Grounded key facts */}
              <div className="space-y-3 lg:col-span-5">
                {featuredProject.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-[#D8C7F0]/14 bg-[#120F19]/80 px-4 py-3.5"
                  >
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#E4C393]">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-[14px] font-medium leading-snug text-[#F5F1EC]">
                      {fact.value}
                    </p>
                    {fact.note && (
                      <p className="mt-0.5 text-[12px] text-[#9E95AA]">{fact.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Dedicated Voice Pipeline Architecture Diagram */}
            <div className="mt-8">
              <ArchitectureFlow
                title={featuredProject.architectureTitle}
                steps={featuredProject.architecture}
              />
            </div>

            {/* Tags */}
            <div className="mt-7 flex flex-wrap gap-2 border-t border-[#D8C7F0]/12 pt-6">
              {featuredProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#D8C7F0]/14 bg-[#120F19]/75 px-2.5 py-1 text-[12px] text-[#D2C9DE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Remaining Projects Grid (02–05) */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className="flex">
              <SpotlightCard
                as="article"
                className="group flex h-full w-full rounded-2xl p-6 hover:-translate-y-1 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E4C393]">
                    {project.number} · {project.category.split(' / ')[0]}
                  </span>
                  {project.hasVideoPlaceholder ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#A89FB5]">
                      <Film className="h-3 w-3 text-[#C4B0EC]" /> Demo slot
                    </span>
                  ) : (
                    <span className="font-mono text-[10.5px] text-[#9E95AA]">
                      Case study
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-[25px] font-normal leading-[1.2] text-[#F5F1EC] transition-colors group-hover:text-[#E4C393]">
                  {project.name}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#BDB4C9]">
                  {project.summary}
                </p>

                {project.roleNote && (
                  <p className="mt-3 rounded-lg border border-[#C4B0EC]/22 bg-[#C4B0EC]/[0.08] px-3.5 py-2 text-[12.5px] leading-snug text-[#DDD2EE]">
                    {project.roleNote}
                  </p>
                )}

                {project.architecture && (
                  <div className="mt-5 rounded-lg border border-[#D8C7F0]/14 bg-[#120F19]/80 px-3.5 py-3">
                    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E4C393]">
                      {project.architectureTitle}
                    </p>
                    <p className="text-[12px] leading-relaxed text-[#C8BFCE]">
                      {project.architecture.map((s) => s.label).join(' → ')}
                    </p>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#D8C7F0]/14 bg-[#120F19]/70 px-2.5 py-1 text-[11.5px] text-[#CFC7DA]"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 6 && (
                    <span className="rounded-md border border-[#D8C7F0]/14 bg-[#120F19]/70 px-2 py-1 font-mono text-[11px] text-[#A89FB5]">
                      +{project.tags.length - 6}
                    </span>
                  )}
                </div>

                {/* Action row pinned to bottom */}
                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-[#D8C7F0]/12 pt-5">
                    <span className="font-mono text-[11px] text-[#9E95AA]">
                      {project.screenshot ? 'Preview available' : 'Assets configurable'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C4B0EC] transition-colors group-hover:text-[#E4C393]"
                    >
                      <span>Explore Project</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
