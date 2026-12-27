import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { EXPERIENCE_DATA } from '../constants';
import { ExperienceImage } from '../types';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../lib/motion';

const ExperienceSection: React.FC<{ id: string }> = ({ id }) => {
    const [selectedImage, setSelectedImage] = useState<ExperienceImage | null>(null);
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const pressedOutsideRef = useRef(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (selectedImage) {
            if (!dialog.open) {
                dialog.showModal();
            }
        } else if (dialog.open) {
            dialog.close();
        }
    }, [selectedImage]);

    const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    return (
        <SectionWrapper
            id={id}
            title=""
            className="bg-background py-16 md:py-24"
        >
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 md:mb-20">
                    <p className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4">Career History</p>
                    <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-textBase">The Journey</h2>
                </div>

                <div className="relative border-l md:border-l-0 border-primary/20 ml-2 sm:ml-4 md:ml-0 space-y-10 md:space-y-16">
                    {/* Central Line for Desktop */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 -translate-x-1/2 hidden md:block" />
                    {EXPERIENCE_DATA.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_ONCE}
                            transition={{
                                delay: index * 0.08,
                                duration: 0.55,
                                ease: EASE_EDITORIAL,
                            }}
                            className="relative pl-6 sm:pl-10 md:pl-0"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-2 w-2.5 h-2.5 bg-primary rounded-full ring-4 ring-background z-10" />

                            <div className={`md:flex items-start justify-between gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                {/* Date - Opposite Side */}
                                <div className={`hidden md:block w-1/2 pt-1 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                    <span className="font-serif italic text-2xl text-textBase/60">{exp.duration}</span>
                                </div>

                                {/* Content Card */}
                                <div className="md:w-1/2 min-w-0">
                                    <div className="bg-neutral p-5 sm:p-7 md:p-8 border border-black/5 hover:border-primary/30 shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-300 ease-out group">
                                        <span className="md:hidden block text-xs sm:text-sm text-primary-dark mb-2 font-mono">{exp.duration}</span>
                                        <h3 className="text-xl sm:text-2xl font-serif text-textBase mb-1 group-hover:text-primary transition-colors duration-200 ease-out">
                                            {exp.role}
                                        </h3>
                                        <h4 className="text-base sm:text-lg text-textBase/60 mb-4 md:mb-6 font-light tracking-wide">
                                            {exp.company}
                                        </h4>
                                        <p className="text-sm sm:text-base text-textBase/80 leading-relaxed font-light border-l-2 border-primary/20 pl-3.5 sm:pl-4">
                                            {exp.description}
                                        </p>

                                        {exp.images && (
                                            <div className="mt-5 sm:mt-6 flex gap-3 sm:gap-4 overflow-x-auto pb-2" tabIndex={0} role="region" aria-label={`${exp.company} photos`}>
                                                {exp.images.map((img, i) => (
                                                    <button
                                                        key={img.full}
                                                        type="button"
                                                        className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-neutral-light overflow-hidden cursor-pointer rounded-sm group/thumb"
                                                        aria-label={`View larger photo: ${img.alt || `${exp.company} work ${i + 1}`}`}
                                                        onClick={() => setSelectedImage(img)}
                                                    >
                                                        <img
                                                            src={img.thumb}
                                                            alt={img.alt || `${exp.company} work ${i + 1}`}
                                                            width={96}
                                                            height={96}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover/thumb:scale-105"
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Native Lightbox Modal Dialog (provides inert backdrop, Esc, back gesture & focus return) */}
            <dialog
                ref={dialogRef}
                aria-label={selectedImage?.alt || 'Image preview'}
                {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
                onClose={closeModal}
                onPointerDown={(e) => {
                    if (dialogRef.current && isOutsideDialog(e, dialogRef.current)) {
                        pressedOutsideRef.current = true;
                    } else {
                        pressedOutsideRef.current = false;
                    }
                }}
                onPointerUp={(e) => {
                    if (pressedOutsideRef.current && dialogRef.current && isOutsideDialog(e, dialogRef.current)) {
                        closeModal();
                    }
                    pressedOutsideRef.current = false;
                }}
                className="bg-transparent p-0 max-w-[min(94vw,64rem)] max-h-[90dvh] m-auto overflow-visible rounded-sm"
            >
                {selectedImage && (
                    <div className="relative flex flex-col items-center">
                        <button
                            type="button"
                            autoFocus
                            aria-label="Close image preview"
                            className="self-end mb-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-black/70 text-white hover:text-primary-light hover:bg-black/90 transition-colors duration-200"
                            onClick={closeModal}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <img
                            src={selectedImage.full}
                            alt={selectedImage.alt || 'Full view'}
                            decoding="async"
                            className="max-w-full max-h-[80dvh] w-auto h-auto object-contain shadow-2xl rounded-sm"
                        />
                    </div>
                )}
            </dialog>
        </SectionWrapper>
    );
};

export default ExperienceSection;
