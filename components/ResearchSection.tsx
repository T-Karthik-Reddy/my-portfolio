import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { RESEARCH_DATA } from '../constants';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../lib/motion';

const ResearchSection: React.FC<{ id: string }> = ({ id }) => {
  return (
    <SectionWrapper id={id} title="" className="bg-background py-28">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-[0.3em] uppercase block mb-4">
            Publications &amp; Preprints
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-textBase">
            Research
          </h2>
        </div>

        <div className="space-y-10">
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
              className="bg-neutral border border-primary/20 p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl hover:border-primary/45 transition-[border-color,box-shadow] duration-300 ease-out group"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary-dark bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-sm">
                    {paper.status}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-textBase/60">
                    {paper.venue}
                  </span>
                </div>
                <span className="font-serif italic text-lg text-textBase/60">
                  {paper.date}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif text-textBase leading-snug mb-3 group-hover:text-primary-dark transition-colors duration-200 ease-out">
                {paper.title}
              </h3>

              <p className="text-sm text-textBase/65 italic mb-6 tracking-wide">
                {paper.authors}
              </p>

              <p className="text-textBase/80 font-light leading-relaxed border-l-2 border-primary/40 pl-4 mb-6">
                {paper.abstract}
              </p>

              <div className="bg-white/80 p-5 rounded-sm border border-black/5 mb-6">
                <div className="text-primary-dark mb-3 text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Key Findings
                </div>
                <ul className="space-y-2">
                  {paper.keyFindings.map((finding, i) => (
                    <li
                      key={i}
                      className="flex items-start text-sm font-light text-textBase/90"
                    >
                      <span className="text-primary font-bold mr-3 leading-5">•</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-5">
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] uppercase tracking-widest font-medium text-primary bg-primary/5 border border-primary/20 px-2.5 py-1 rounded-sm"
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
                    className="group/link inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-textBase border-b border-primary/30 pb-1 hover:text-primary hover:border-primary transition-[color,border-color] duration-200 ease-out"
                  >
                    <span>{paper.linkLabel || 'Read Paper'}</span>
                    <span className="text-xs transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                ) : (
                  paper.availabilityNote && (
                    <span className="text-xs font-mono text-textBase/50 tracking-wide">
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
