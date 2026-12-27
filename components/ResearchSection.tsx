import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { RESEARCH_DATA } from '../constants';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../lib/motion';

const ResearchSection: React.FC<{ id: string }> = ({ id }) => {
  return (
    <SectionWrapper id={id} title="" className="bg-background py-16 md:py-24 lg:py-28">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase block mb-3 md:mb-4">
            Publications &amp; Preprints
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-textBase">
            Research
          </h2>
        </div>

        <div className="space-y-6 sm:space-y-8 md:space-y-10">
          {RESEARCH_DATA.map((paper, index) => (
            <motion.article
              key={paper.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                delay: index * 0.08,
                duration: 0.55,
                ease: EASE_EDITORIAL,
              }}
              className="bg-neutral border border-primary/20 p-5 sm:p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl hover:border-primary/45 transition-[border-color,box-shadow] duration-300 ease-out group"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-5">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-primary-dark bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-sm">
                    {paper.status}
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-textBase/65">
                    {paper.venue}
                  </span>
                </div>
                <span className="font-serif italic text-base sm:text-lg text-textBase/65">
                  {paper.date}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-textBase leading-snug mb-2.5 sm:mb-3 group-hover:text-primary-dark transition-colors duration-200 ease-out">
                {paper.title}
              </h3>

              <p className="text-sm text-textBase/65 italic mb-5 sm:mb-6 tracking-wide">
                {paper.authors}
              </p>

              <p className="text-sm sm:text-base text-textBase/80 font-light leading-relaxed border-l-2 border-primary/40 pl-3.5 sm:pl-4 mb-5 sm:mb-6">
                {paper.abstract}
              </p>

              <div className="bg-white/80 p-4 sm:p-5 rounded-sm border border-black/5 mb-5 sm:mb-6">
                <div className="text-primary-dark mb-2.5 sm:mb-3 text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 shrink-0 bg-primary rounded-full" />
                  Key Findings
                </div>
                <ul className="space-y-2">
                  {paper.keyFindings.map((finding, i) => (
                    <li
                      key={i}
                      className="flex items-start text-sm font-light text-textBase/90"
                    >
                      <span className="text-primary font-bold mr-2.5 sm:mr-3 leading-5 shrink-0" aria-hidden="true">•</span>
                      <span className="min-w-0">{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-black/5 pt-4 sm:pt-5">
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] uppercase tracking-widest font-medium text-primary-dark bg-primary/5 border border-primary/20 px-2.5 py-1 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {paper.url ? (
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link self-start sm:self-auto shrink-0 inline-flex items-center min-h-[44px] gap-2 text-xs uppercase tracking-[0.2em] font-medium text-textBase border-b border-primary/30 py-2 hover:text-primary-dark hover:border-primary transition-[color,border-color] duration-200 ease-out"
                  >
                    <span>{paper.linkLabel || 'Read Paper'}</span>
                    <span className="text-xs transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : (
                  paper.availabilityNote && (
                    <span className="text-xs font-mono text-textBase/60 tracking-wide">
                      {paper.availabilityNote}
                    </span>
                  )
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ResearchSection;
