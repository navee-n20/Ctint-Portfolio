"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import PageWrapper from "@/components/layout/PageWrapper";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { LetterAnimation } from "@/components/shared/LetterAnimation";
import { services } from "@/data/services";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ContactCTA from "@/components/home/ContactCTA";

export default function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = use(params);
    const service = services.find((s) => s.slug === resolvedParams.slug);

    if (!service) {
        notFound();
    }

    return (
        <PageWrapper>
            <section className="py-24 bg-brand-sage/10">
                <div className="container mx-auto px-6">
                    <Link href="/services" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-green/40 hover:text-brand-ochre transition-colors mb-12 group">
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Services
                    </Link>

                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.1 }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                            className="lg:w-2/3 space-y-8"
                        >
                            <SectionTag>{service.name}</SectionTag>
                            <SectionTitle noMotion>
                                Mastering <LetterAnimation text="the Art of" className="ml-1" /> <br />
                                <LetterAnimation text={service.name} className="italic-accent text-brand-ochre" />
                            </SectionTitle>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                className="text-brand-green/70 text-lg leading-relaxed max-w-2xl"
                            >
                                {service.fullDescription}
                            </motion.p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
                                <div className="space-y-6">
                                    <motion.h3
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false }}
                                        transition={{ duration: 0.6, delay: 0.3 }}
                                        className="font-display text-2xl font-light text-brand-green"
                                    >
                                        Core Features
                                    </motion.h3>
                                    <div className="space-y-4">
                                        {service.features.map((feature, fi) => (
                                            <motion.div
                                                key={feature}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: false, amount: 0.5 }}
                                                transition={{ duration: 0.6, delay: 0.4 + (fi * 0.1), ease: "easeOut" }}
                                                className="flex items-center gap-4 text-brand-green/70"
                                            >
                                                <div className="w-6 h-6 rounded-full bg-brand-ochre/10 flex items-center justify-center shrink-0">
                                                    <Check size={14} className="text-brand-ochre" />
                                                </div>
                                                <span className="text-sm">{feature}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                                    className="space-y-6"
                                >
                                    <h3 className="font-display text-2xl font-light text-brand-green">Key Tags</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {service.tags.map((tag) => (
                                            <span key={tag} className="px-4 py-2 border border-brand-sage text-[10px] font-bold uppercase tracking-widest text-brand-green/40">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.1 }}
                            transition={{ duration: 1.0, delay: 0.2, ease: "easeOut" }}
                            className="lg:w-1/3 w-full space-y-8"
                        >
                            <div className="aspect-[3/4] relative bg-brand-sage group overflow-hidden rounded-2xl shadow-lg border border-brand-green/5">
                                <Image
                                    src={service.servicePageImage}
                                    alt={service.name}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                                className="p-8 bg-brand-green text-white space-y-6"
                            >
                                <h4 className="font-display text-2xl font-light">Need this service?</h4>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    Our experts are ready to audit your requirements and provide a detailed turnkey proposal including timelines and costs.
                                </p>
                                <Link href="/contact" className="flex items-center justify-between w-full p-4 border border-white/20 text-[10px] font-bold uppercase tracking-widest hover:border-brand-ochre hover:text-brand-ochre transition-all group">
                                    Start Consultation <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </PageWrapper>
    );
}
