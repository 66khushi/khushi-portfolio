import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D8C7F0]/14 bg-[#0F0D14]/82 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Left: Brand mark */}
        <a
          href="#home"
          className="group flex items-baseline gap-2.5 font-serif text-[21px] font-medium tracking-[-0.015em] text-[#F5F1EC] transition-colors hover:text-[#E4C393]"
        >
          <span>{PROFILE.name}</span>
          <span
            className="hidden h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-[#C4B0EC] to-[#E4C393] transition-transform duration-300 group-hover:scale-150 sm:inline-block"
            aria-hidden="true"
          />
        </a>

        {/* Right: Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              data-active={activeId === link.id}
              className={`nav-link text-[14px] transition-colors ${
                activeId === link.id
                  ? 'font-medium text-[#F5F1EC]'
                  : 'text-[#A9A0B6] hover:text-[#F5F1EC]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-1 inline-flex items-center justify-center rounded-lg border border-[#E4C393]/45 bg-gradient-to-r from-[#C4B0EC] to-[#E4C393] px-4.5 py-2 text-[13.5px] font-semibold text-[#120F18] shadow-[0_8px_24px_-10px_rgba(196,176,236,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(228,195,147,0.65)]"
          >
            Let&apos;s Talk
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8C7F0]/20 bg-[#1B1725]/85 text-[#F5F1EC] transition-colors hover:border-[#C4B0EC]/50 md:hidden"
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-b border-[#D8C7F0]/15 bg-[#120F19]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                    activeId === link.id
                      ? 'bg-[#C4B0EC]/15 font-medium text-[#E4C393]'
                      : 'text-[#BDB4C9] hover:bg-white/5 hover:text-[#F5F1EC]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#C4B0EC] to-[#E4C393] px-4 py-3 text-[14.5px] font-semibold text-[#120F18]"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
