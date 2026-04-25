"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import PageWrapper from "@/components/layout/PageWrapper";
import SectionTag from "@/components/shared/SectionTag";
import { projects } from "@/data/projects";
import { ArrowLeft, MapPin, Calendar, Maximize, Clock, Check } from "lucide-react";
import Link from "next/link";
import { LetterAnimation } from "@/components/shared/LetterAnimation";
import ContactCTA from "@/components/home/ContactCTA";

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = use(params);
    const project = projects.find((p) => p.slug === resolvedParams.slug);

    if (!project) {
        notFound();
    }

    return (
        <PageWrapper>
            {/* Hero Section */}
            <section className={`py-32 ${project.bgGradient} text-white relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

                <div className="container mx-auto px-6 relative z-10">
                    <Link href="/projects" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/50 hover:text-brand-ochre transition-colors mb-12 group">
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Portfolio
                    </Link>

                    <div className="max-w-4xl space-y-6">
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-ochre">Case Study: {project.type}</span>
                        <h1 className="font-display text-5xl md:text-8xl font-light leading-[0.9]">
                            {project.name.split(" ")[0]} <LetterAnimation text={project.name.split(" ").slice(1).join(" ")} className="ml-2" />
                        </h1>
                        <div className="flex flex-wrap gap-8 pt-8">
                            <div className="flex items-center gap-3">
                                <MapPin size={18} className="text-brand-ochre" />
                                <span className="text-xs font-bold uppercase tracking-widest text-white/80">{project.city}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Maximize size={18} className="text-brand-ochre" />
                                <span className="text-xs font-bold uppercase tracking-widest text-white/80">{project.area}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Clock size={18} className="text-brand-ochre" />
                                <span className="text-xs font-bold uppercase tracking-widest text-white/80">{project.duration}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
                        {/* Main Text */}
                        <div className="lg:col-span-2 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="space-y-4"
                            >
                                <h2 className="font-display text-4xl font-light text-brand-green">Overview</h2>
                                <div className="h-1 w-20 bg-brand-ochre" />
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                className="text-brand-green/70 text-lg leading-relaxed"
                            >
                                {project.fullDescription}
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 1.0, delay: 0.3, ease: "easeOut" }}
                                className="aspect-video relative overflow-hidden bg-brand-sage/5 border border-brand-sage"
                            >
                                {project.image ? (
                                    <img 
                                        src={project.image} 
                                        alt={project.name} 
                                        className="absolute inset-0 w-full h-full object-cover"
                                        style={{ 
                                            maskImage: 'linear-gradient(to right, transparent, black 15%)',
                                            WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%)'
                                        }}
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-30 select-none">
                                        {project.icon}
                                    </div>
                                )}
                            </motion.div>
                        </div>

                        {/* Sidebar / Services */}
                        <div className="space-y-12">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                                className="p-8 bg-brand-sage/20 border-l-4 border-brand-ochre space-y-6"
                            >
                                <h4 className="text-xs font-bold uppercase tracking-widest text-brand-green">Services Provided</h4>
                                <div className="space-y-4">
                                    {project.services.map((service, si) => (
                                        <motion.div
                                            key={service}
                                            initial={{ opacity: 0, x: -15 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: false }}
                                            transition={{ delay: 0.5 + (si * 0.1) }}
                                            className="flex items-center gap-4 text-brand-green/80"
                                        >
                                            <Check size={14} className="text-brand-ochre shrink-0" />
                                            <span className="text-sm font-medium">{service}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                                className="p-8 border border-brand-sage space-y-6"
                            >
                                <h4 className="text-xs font-bold uppercase tracking-widest text-brand-green">Client Impact</h4>
                                <p className="text-[11px] text-brand-green/50 leading-relaxed italic">
                                    "CTI's ability to handle both civil and interior aspects allowed us to focus on our business expansion while they delivered a turnkey workspace that far exceeded our expectations."
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </PageWrapper >
    );
}
