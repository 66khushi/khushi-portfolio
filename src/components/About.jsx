import { ABOUT } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function About() {
  return (
    <section
      id="about"
      className="relative bg-[#13101B]/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Section label & heading */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
                A Little About Me
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,2.9rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F1EC]">
                {ABOUT.heading}
              </h2>
              <div className="mt-6 h-[1px] w-14 bg-gradient-to-r from-[#C4B0EC] to-[#E4C393]" />
              <p className="mt-5 font-hand text-[26px] leading-snug text-[#C4B0EC]">
                &ldquo;{ABOUT.personalNote}&rdquo;
              </p>
            </Reveal>
          </div>

          {/* Conversational copy & highlights */}
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="space-y-4.5 text-[16px] leading-[1.8] text-[#C8BFCE] sm:text-[17px]">
                {ABOUT.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'font-serif text-[25px] leading-snug text-[#F5F1EC]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Grounded highlights grid */}
            <Reveal delay={0.16}>
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT.highlights.map((item) => (
                  <SpotlightCard
                    key={item.detail}
                    className="rounded-xl px-5 py-4.5 hover:-translate-y-0.5"
                    spotlightColor="rgba(228, 195, 147, 0.12)"
                  >
                    <p className="font-serif text-[22px] font-normal text-[#E4C393]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#BDB4C9]">{item.detail}</p>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
