"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import PageWrapper from "@/components/layout/PageWrapper";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { LetterAnimation } from "@/components/shared/LetterAnimation";
import OchreDivider from "@/components/shared/OchreDivider";
import ContactCTA from "@/components/home/ContactCTA";
import { Target, Eye } from "lucide-react";
import { useRef } from "react";



export default function AboutPage() {
    const timelineRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <PageWrapper>
            {/* Header Section */}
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
                    <SectionTag centered>Our Story</SectionTag>
                    <SectionTitle centered className="max-w-4xl" noMotion>
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="flex flex-col items-center"
                        >
                            <span>A <LetterAnimation text="Legacy of Excellence" className="italic-accent text-brand-ochre ml-1" /></span>
                            <span className="mt-1"><LetterAnimation text="in Turnkey Solutions" /></span>
                        </motion.div>
                    </SectionTitle>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Mission Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, transition: { duration: 0.3, ease: "easeOut" } }}
                            className="group relative p-12 bg-white border border-brand-sage/20 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(28,45,39,0.15)] transition-all duration-500 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-brand-ochre/5 rounded-full blur-3xl group-hover:bg-brand-ochre/10 transition-colors duration-500" />
                            <div className="relative z-10 space-y-8">
                                <div className="w-16 h-16 rounded-2xl bg-brand-ochre/10 flex items-center justify-center text-brand-ochre shadow-inner group-hover:scale-110 transition-transform duration-500">
                                    <Target size={32} />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="font-display text-4xl font-light text-brand-green">Our Mission</h3>
                                    <div className="h-1.5 w-12 bg-brand-ochre rounded-full group-hover:w-20 transition-all duration-500" />
                                </div>
                                <p className="text-brand-green/70 text-lg leading-relaxed font-light">
                                    To transform our clients' visions into reality through innovative design, meticulous engineering, and flawless execution. We strive to be the most trusted partner for all interior and civil needs.
                                </p>
                            </div>
                        </motion.div>

                        {/* Vision Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            whileHover={{ y: -10, transition: { duration: 0.3, ease: "easeOut" } }}
                            className="group relative p-12 bg-brand-green border border-brand-green/20 rounded-2xl shadow-[0_30px_60px_-15px_rgba(28,45,39,0.3)] hover:shadow-[0_40px_80px_-20px_rgba(28,45,39,0.5)] transition-all duration-500 overflow-hidden text-white"
                        >
                            <div className="absolute bottom-0 right-0 -mr-8 -mb-8 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500" />
                            <div className="relative z-10 space-y-8">
                                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-brand-ochre group-hover:scale-110 transition-transform duration-500">
                                    <Eye size={32} />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="font-display text-4xl font-light">Our Vision</h3>
                                    <div className="h-1.5 w-12 bg-white/20 rounded-full group-hover:w-20 group-hover:bg-brand-ochre transition-all duration-500" />
                                </div>
                                <p className="text-white/70 text-lg leading-relaxed font-light">
                                    To set global benchmarks in the interior design and turnkey industry, recognized for our commitment to quality, sustainability, and client satisfaction across corporate and retail sectors.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* History/Timeline */}
            <section className="py-24 bg-brand-sage/5 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <SectionTag>Our Journey</SectionTag>
                        <SectionTitle noMotion>
                            Foundations <LetterAnimation text="of Success" className="ml-1" />
                        </SectionTitle>

                        <div ref={timelineRef} className="mt-16 relative">
                            {/* Vertical Line Container */}
                            <div className="absolute left-[20px] md:left-[27px] top-4 bottom-4 w-[2px] bg-brand-sage/20">
                                {/* Animated Progress Line */}
                                <motion.div
                                    style={{ scaleY, originY: 0 }}
                                    className="absolute inset-0 w-full bg-brand-ochre shadow-[0_0_15px_rgba(212,160,23,0.3)]"
                                />
                            </div>

                            {[
                                { year: "2018", title: "The Beginning", desc: "CTI was founded with a vision to revolutionize the turnkey interior and civil infrastructure market." },
                                { year: "2024", title: "Regional Expansion & Beyond", desc: "Expanded our footprint across Mumbai and Pune, reaching a milestone of 500+ successfully completed projects." },
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                                    className="flex gap-8 md:gap-16 relative z-10"
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="w-[42px] h-[42px] md:w-[56px] md:h-[56px] rounded-full bg-white border-2 border-brand-sage/30 flex items-center justify-center text-sm md:text-base font-display text-brand-ochre shadow-sm transition-colors duration-500 hover:border-brand-ochre group">
                                            <span className="group-hover:scale-110 transition-transform">{item.year}</span>
                                        </div>
                                        <div className="flex-1 w-px my-4" />
                                    </div>
                                    <div className="pb-16 border-b border-brand-sage/20 flex-1">
                                        <h4 className="text-lg font-bold uppercase tracking-widest text-brand-green mb-4">{item.title}</h4>
                                        <p className="text-brand-green/60 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team at Work Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="w-full lg:w-1/3 space-y-8">
                            <SectionTag>Execution Excellence</SectionTag>
                            <SectionTitle noMotion>
                                Our Team <br />
                                <LetterAnimation text="In Action" className="italic-accent text-brand-ochre" />
                            </SectionTitle>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="text-brand-green/70 leading-relaxed"
                            >
                                Trust is built on the ground. Our dedicated team of professionals ensures every detail is executed with precision, from the first brick to the final polish. Seeing our experts at work is seeing the foundations of your success being built.
                            </motion.p>

                            <div className="pt-4 grid grid-cols-2 gap-4">
                                <div className="text-center p-6 bg-brand-sage/5 rounded-2xl">
                                    <div className="text-3xl font-display text-brand-ochre mb-1">500+</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-brand-green/60">Projects Done</div>
                                </div>
                                <div className="text-center p-6 bg-brand-sage/5 rounded-2xl">
                                    <div className="text-3xl font-display text-brand-ochre mb-1">100+</div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-brand-green/60">Team Experts</div>
                                </div>
                            </div>
                        </div>

                        {/* Image Grid - Refactored for Order */}
                        <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {[
                                { src: "/images/team-1.png", delay: 0 },
                                { src: "/images/team-2.png", delay: 0.1 },
                                { src: "/images/team-3.png", delay: 0.2 },
                                { src: "/images/team-4.png", delay: 0.3 },
                                { src: "/images/team-5.png", delay: 0.4 },
                                { src: "/images/team-6.png", delay: 0.5 },
                                { src: "/images/team-7.png", delay: 0.6 },
                            ].map((img, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: img.delay, ease: "easeOut" }}
                                    className={`relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group ${
                                        idx === 6 ? "sm:col-span-2 xl:col-span-1" : ""
                                    }`}
                                >
                                    <img 
                                        src={img.src} 
                                        alt={`Team Working ${idx + 1}`} 
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </PageWrapper>
    );
}
