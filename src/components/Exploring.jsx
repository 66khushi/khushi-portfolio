import { Compass } from 'lucide-react';
import { EXPLORING } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Exploring() {
  return (
    <section id="exploring" className="divider-glow py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SpotlightCard
            className="rounded-2xl border-[#C4B0EC]/22 p-7 sm:p-10 lg:p-12"
            spotlightColor="rgba(196, 176, 236, 0.14)"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Currently Exploring</span>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.9rem,3vw,2.55rem)] font-normal leading-[1.16] tracking-[-0.02em] text-[#F5F1EC]">
                  {EXPLORING.heading}
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.76] text-[#C2B9CE]">
                  {EXPLORING.description}
                </p>
              </div>

              <div className="lg:col-span-6 lg:pl-6">
                <p className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E95AA]">
                  {EXPLORING.note}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {EXPLORING.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-[#D8C7F0]/18 bg-[#120F19]/80 px-3.5 py-2 text-[14px] text-[#E6DFEE] transition-colors hover:border-[#E4C393]/45 hover:bg-[#231D31] hover:text-[#E4C393]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
