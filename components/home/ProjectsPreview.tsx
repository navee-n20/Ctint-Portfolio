"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectFlipbook from "@/components/shared/ProjectFlipbook";

const AnimatedText = ({ textElements }: { textElements: { text: string; highlight?: boolean; br?: boolean }[] }) => {
    const nodes: React.ReactNode[] = [];
    textElements.forEach((el, index) => {
        if (el.br) {
            nodes.push(<br key={`br-${index}`} />);
        }
        if (el.text) {
            const words = el.text.split(/( )/);
            words.forEach((word, wordIndex) => {
                if (word === " ") {
                    nodes.push(<span key={`space-${index}-${wordIndex}`}> </span>);
                } else if (word !== "") {
                    nodes.push(
                        <span key={`word-${index}-${wordIndex}`} className={`inline-block whitespace-nowrap ${el.highlight ? "italic-accent" : ""}`}>
                            {word.split("").map((char, charIndex) => (
                                <motion.span
                                    key={`char-${index}-${wordIndex}-${charIndex}`}
                                    variants={{
                                        hidden: { opacity: 0, y: 15 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                    className="inline-block"
                                >
                                    {char}
                                </motion.span>
                            ))}
                        </span>
                    );
                }
            });
        }
    });

    return (
        <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={{
                visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
                hidden: {}
            }}
        >
            {nodes}
        </motion.span>
    );
};

export default function ProjectsPreview() {
    const [isFlipbookOpen, setIsFlipbookOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const openFlipbook = (index: number) => {
        setActiveIndex(index);
        setIsFlipbookOpen(true);
    };

    return (
        <section id="projects" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-2xl">
                        <SectionTag>Our Portfolio</SectionTag>
                        <SectionTitle noMotion>
                            <span className="opacity-100">Showcasing</span>
                            <AnimatedText textElements={[
                                { text: " Excellence", highlight: true },
                                { text: "", br: true },
                                { text: "Across India" }
                            ]} />
                        </SectionTitle>
                    </div>
                    <Link
                        href="/projects"
                        className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.3em] text-brand-green border-b border-brand-green/20 pb-2 hover:border-brand-ochre hover:text-brand-ochre transition-all group"
                    >
                        Explore All Projects
                        <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-6 h-auto md:h-[600px]">
                    {projects.slice(0, 4).map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.1 }}
                            transition={{ 
                                duration: 1, 
                                delay: idx * 0.1,
                                ease: [0.21, 1, 0.36, 1] 
                            }}
                            className={cn(
                                "group relative overflow-hidden bg-brand-sage cursor-pointer",
                                project.featured && "md:col-span-2 md:row-span-2"
                            )}
                            onClick={() => openFlipbook(idx)}
                        >
                            {/* Background Image or Gradient */}
                            {project.image ? (
                                <>
                                    <div 
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                        style={{ 
                                            backgroundImage: `url(${project.image})`,
                                            maskImage: 'linear-gradient(to right, transparent, black 20%)',
                                            WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%)'
                                        }}
                                    />
                                    {/* Brand Gradient Overlay for Legibility */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-green/90 via-brand-green/40 to-transparent transition-opacity group-hover:opacity-80" />
                                </>
                            ) : (
                                <>
                                    <div className={cn("absolute inset-0 transition-transform duration-700 group-hover:scale-110 shadow-inner", project.bgGradient)} />
                                    <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(circle_at_50%_50%,white,transparent_70%)] group-hover:opacity-10 transition-opacity" />
                                </>
                            )}

                            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                                {!project.image && (
                                    <div className="absolute top-8 right-8 text-4xl opacity-20 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                                        {project.icon}
                                    </div>
                                )}

                                <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/50 mb-2 block">
                                        {project.type} &bull; {project.city}
                                    </span>
                                    <h3 className={cn(
                                        "font-display font-light leading-tight mb-4",
                                        project.featured ? "text-3xl md:text-5xl" : "text-2xl"
                                    )}>
                                        {project.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-ochre">
                                        Open Portfolio <ArrowUpRight size={14} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ProjectFlipbook 
                projects={projects}
                isOpen={isFlipbookOpen}
                onClose={() => setIsFlipbookOpen(false)}
                initialIndex={activeIndex}
            />
        </section>
    );
}
