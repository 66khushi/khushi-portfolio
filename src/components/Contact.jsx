import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CONTACT, PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [showNotice, setShowNotice] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 550);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setShowNotice('Copy failed — you can select the email address directly.');
      setTimeout(() => setShowNotice(null), 3200);
    }
  };

  const handleUnconfiguredSocial = (platform) => {
    setShowNotice(
      `${platform} URL is ready to configure inside src/data/portfolio.js.`
    );
    setTimeout(() => setShowNotice(null), 3800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer
        id="contact"
        className="divider-glow relative overflow-hidden bg-[#120F19] pt-20 pb-12 sm:pt-24"
      >
        {/* Warm atmospheric glow at bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#9D82DA]/16 via-[#E4C393]/8 to-transparent blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#E4C393]">
                Contact
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.2vw,3.3rem)] font-normal leading-[1.1] tracking-[-0.025em] text-[#F5F1EC]">
                {CONTACT.heading}
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.74] text-[#BDB4C9]">
                {CONTACT.description}
              </p>
            </div>
          </Reveal>

          {/* Direct Contact Details */}
          <Reveal delay={0.08}>
            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              <SpotlightCard
                className="rounded-xl px-4 py-5 text-center"
                spotlightColor="rgba(228, 195, 147, 0.14)"
              >
                <div className="flex flex-col items-center justify-between gap-2">
                  <Mail className="h-4.5 w-4.5 text-[#E4C393]" aria-hidden="true" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9E95AA]">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all text-[13.5px] font-medium text-[#F5F1EC] transition-colors hover:text-[#E4C393]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1 inline-flex items-center gap-1 rounded-md border border-[#D8C7F0]/18 bg-white/[0.04] px-2.5 py-1 text-[11.5px] text-[#CFC7DA] transition-colors hover:border-[#E4C393]/45 hover:text-[#E4C393]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#8AD39B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-xl px-4 py-5 text-center">
                <div className="flex h-full flex-col items-center justify-center gap-2">
                  <Phone className="h-4.5 w-4.5 text-[#C4B0EC]" aria-hidden="true" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9E95AA]">
                    Phone
                  </span>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-[14px] font-medium text-[#F5F1EC] transition-colors hover:text-[#E4C393]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded-xl px-4 py-5 text-center">
                <div className="flex h-full flex-col items-center justify-center gap-2">
                  <MapPin className="h-4.5 w-4.5 text-[#E4C393]" aria-hidden="true" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9E95AA]">
                    Location
                  </span>
                  <p className="text-[14px] font-medium text-[#F5F1EC]">
                    {PROFILE.location}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </Reveal>

          {/* Action Buttons */}
          <Reveal delay={0.14}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C4B0EC] to-[#E4C393] px-6 py-3.5 text-[14.5px] font-semibold text-[#120F18] shadow-[0_12px_28px_-10px_rgba(196,176,236,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgba(228,195,147,0.65)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Me an Email</span>
              </a>

              {PROFILE.socials.linkedin ? (
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8C7F0]/24 bg-[#1B1726]/80 px-5.5 py-3.5 text-[14.5px] font-medium text-[#F5F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4C393]/55 hover:text-[#E4C393]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('LinkedIn')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8C7F0]/24 bg-[#1B1726]/80 px-5.5 py-3.5 text-[14.5px] font-medium text-[#F5F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4C393]/55 hover:text-[#E4C393]"
                >
                  <Linkedin className="h-4 w-4 text-[#C4B0EC]" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </button>
              )}

              {PROFILE.socials.github ? (
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8C7F0]/24 bg-[#1B1726]/80 px-5.5 py-3.5 text-[14.5px] font-medium text-[#F5F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4C393]/55 hover:text-[#E4C393]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Visit GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('GitHub')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8C7F0]/24 bg-[#1B1726]/80 px-5.5 py-3.5 text-[14.5px] font-medium text-[#F5F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4C393]/55 hover:text-[#E4C393]"
                >
                  <Github className="h-4 w-4 text-[#E4C393]" aria-hidden="true" />
                  <span>Visit GitHub</span>
                </button>
              )}
            </div>

            {/* Subtle inline notice for placeholder links */}
            <AnimatePresence>
              {showNotice && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mx-auto mt-4 w-fit rounded-full border border-[#E4C393]/35 bg-[#E4C393]/12 px-4 py-1.5 text-center text-[12.5px] text-[#EED9B7]"
                  role="status"
                >
                  {showNotice}
                </motion.p>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Bottom signature bar */}
          <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-[#D8C7F0]/12 pt-7 text-[13.5px] text-[#9E95AA] sm:flex-row">
            <p className="font-serif italic text-[18px] text-[#E4C393]">
              {CONTACT.footerNote}
            </p>
            <p>
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll-to-top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed right-6 bottom-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C7F0]/28 bg-[#1B1626]/92 text-[#E4C393] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#E4C393]/65"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
