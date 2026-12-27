import React from 'react';
import { motion } from 'framer-motion';
import { YOUR_RESUME_PATH } from '../constants';
import { EASE_EDITORIAL } from '../lib/motion';

const HeroSection: React.FC<{ id: string }> = ({ id }) => {
    return (
        <section
            id={id}
            className="hero-parallax-scope hero-viewport relative w-full flex flex-col justify-between overflow-x-clip bg-background"
        >
            {/* Full Screen Background Image: full shoulders + seamless fade to pearl on mobile, classic full-bleed on md+ */}
            <div className="hero-parallax-bg absolute inset-x-0 top-0 h-[50svh] sm:h-[54svh] md:inset-0 md:h-full z-0 overflow-hidden">
                <picture>
                    <source type="image/webp" srcSet="vogue-hero.webp" />
                    <img
                        src="vogue-hero.png"
                        alt="Karthik Vogue Cover"
                        width={1038}
                        height={1047}
                        decoding="sync"
                        {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                        className="w-full h-full object-cover object-top grayscale contrast-125"
                    />
                </picture>
                {/* Mobile: fade bottom smoothly into page pearl background for crisp print-editorial contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent from-55% via-background/60 via-80% to-background md:hidden" />
                {/* Desktop: preserve original editorial bottom scrim */}
                <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />
            </div>

            {/* Foreground Container: print-editorial mobile cover, classic floating Vogue cover on md+ */}
            <div className="hero-parallax-fg relative z-20 flex flex-1 flex-col justify-between w-full container mx-auto pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 pt-[max(4.5rem,calc(env(safe-area-inset-top)+3.5rem))] md:pt-24 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] md:pb-12">
                {/* MASTHEAD - The User's Name as the Vogue Logo */}
                <motion.div
                    initial={{ y: -24, opacity: 1 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                    className="relative z-20 text-center w-full"
                >
                    <h1 className="font-serif font-bold text-[clamp(3.15rem,16vw,6.25rem)] md:text-[clamp(5.5rem,15.5vw,13.75rem)] leading-[0.82] text-primary tracking-tighter md:mix-blend-difference opacity-100 md:opacity-90 drop-shadow-[0_1px_6px_rgba(255,255,255,0.45)] md:drop-shadow-none">
                        KARTHIK
                    </h1>
                </motion.div>

                {/* Cover Lines + Action Links */}
                <div className="flex flex-1 flex-col justify-end gap-6 sm:gap-8 pt-[24svh] md:pt-0 mt-6 md:mt-0 md:block md:absolute md:inset-0 md:pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.18, duration: 0.6, ease: EASE_EDITORIAL }}
                        className="text-left pointer-events-auto md:absolute md:top-[37%] md:left-6 lg:left-8 md:mt-4"
                    >
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary-dark md:text-primary italic leading-tight md:drop-shadow-lg">
                            The <br className="hidden md:block" /> <span className="text-textBase md:text-white not-italic font-bold">Future</span> <br /> of AI
                        </h2>
                        <p className="mt-2 md:mt-4 text-xs sm:text-sm font-sans text-textBase/75 md:text-white/95 max-w-[230px] md:max-w-[200px] font-medium md:drop-shadow-md">
                            How one developer is bridging the gap between code and creativity.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.28, duration: 0.6, ease: EASE_EDITORIAL }}
                        className="text-right self-end md:self-auto pointer-events-auto md:absolute md:bottom-28 lg:bottom-32 md:right-6 lg:right-8"
                    >
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-textBase md:text-white font-bold md:drop-shadow-lg">
                            Web <br className="hidden md:block" /> <span className="text-primary-dark md:text-primary italic">Revolution</span>
                        </h3>
                        <p className="mt-1.5 md:mt-4 text-xs sm:text-sm font-sans text-textBase/75 md:text-white/95 ml-auto max-w-[220px] md:max-w-[200px] font-medium md:drop-shadow-md">
                            Mastering the art of digital experiences.
                        </p>
                    </motion.div>

                    {/* Editorial Cover-Style Action Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.36, duration: 0.6, ease: EASE_EDITORIAL }}
                        className="grid grid-cols-2 gap-4 sm:gap-8 md:flex md:flex-row md:gap-12 items-end pointer-events-auto pt-4 border-t border-primary/25 md:border-t-0 md:pt-0 md:absolute md:bottom-10 md:left-6 lg:left-8"
                    >
                        <a
                            href={YOUR_RESUME_PATH}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block text-left min-h-[44px]"
                        >
                            <span className="block font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-textBase md:text-white font-bold leading-tight md:drop-shadow-lg group-hover:text-primary transition-colors duration-200 ease-out">
                                Read The <br />
                                <span className="text-primary-dark md:text-primary italic font-normal border-b border-primary/60 group-hover:border-primary transition-colors duration-200 pb-0.5">Resume ↗</span>
                            </span>
                            <span className="block mt-2 text-[10px] sm:text-xs font-sans text-textBase/65 md:text-white/90 uppercase tracking-[0.16em] sm:tracking-[0.2em] font-medium md:drop-shadow-md">
                                Download CV
                            </span>
                        </a>

                        <a
                            href="#projects"
                            className="group block text-left min-h-[44px]"
                        >
                            <span className="block font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-textBase md:text-white font-bold leading-tight md:drop-shadow-lg group-hover:text-primary transition-colors duration-200 ease-out">
                                Selected <br />
                                <span className="text-primary-dark md:text-primary italic font-normal border-b border-primary/60 group-hover:border-primary transition-colors duration-200 pb-0.5">Works ↓</span>
                            </span>
                            <span className="block mt-2 text-[10px] sm:text-xs font-sans text-textBase/65 md:text-white/90 uppercase tracking-[0.16em] sm:tracking-[0.2em] font-medium md:drop-shadow-md">
                                Systems &amp; AI
                            </span>
                        </a>
                    </motion.div>

                    {/* Scroll Down Cue */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none hidden md:flex flex-col items-center gap-2 opacity-70">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-white/80 font-mono">Scroll</span>
                        <div className="w-4 h-7 border-2 border-white/40 rounded-full flex justify-center p-1">
                            <div className="w-1 h-2 bg-primary rounded-full scroll-cue-dot" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
