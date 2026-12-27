import React, { useState, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSectionVogue from './components/AboutSectionVogue';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ChatIcon from './components/ChatIcon';
import Chatbot from './components/Chatbot';
import { NAV_ITEMS, SITE_TITLE } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const navSentinelRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = SITE_TITLE;

    // Active section tracking using a reading-band rootMargin so tall sections & mobile viewports never get stuck
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => sectionObserver.observe(section));

    // Zero-scroll-listener sticky navbar state
    let sentinelObserver: IntersectionObserver | null = null;
    if (navSentinelRef.current) {
      sentinelObserver = new IntersectionObserver(
        ([entry]) => {
          setIsNavScrolled(!entry.isIntersecting);
        },
        { threshold: 0 }
      );
      sentinelObserver.observe(navSentinelRef.current);
    }

    // Fallback for scroll progress bar only when CSS scroll-driven animations are unsupported
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline', 'scroll()');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId: number | null = null;
    const updateProgress = () => {
      rafId = null;
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    if (!supportsScrollTimeline && !prefersReducedMotion) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      updateProgress();
    }

    return () => {
      sectionObserver.disconnect();
      sentinelObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleChat = () => setIsChatOpen((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex flex-col min-h-screen bg-background text-textBase">
        <div
          ref={navSentinelRef}
          aria-hidden="true"
          className="absolute top-0 left-0 w-px h-12 pointer-events-none"
        />
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="scroll-progress-bar"
        />
        <Navbar
          navItems={NAV_ITEMS}
          activeSection={activeSection}
          scrolled={isNavScrolled}
        />
        <main className="flex-grow">
          <HeroSection id="home" />
          <AboutSectionVogue id="about" />
          <SkillsSection id="skills" />
          <ExperienceSection id="experience" />
          <ProjectsSection id="projects" />
          <ResearchSection id="research" />
          <ContactSection id="contact" />
        </main>
        <Footer />
        <ChatIcon onClick={toggleChat} isOpen={isChatOpen} />
        <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </MotionConfig>
  );
};

export default App;
