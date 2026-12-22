import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  const [expandedIds, setExpandedIds] = useState([EXPERIENCES[0].id, EXPERIENCES[1].id]);

  const toggleItem = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="divider-glow relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
              My Journey
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F1EC]">
              Where I&apos;ve been building.
            </h2>
          </div>
        </Reveal>

        {/* Vertical editorial timeline */}
        <div className="relative mt-12">
          {/* Glowing vertical connector line */}
          <div
            className="absolute top-3 bottom-3 left-[213.5px] hidden w-[1px] bg-gradient-to-b from-[#C4B0EC]/65 via-[#E4C393]/40 to-transparent md:block"
            aria-hidden="true"
          />

          <div className="space-y-8 md:space-y-10">
            {EXPERIENCES.map((exp, index) => {
              const isOpen = expandedIds.includes(exp.id);
              return (
                <Reveal key={exp.id} delay={index * 0.08}>
                  <article className="relative grid grid-cols-1 gap-4 md:grid-cols-[190px_1fr] md:gap-12">
                    {/* Date column */}
                    <div className="md:pt-6 md:text-right">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C7F0]/18 bg-[#1C1727]/85 px-3 py-1 font-mono text-[11.5px] text-[#E4C393] md:border-transparent md:bg-transparent md:px-0 md:py-0">
                        <Calendar className="h-3 w-3 md:hidden" aria-hidden="true" />
                        {exp.duration}
                      </span>
                      <p className="mt-1.5 hidden items-center justify-end gap-1 text-[12.5px] text-[#9E95AA] md:flex">
                        <MapPin className="h-3 w-3 text-[#C4B0EC]" aria-hidden="true" />
                        {exp.location}
                      </p>
                    </div>

                    {/* Luminous timeline node */}
                    <span
                      className={`absolute top-7 left-[209px] hidden h-2.5 w-2.5 rounded-full ring-4 ring-[#0F0D14] md:block ${
                        index === 0
                          ? 'bg-[#E4C393] shadow-[0_0_16px_rgba(228,195,147,0.8)]'
                          : 'bg-[#C4B0EC] shadow-[0_0_14px_rgba(196,176,236,0.65)]'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Card content */}
                    <SpotlightCard className="rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-serif text-[26px] font-normal leading-tight text-[#F5F1EC]">
                            {exp.company}
                          </h3>
                          <p className="mt-1 text-[15px] font-medium text-[#C4B0EC]">
                            {exp.position}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleItem(exp.id)}
                          aria-expanded={isOpen}
                          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#D8C7F0]/20 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-[#DDD5E8] transition-colors hover:border-[#E4C393]/45 hover:text-[#E4C393]"
                        >
                          <span>{isOpen ? 'Hide details' : 'View details'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <p className="mt-4 text-[15.5px] leading-[1.72] text-[#C8BFCE]">
                        {exp.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 border-t border-[#D8C7F0]/12 pt-5">
                              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E4C393]">
                                Key Contributions
                              </p>
                              <ul className="space-y-2.5 text-[14.5px] leading-[1.68] text-[#BDB4C9]">
                                {exp.contributions.map((point) => (
                                  <li key={point} className="flex items-start gap-3">
                                    <span
                                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4B0EC]"
                                      aria-hidden="true"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Technology tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#D8C7F0]/14 bg-[#120F18]/70 px-2.5 py-1 text-[12px] text-[#CFC7DA]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
