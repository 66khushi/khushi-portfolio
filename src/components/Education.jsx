import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  return (
    <section id="education" className="divider-glow bg-[#13101B]/65 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
                Education
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.95rem,3vw,2.6rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#F5F1EC]">
                A little about my academic journey.
              </h2>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-8">
            {EDUCATION.map((item, index) => (
              <Reveal key={item.degree} delay={index * 0.08}>
                <SpotlightCard
                  className="rounded-2xl p-6"
                  spotlightColor="rgba(228, 195, 147, 0.12)"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C4B0EC]/25 bg-[#C4B0EC]/12 text-[#E4C393]">
                        <GraduationCap className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-serif text-[21px] font-normal leading-snug text-[#F5F1EC]">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-[14.5px] text-[#B6AEC0]">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                    <span className="w-fit shrink-0 rounded-full border border-[#E4C393]/35 bg-[#E4C393]/12 px-3.5 py-1.5 font-mono text-[12px] font-medium text-[#E4C393]">
                      {item.score}
                    </span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
