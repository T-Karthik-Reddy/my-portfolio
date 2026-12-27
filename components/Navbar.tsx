import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavItem } from '../types';
import { NAVBAR_LOGO_TEXT } from '../constants';
import { EASE_EDITORIAL } from '../lib/motion';

interface NavbarProps {
  navItems: NavItem[];
  activeSection: string;
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ navItems, activeSection, scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      aria-label="Primary"
      className="fixed top-0 left-0 w-full z-50 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 md:py-3"
    >
      {/* Separate GPU-composited backdrop layer prevents layout & blur thrashing on scroll */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-background/90 backdrop-blur-md shadow-sm border-b border-black/5 transition-opacity duration-300 ease-out pointer-events-none ${
          scrolled || mobileMenuOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="container mx-auto pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 flex justify-between items-center relative z-10">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMobileMenuOpen(false)}
          className="text-xl font-serif font-bold tracking-widest text-primary z-50 relative inline-flex items-center min-h-[44px] min-w-[44px]"
        >
          {NAVBAR_LOGO_TEXT}
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center flex-wrap gap-x-5 lg:gap-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-200 ease-out relative group py-2 inline-flex items-center ${
                    isActive
                      ? 'text-primary-dark'
                      : 'text-textBase/65 hover:text-primary'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                    />
                  ) : (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-50 transition-opacity duration-200 ease-out" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="md:hidden z-50 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md transition-colors duration-200 text-textBase"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          <div className="space-y-1.5" aria-hidden="true">
            <span
              className={`block w-6 h-0.5 bg-current transition-transform duration-300 ease-out ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-opacity duration-200 ease-out ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-transform duration-300 ease-out ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
              className="fixed inset-0 min-h-[100dvh] bg-background z-40 flex flex-col overflow-y-auto overscroll-contain pt-[max(5rem,calc(env(safe-area-inset-top)+4rem))] pb-[max(2.5rem,env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] md:hidden"
            >
              <ul className="my-auto flex flex-col items-center gap-4 sm:gap-6">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <motion.a
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: idx * 0.035,
                          duration: 0.32,
                          ease: EASE_EDITORIAL,
                        }}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`inline-flex items-center gap-2 min-h-[44px] px-4 text-2xl sm:text-3xl font-serif italic tracking-wider transition-colors duration-200 ${
                          isActive ? 'text-primary-dark' : 'text-textBase'
                        }`}
                      >
                        {isActive && (
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                        {item.label}
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
