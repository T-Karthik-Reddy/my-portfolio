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
            className="bg-neutral py-24"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Section Title - Sticky on Desktop */}
                <div className="lg:col-span-3 lg:border-r border-primary/20 relative">
                    <div className="sticky top-32">
                        <h2 className="font-serif text-5xl md:text-6xl text-textBase mb-4 leading-none">
                            The <br /> <span className="text-primary italic">Toolkit</span>
                        </h2>
                        <p className="text-textBase/60 text-sm tracking-widest uppercase mt-4">
                            Technical Proficiencies
                        </p>
                    </div>
                </div>

                {/* Content - Editorial List */}
                <div className="lg:col-span-9 space-y-16">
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
                            <h3 className="text-2xl font-serif text-textBase mb-8 border-b border-primary/20 pb-4 inline-block pr-12">
                                {category}
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-4">
                                {skillIds.map((skillId) => {
                                    const skill = ALL_SKILLS.find((s) => s.id === skillId);
                                    if (!skill) return null;

                                    return (
                                        <div
                                            key={skillId}
                                            className="group flex items-center gap-3 py-2.5 px-3 rounded-sm border border-transparent hover:border-primary/30 hover:bg-white/80 hover:shadow-md transition-[background-color,border-color,box-shadow] duration-200 ease-out"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-125 transition-[transform,background-color] duration-200 ease-out" />
                                            <span className="text-textBase/90 group-hover:text-primary-dark font-medium text-sm tracking-wide transition-colors duration-200 ease-out">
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
