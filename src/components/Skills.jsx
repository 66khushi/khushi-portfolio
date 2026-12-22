import { SKILL_CATEGORIES } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Skills() {
  return (
    <section id="skills" className="divider-glow relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
              What I Work With
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F1EC]">
              My everyday toolkit.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.72] text-[#B6AEC0]">
              Technologies and tools I reach for when designing prompts, wiring APIs, and
              shipping practical AI applications.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05} className="flex">
              <SpotlightCard
                className="flex h-full w-full rounded-2xl p-6 hover:-translate-y-0.5"
                spotlightColor={
                  index % 2 === 0
                    ? 'rgba(196, 176, 236, 0.14)'
                    : 'rgba(228, 195, 147, 0.12)'
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-[22px] font-normal text-[#F5F1EC]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-[#E4C393]">
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A89FB5]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#D8C7F0]/15 bg-[#120F19]/80 px-2.5 py-1.5 text-[13px] font-medium text-[#E4DCEB] transition-colors hover:border-[#E4C393]/45 hover:bg-[#221C30] hover:text-[#E4C393]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
