import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Exploring } from './components/Exploring';
import { FocusMarquee } from './components/FocusMarquee';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="velvet-bg min-h-screen text-[#F5F1EC]">
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-[#C4B0EC] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0F0D14]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <FocusMarquee />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Exploring />
        </main>

        <Contact />
      </div>
    </MotionConfig>
  );
}
