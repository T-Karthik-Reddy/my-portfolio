import React from 'react';
import { motion } from 'framer-motion';
import { YOUR_RESUME_PATH } from '../constants';
import { EASE_EDITORIAL } from '../lib/motion';

const HeroSection: React.FC<{ id: string }> = ({ id }) => {
    return (
        <section
            id={id}
            className="hero-parallax-scope relative h-screen w-full flex flex-col items-center justify-start overflow-hidden bg-background"
        >
            {/* Full Screen Background Image */}
            <div className="hero-parallax-bg absolute inset-0 z-0">
                <picture>
                    <source type="image/webp" srcSet="vogue.webp" />
                    <img
                        src="vogue.png"
                        alt="Karthik Vogue Cover"
                        width={1038}
                        height={1515}
                        decoding="sync"
                        {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                        className="w-full h-full object-cover grayscale contrast-125"
                    />
                </picture>
                {/* Overlay Gradient for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
            </div>

            {/* MASTHEAD - The User's Name as the Vogue Logo */}
            <motion.div
                initial={{ y: -24, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                className="hero-parallax-fg relative z-20 text-center w-full pt-24"
            >
                <h1 className="font-serif font-bold text-[15vw] md:text-[18vw] leading-[0.8] text-primary tracking-tighter mix-blend-difference opacity-90">
                    KARTHIK
                </h1>
            </motion.div>

            {/* Floating Headlines (Cover Lines) */}
            <div className="hero-parallax-fg absolute inset-0 z-20 pointer-events-none">
                <div className="container mx-auto h-full relative">
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.18, duration: 0.6, ease: EASE_EDITORIAL }}
                        className="absolute top-1/3 left-6 md:left-0 text-left pointer-events-auto mt-12"
                    >
                        <h2 className="font-serif text-4xl md:text-6xl text-primary italic leading-tight drop-shadow-lg">
                            The <br /> <span className="text-white not-italic font-bold">Future</span> <br /> of AI
                        </h2>
                        <p className="mt-4 text-sm font-sans text-white/90 max-w-[200px] font-medium drop-shadow-md">
                            How one developer is bridging the gap between code and creativity.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.28, duration: 0.6, ease: EASE_EDITORIAL }}
                        className="absolute bottom-32 right-6 md:right-0 text-right pointer-events-auto"
                    >
                        <h3 className="font-serif text-3xl md:text-5xl text-white font-bold drop-shadow-lg">
                            Web <br /> <span className="text-primary italic">Revolution</span>
                        </h3>
                        <p className="mt-4 text-sm font-sans text-white/90 ml-auto max-w-[200px] font-medium drop-shadow-md">
                            Mastering the art of digital experiences.
                        </p>
                    </motion.div>

                    {/* Editorial Cover-Style Action Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.36, duration: 0.6, ease: EASE_EDITORIAL }}
                        className="absolute bottom-12 left-6 md:left-0 text-left pointer-events-auto flex flex-col sm:flex-row gap-8 sm:gap-12 items-start sm:items-end"
                    >
                        <a
                            href={YOUR_RESUME_PATH}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block text-left"
                        >
                            <h4 className="font-serif text-2xl md:text-4xl text-white font-bold drop-shadow-lg group-hover:text-primary transition-colors duration-200 ease-out">
                                Read The <br />
                                <span className="text-primary italic font-normal border-b border-primary/60 group-hover:border-primary transition-colors duration-200 pb-0.5">Resume ↗</span>
                            </h4>
                            <p className="mt-2 text-xs font-sans text-white/90 uppercase tracking-[0.2em] font-medium drop-shadow-md">
                                Download CV & Credentials
                            </p>
                        </a>

                        <a
                            href="#projects"
                            className="group block text-left"
                        >
                            <h4 className="font-serif text-2xl md:text-4xl text-white font-bold drop-shadow-lg group-hover:text-primary transition-colors duration-200 ease-out">
                                Selected <br />
                                <span className="text-primary italic font-normal border-b border-primary/60 group-hover:border-primary transition-colors duration-200 pb-0.5">Works ↓</span>
                            </h4>
                            <p className="mt-2 text-xs font-sans text-white/90 uppercase tracking-[0.2em] font-medium drop-shadow-md">
                                Systems & AI Systems
                            </p>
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
