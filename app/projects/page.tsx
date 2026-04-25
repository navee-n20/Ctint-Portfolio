"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageWrapper from "@/components/layout/PageWrapper";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { LetterAnimation } from "@/components/shared/LetterAnimation";
import { projects } from "@/data/projects";
import { ArrowUpRight, MapPin } from "lucide-react";
import ContactCTA from "@/components/home/ContactCTA";

export default function ProjectsPage() {
    return (
        <PageWrapper>
            <section className="py-24 bg-brand-linen relative overflow-hidden text-brand-green">
                {/* Grid Background Pattern */}
                <div
                    className="absolute inset-0 z-0 opacity-70"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, rgba(28,45,39,0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(28,45,39,0.05) 1px, transparent 1px)
                        `,
                        backgroundSize: '120px 120px'
                    }}
                />

                <div className="container mx-auto px-6 text-center relative z-10">
                    <SectionTag centered>Our Legacy</SectionTag>
                    <SectionTitle centered noMotion>
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <span>A <LetterAnimation text="Portfolio of Impactful" className="italic-accent text-brand-ochre ml-1" /></span> <br />
                            <span><LetterAnimation text="Environments" /></span>
                        </motion.div>
                    </SectionTitle>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                        {projects.map((project, idx) => (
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
                                className="group cursor-pointer"
                            >
                                <Link href={`/projects/${project.slug}`}>
                                    <div className="aspect-video relative overflow-hidden bg-brand-sage mb-8">
                                        {project.image ? (
                                            <>
                                                <div 
                                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                                    style={{ 
                                                        backgroundImage: `url(${project.image})`,
                                                        maskImage: 'linear-gradient(to right, transparent, black 15%)',
                                                        WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%)'
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                                            </>
                                        ) : (
                                            <>
                                                <div className={`absolute inset-0 ${project.bgGradient} opacity-90 transition-transform duration-700 group-hover:scale-105`} />
                                                <div className="absolute inset-x-0 bottom-0 top-1/2 bg-linear-to-t from-black/50 to-transparent" />
                                            </>
                                        )}

                                        {!project.image && (
                                            <div className="absolute top-8 right-8 text-6xl opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                                                {project.icon}
                                            </div>
                                        )}

                                        <div className="absolute bottom-8 left-8 text-white">
                                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">
                                                <MapPin size={12} className="text-brand-ochre" /> {project.city}
                                            </div>
                                            <h3 className="font-display text-3xl font-light">{project.name}</h3>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-start gap-8">
                                        <div className="space-y-2 max-w-md">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-ochre">{project.type}</span>
                                            <p className="text-brand-green/60 text-sm leading-relaxed">
                                                {project.shortDescription}
                                            </p>
                                        </div>
                                        <div className="w-12 h-12 flex items-center justify-center border border-brand-sage group-hover:border-brand-ochre transition-all">
                                            <ArrowUpRight size={20} className="text-brand-green group-hover:text-brand-ochre group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <ContactCTA />
        </PageWrapper>
    );
}
