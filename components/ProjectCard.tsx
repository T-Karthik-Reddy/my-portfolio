import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-white border border-primary/20 p-5 sm:p-7 md:p-8 shadow-sm hover:shadow-2xl hover:border-primary/50 hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col h-full rounded-sm group min-w-0">
      <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-start gap-2.5 sm:gap-4 mb-5 sm:mb-6">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-textBase leading-tight tracking-wide group-hover:text-primary-dark transition-colors duration-200 ease-out">{project.title}</h3>
        {project.date && <span className="self-start shrink-0 text-primary-dark font-mono text-[11px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase whitespace-nowrap sm:mt-1.5 px-2.5 py-1 bg-primary/10 rounded-sm border border-primary/20">{project.date}</span>}
      </div>

      <div className="flex flex-wrap gap-2 mb-5 sm:mb-6">
        {project.tags.map((tag, i) => (
          <span key={i} className="text-[11px] uppercase tracking-widest font-medium text-primary-dark bg-primary/5 border border-primary/20 px-2.5 py-1 rounded-sm hover:bg-primary hover:text-white transition-colors duration-200 ease-out">
            {tag}
          </span>
        ))}
      </div>

      <p className="mb-6 sm:mb-8 flex-grow text-sm sm:text-base text-textBase/80 font-light leading-relaxed border-l-2 border-primary/40 pl-3.5 sm:pl-4">{project.description}</p>

      {project.performanceMetrics && project.performanceMetrics.length > 0 && (
        <div className="mb-6 sm:mb-8 bg-neutral/60 p-3.5 sm:p-4 rounded-sm border border-black/5">
          <div className="text-primary-dark mb-2.5 sm:mb-3 text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2">
            <span className="w-1.5 h-1.5 shrink-0 bg-primary rounded-full" />
            Performance Metrics
          </div>
          <ul className="space-y-2">
            {project.performanceMetrics.map((metric, i) => (
              <li key={i} className="flex items-start text-sm font-light text-textBase/90">
                <span className="text-primary font-bold mr-2.5 sm:mr-3 text-sm leading-5 shrink-0" aria-hidden="true">✓</span>
                <span className="min-w-0">{metric}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.architecture && project.architecture.length > 0 && (
        <div className="mb-7 sm:mb-10">
          <div className="text-textBase/55 mb-3 sm:mb-4 text-xs tracking-[0.2em] uppercase font-semibold">Architecture Flow</div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {project.architecture.map((node, i) => (
              <React.Fragment key={i}>
                <span className="border border-primary/20 bg-neutral py-1 px-2.5 sm:py-1.5 sm:px-3.5 text-[11px] sm:text-xs font-mono text-textBase/90 rounded-sm hover:border-primary transition-colors duration-200 ease-out">
                  {node}
                </span>
                {i < project.architecture.length - 1 && (
                  <span className="text-primary text-xs sm:text-sm font-bold leading-none px-0.5 sm:px-1" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-5 sm:gap-6 border-t border-black/5 pt-4 sm:pt-6">
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center min-h-[44px] gap-2 text-xs uppercase tracking-[0.2em] font-medium text-textBase border-b border-primary/30 py-2 hover:text-primary-dark hover:border-primary transition-[color,border-color] duration-200 ease-out">
            <span>View Repository</span>
            <span className="text-xs transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true">↗</span>
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center min-h-[44px] gap-2 text-xs uppercase tracking-[0.2em] font-medium text-textBase border-b border-primary/30 py-2 hover:text-primary-dark hover:border-primary transition-[color,border-color] duration-200 ease-out">
            <span>Live Demo</span>
            <span className="text-xs transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
