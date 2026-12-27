import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { PROJECTS_DATA } from '../constants';
import ProjectCard from './ProjectCard';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../lib/motion';

const ProjectsSection: React.FC<{ id: string }> = ({ id }) => {
  return (
    <SectionWrapper
      id={id}
      title=""
      className="bg-neutral py-16 md:py-28 lg:py-32"
    >
      <div className="text-center mb-10 md:mb-16">
        <span className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase block mb-3 md:mb-4">Systems &amp; AI</span>
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-textBase">Selected Works</h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
        {PROJECTS_DATA.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              delay: index * 0.06,
              duration: 0.55,
              ease: EASE_EDITORIAL,
            }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ProjectsSection;
