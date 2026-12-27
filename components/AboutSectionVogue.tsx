import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { ABOUT_ME_DESCRIPTION, YOUR_RESUME_PATH } from '../constants';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../lib/motion';

const AboutSectionVogue: React.FC<{ id: string }> = ({ id }) => {
    return (
        <SectionWrapper id={id} title="" className="bg-background py-16 md:py-24 overflow-x-clip">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                {/* Left: Image Composition */}
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                    className="relative"
                >
                    <div className="relative z-10 aspect-[3/4] max-w-md w-[calc(100%-0.75rem)] sm:w-full mx-auto">
                        <div className="absolute inset-0 border border-primary/20 translate-x-2.5 translate-y-2.5 sm:translate-x-4 sm:translate-y-4 z-0 pointer-events-none" />
                        <picture>
                            <source type="image/webp" srcSet="vogue.webp" />
                            <img
                                src="vogue.png"
                                alt="About Me"
                                width={1038}
                                height={1515}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-[center_20%] shadow-xl relative z-10"
                            />
                        </picture>

                        {/* Decorative Quote */}
                        <div className="absolute -bottom-10 -right-10 bg-white p-6 shadow-lg max-w-xs z-20 border border-black/5 hidden md:block">
                            <p className="font-serif italic text-xl text-primary-dark">
                                "Code is the new <br /> <span className="text-textBase">Haute Couture.</span>"
                            </p>
                        </div>
                    </div>

                    {/* Compact Quote on Mobile */}
                    <div className="mt-8 bg-white px-5 py-4 shadow-sm border border-black/5 max-w-xs mx-auto text-center md:hidden">
                        <p className="font-serif italic text-lg text-primary-dark">
                            "Code is the new <span className="text-textBase">Haute Couture.</span>"
                        </p>
                    </div>
                </motion.div>

                {/* Right: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
                    className="space-y-6 md:space-y-8"
                >
                    <div>
                        <p className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4">The Editor's Note</p>
                        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-textBase leading-tight">
                            Crafting <br /> <span className="italic text-primary">Digital</span> Stories
                        </h2>
                    </div>

                    <div className="space-y-5 md:space-y-6 text-textBase/80 font-light leading-relaxed text-base sm:text-lg">
                        <p className="whitespace-pre-line">
                            {ABOUT_ME_DESCRIPTION.trim()}
                        </p>
                        <p>
                            I believe that great software is akin to high fashion: it requires structure, creativity, and an obsessive attention to detail. My work is a blend of technical precision and artistic expression.
                        </p>
                    </div>

                    <div className="pt-2 md:pt-4">
                        <a
                            href={YOUR_RESUME_PATH}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-[44px] border-b border-primary text-primary hover:text-primary-dark transition-colors duration-200 py-2 tracking-widest uppercase text-sm"
                        >
                            Read Full Bio
                        </a>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default AboutSectionVogue;
