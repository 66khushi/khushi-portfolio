import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-18 lg:pb-26"
    >
      {/* Ambient soft atmospheric light washes */}
      <div
        aria-hidden="true"
        className="orb-primary pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-[#8D6FD1]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="orb-secondary pointer-events-none absolute top-12 -right-20 h-[380px] w-[380px] rounded-full bg-[#E4C393]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Introduction */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D8C7F0]/20 bg-[#1C1727]/80 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E4C393]" aria-hidden="true" />
              <span className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#D7CBE8]">
                {PROFILE.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(2.55rem,5.2vw,4.25rem)] font-normal leading-[1.07] tracking-[-0.025em] text-[#F5F1EC]"
            >
              Building things with AI,{' '}
              <span className="text-luminous italic">curiosity,</span> and a little bit of
              creativity.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[560px] text-[16.5px] leading-[1.75] text-[#BDB4C9] sm:text-[17.5px]"
            >
              {PROFILE.hero.summary}
            </motion.p>

            {/* Primary CTA group */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C4B0EC] to-[#E4C393] px-6 py-3.5 text-[14.5px] font-semibold text-[#120F18] shadow-[0_12px_30px_-10px_rgba(196,176,236,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(228,195,147,0.6)]"
              >
                <span>View My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8C7F0]/24 bg-[#1C1727]/75 px-5.5 py-3.5 text-[14.5px] font-medium text-[#F5F1EC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4C393]/55 hover:text-[#E4C393]"
              >
                <span>Get In Touch</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="group inline-flex items-center gap-1.5 px-2.5 py-2.5 text-[14px] font-medium text-[#C8BFCE] underline decoration-[#C4B0EC]/45 underline-offset-[5px] transition-colors hover:text-[#F5F1EC] hover:decoration-[#E4C393]"
              >
                <Download className="h-4 w-4 text-[#E4C393] transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Location & availability line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-9 flex items-center gap-2.5 text-[13.5px] text-[#A89FB5]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E4C393] opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E4C393]" />
              </span>
              <MapPin className="h-3.5 w-3.5 text-[#C4B0EC]" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </motion.div>
          </div>

          {/* Right column: Elevated editorial portrait frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:max-w-[405px]"
          >
            {/* Soft luminous aura halo behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-[#9D82DA]/30 via-[#C4B0EC]/12 to-[#E4C393]/28 blur-2xl"
            />

            {/* Offset editorial corner frame */}
            <div
              aria-hidden="true"
              className="absolute -right-3.5 -bottom-3.5 h-full w-full rounded-[1.5rem] border border-[#E4C393]/30 bg-gradient-to-br from-[#C4B0EC]/8 to-transparent"
            />

            <motion.div
              whileHover={{ y: -4, rotate: -0.4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[1.5rem] border border-[#E8DFF5]/22 bg-[#1B1626]/90 p-3 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.05rem] bg-[#ECEAE8]">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.photoAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                {/* Very subtle warm bottom vignette so image melts beautifully into the dark frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120F18]/55 via-[#120F18]/18 to-transparent"
                />

                {/* Delicate floating editorial tag */}
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-xl border border-white/20 bg-[#14101C]/72 px-3.5 py-2 backdrop-blur-md">
                  <div>
                    <p className="font-serif text-[15px] leading-tight text-[#F5F1EC]">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E4C393]">
                      AI Engineer
                    </p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-[#C4B0EC]" aria-hidden="true" />
                </div>
              </div>

              {/* Handwritten caption underneath portrait */}
              <div className="flex items-center justify-between px-2.5 pt-3.5 pb-1">
                <p className="font-hand text-[23px] leading-none text-[#E4C393]">
                  {PROFILE.hero.handwrittenNote}
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E95AA]">
                  2026
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 hidden items-center gap-2.5 lg:flex"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#9E95AA] transition-colors hover:text-[#F5F1EC]"
          >
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C7F0]/22 bg-[#1C1727]/80 transition-colors group-hover:border-[#E4C393]/60 group-hover:text-[#E4C393]"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
            <span>Scroll to explore</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
