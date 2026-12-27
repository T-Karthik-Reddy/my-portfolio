import React, { useState, useEffect } from 'react';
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

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-3">
      {/* Separate GPU-composited backdrop layer prevents layout & blur thrashing on scroll */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-background/90 backdrop-blur-md shadow-sm border-b border-black/5 transition-opacity duration-300 ease-out pointer-events-none ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="container mx-auto px-6 flex justify-between items-center relative z-10">
        {/* Logo */}
        <a
          href="#home"
          className={`text-xl font-serif font-bold tracking-widest text-primary z-50 relative transition-opacity duration-300 ease-out ${
            !scrolled ? 'opacity-0 md:opacity-100' : 'opacity-100'
          }`}
        >
          {NAVBAR_LOGO_TEXT}
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-5 lg:space-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-200 ease-out relative group py-1 ${
                  isActive
                    ? 'text-primary-dark'
                    : 'text-textBase/60 hover:text-primary'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                  />
                ) : (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-50 transition-opacity duration-200 ease-out" />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-textBase z-50 focus:outline-none p-1"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          <div className="space-y-1.5">
            <span
              className={`block w-6 h-0.5 bg-textBase transition-transform duration-300 ease-out ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-textBase transition-opacity duration-200 ease-out ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-textBase transition-transform duration-300 ease-out ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
            >
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.04,
                    duration: 0.35,
                    ease: EASE_EDITORIAL,
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-3xl font-serif italic tracking-wider transition-colors duration-200 ${
                    activeSection === item.id ? 'text-primary' : 'text-textBase'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
