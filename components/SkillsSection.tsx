import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { ALL_SKILLS } from '../constants';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../lib/motion';

const SkillsSection: React.FC<{ id: string }> = ({ id }) => {
    const categories = {
        "Languages": ['java', 'python', 'cpp', 'c', 'rust', 'sql', 'javascript'],
        "AI/ML": ['pytorch', 'tensorflow', 'huggingface', 'langchain', 'lora', 'rag', 'faiss', 'tensorrt', 'genai'],
        "Systems & Backend": ['dist_systems', 'java_nio', 'io_uring', 'tcp', 'grpc', 'rest', 'fastapi', 'nodejs'],
        "Databases & Data": ['postgres', 'mongodb', 'chromadb', 'redis', 'leveldb', 'sql_opt'],
        "Cloud & DevOps": ['aws', 'gcp', 'docker', 'kubernetes', 'cicd'],
        "Core CS": ['dsa', 'sysdesign', 'os', 'network', 'concurrency', 'oop']
    };

    return (
        <SectionWrapper
            id={id}
            title=""
            className="bg-neutral py-16 md:py-24"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                {/* Section Title - Sticky on Desktop */}
                <div className="lg:col-span-3 lg:border-r border-primary/20 relative">
                    <div className="lg:sticky lg:top-32">
                        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-textBase mb-3 md:mb-4 leading-none">
                            The <br className="hidden lg:block" /> <span className="text-primary italic">Toolkit</span>
                        </h2>
                        <p className="text-textBase/60 text-xs sm:text-sm tracking-widest uppercase mt-2 md:mt-4">
                            Technical Proficiencies
                        </p>
                    </div>
                </div>

                {/* Content - Editorial List */}
                <div className="lg:col-span-9 space-y-10 md:space-y-16">
                    {Object.entries(categories).map(([category, skillIds], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_ONCE}
                            transition={{
                                delay: index * 0.06,
                                duration: 0.5,
                                ease: EASE_EDITORIAL,
                            }}
                        >
                            <h3 className="text-xl sm:text-2xl font-serif text-textBase mb-5 md:mb-8 border-b border-primary/20 pb-3 md:pb-4 inline-block pr-6 sm:pr-12">
                                {category}
                            </h3>

                            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-2.5 sm:gap-y-4">
                                {skillIds.map((skillId) => {
                                    const skill = ALL_SKILLS.find((s) => s.id === skillId);
                                    if (!skill) return null;

                                    return (
                                        <div
                                            key={skillId}
                                            className="group min-w-0 flex items-center gap-3 py-2.5 px-3 rounded-sm border border-transparent hover:border-primary/30 hover:bg-white/80 hover:shadow-md transition-[background-color,border-color,box-shadow] duration-200 ease-out"
                                        >
                                            <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-125 transition-[transform,background-color] duration-200 ease-out" />
                                            <span className="min-w-0 text-textBase/90 group-hover:text-primary-dark font-medium text-sm tracking-wide transition-colors duration-200 ease-out">
                                                {skill.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default SkillsSection;
