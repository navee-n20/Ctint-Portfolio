"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import PageWrapper from "@/components/layout/PageWrapper";
import Logo from "@/components/shared/Logo";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { Target, Clock, Lightbulb, ShieldCheck, Banknote, Users, Zap, Award, Globe } from "lucide-react";
import ContactCTA from "@/components/home/ContactCTA";
import { LetterAnimation } from "@/components/shared/LetterAnimation";
import { cn } from "@/lib/utils";
import { clientLogos } from "@/data/clients";
import AnimatedLogo from "@/components/shared/AnimatedLogo";

const pillars = [
    {
        icon: Zap,
        title: "Agility & Speed",
        desc: "We understand that time is money in business. Our project management systems are optimized for rapid deployment without sacrificing precision.",
        cardBg: "bg-white",
        textColor: "text-brand-green",
        iconContainer: "bg-brand-green/5 text-brand-ochre",
        accentLine: "bg-brand-ochre",
        borderColor: "border-brand-green/5",
        shadow: "shadow-[0_20px_50px_rgba(26,47,35,0.06)]",
        illustration: (
            <svg className="absolute -right-4 -bottom-4 w-48 h-48 opacity-[0.03] text-brand-green pointer-events-none rotate-12" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 20H200M0 60H200M0 100H200M0 140H200M0 180H200" stroke="currentColor" strokeWidth="1" />
                <path d="M20 0V200M60 0V200M100 0V200M140 0V200M180 0V200" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="1" />
                <path d="M60 60L140 140M140 60L60 140" stroke="currentColor" strokeWidth="1" />
            </svg>
        )
    },
    {
        icon: Award,
        title: "Engineering Excellence",
        desc: "Our deep-rooted expertise in civil works ensures that every project follows strict technical and structural integrity standards.",
        cardBg: "bg-white",
        textColor: "text-brand-green",
        iconContainer: "bg-brand-ochre/5 text-brand-ochre",
        accentLine: "bg-brand-green",
        borderColor: "border-brand-green/5",
        shadow: "shadow-[0_20px_50px_rgba(26,47,35,0.06)]",
        illustration: (
            <svg className="absolute -right-8 -top-8 w-64 h-64 opacity-[0.02] text-brand-green pointer-events-none -rotate-6" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="20" width="160" height="160" stroke="currentColor" strokeWidth="1" />
                <path d="M20 100L180 100M100 20L100 180" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                <path d="M40 40L160 160" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
            </svg>
        )
    },
    {
        icon: Globe,
        title: "Multi-City Support",
        desc: "With full-fledged teams in Chennai, Mumbai, Pune, Coimbatore, and Bangalore, we provide local expertise with a national standard of service.",
        cardBg: "bg-white",
        textColor: "text-brand-green",
        iconContainer: "bg-brand-green/5 text-brand-green",
        accentLine: "bg-brand-ochre",
        borderColor: "border-brand-green/5",
        shadow: "shadow-[0_20px_50px_rgba(26,47,35,0.06)]",
        illustration: (
            <svg className="absolute -left-12 bottom-0 w-72 h-72 opacity-[0.03] text-brand-ochre pointer-events-none" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="0.5" />
                <path d="M100 10V190M10 100H190" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" />
                <rect x="50" y="50" width="100" height="100" stroke="currentColor" strokeWidth="0.5" transform="rotate(45 100 100)" />
            </svg>
        )
    }
];

export default function WhyCTIPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Transform for Left Card (idx 0)
    const leftX = useTransform(scrollYProgress, [0.3, 0.5], ["100%", "0%"]);
    const leftOpacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);

    // Transform for Right Card (idx 2)
    const rightX = useTransform(scrollYProgress, [0.3, 0.5], ["-100%", "0%"]);
    const rightOpacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);

    // Transform for Center Card (idx 1)
    const centerOpacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);
    const centerScale = useTransform(scrollYProgress, [0.3, 0.4], [0.8, 1]);

    return (
        <PageWrapper>
            {/* Hero Section */}
            <section 
                className="py-32 bg-[#FEF9F3] text-black overflow-hidden relative"
                style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
                    `,
                    backgroundSize: "6rem 6rem",
                }}
            >
                <div className="container mx-auto px-6 relative">
                    <div className="max-w-3xl space-y-8 relative z-10">
                        <SectionTag className="text-brand-ochre">The CTI Advantage</SectionTag>
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-tight text-black">
                            Why <LetterAnimation text="Leaders" delay={0.2} /> <br />
                            <LetterAnimation text="Trust" className="italic-accent text-brand-ochre" delay={0.5} />{" "}
                            <LetterAnimation text="Us" delay={0.8} />
                        </h1>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
                            In a crowded market, CTI stands out through a rare combination of technical civil expertise and high-end design sensibility. We don't just decorate; we build.
                        </p>
                    </div>

                    {/* Hero Logo Animation */}
                    <div className="absolute top-4 right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] hidden lg:flex items-start justify-center pointer-events-none pt-24">
                        <AnimatedLogo scale={2.5} light={false} />
                    </div>
                </div>
            </section>

            {/* Pillars Section */}
            <section ref={containerRef} className="py-32 bg-brand-stone/30 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative">
                        {pillars.map((pillar, idx) => {
                            let xTransform: any = 0;
                            let opacityTransform: any = 1;
                            let scaleTransform: any = 1;
                            let zIndex = 10;

                            if (idx === 0) { // Left
                                xTransform = leftX;
                                opacityTransform = leftOpacity;
                                zIndex = 5;
                            } else if (idx === 1) { // Center
                                opacityTransform = centerOpacity;
                                scaleTransform = centerScale;
                                zIndex = 20;
                            } else if (idx === 2) { // Right
                                xTransform = rightX;
                                opacityTransform = rightOpacity;
                                zIndex = 5;
                            }

                            return (
                                <motion.div
                                    key={idx}
                                    style={{
                                        x: xTransform,
                                        opacity: opacityTransform,
                                        scale: scaleTransform,
                                        zIndex: zIndex
                                    }}
                                    whileHover={{ y: -12, scale: 1.02 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 100,
                                        damping: 20
                                    }}
                                    className={cn(
                                        "group p-10 md:p-12 rounded-[3rem] border transition-all duration-700 flex flex-col items-start text-left cursor-default overflow-hidden relative",
                                        pillar.cardBg,
                                        pillar.borderColor,
                                        pillar.shadow
                                    )}
                                >
                                    {/* Architectural Illustration */}
                                    {pillar.illustration}

                                    {/* Subtle brand highlight */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 rounded-full blur-2xl group-hover:bg-brand-ochre/5 transition-colors duration-700" />

                                    <div className={cn(
                                        "w-20 h-20 flex items-center justify-center rounded-2xl mb-10 transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 relative z-10 shadow-sm",
                                        pillar.iconContainer
                                    )}>
                                        <pillar.icon size={36} />
                                    </div>
                                    <h3 className={cn("font-display text-4xl font-light mb-6 relative z-10", pillar.textColor)}>{pillar.title}</h3>
                                    <p className={cn("text-base leading-relaxed relative z-10 font-light opacity-70", pillar.textColor)}>
                                        {pillar.desc}
                                    </p>

                                    {/* Subtle brand line */}
                                    <div className={cn("mt-10 h-0.5 w-12 rounded-full group-hover:w-24 transition-all duration-700 ease-out", pillar.accentLine)} />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Technical Prowess */}
            <section className="py-24 bg-brand-sage/5">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="w-full lg:w-1/2 space-y-8">
                            <SectionTag>Technical Edge</SectionTag>
                            <SectionTitle noMotion>
                                More <LetterAnimation text="Than" className="ml-1" /> <LetterAnimation text="Just" className="ml-1" /> <br />
                                <LetterAnimation text="Aesthetics" className="italic-accent text-brand-ochre" />
                            </SectionTitle>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="text-brand-green/70 leading-relaxed"
                            >
                                Most interior firms focus only on the surface. At CTI, our background in civil works means we understand the structural integrity, electrical load balancing, and HVAC dynamics of your space. This technical depth ensures your beautiful design is also perfectly functional and safe.
                            </motion.p>

                            <div className="space-y-4">
                                {[
                                    "In-house Structural Engineering Team",
                                    "Advanced 3D/VR Visualization",
                                    "Strict Safety & Fire Compliance",
                                    "Procurement Transparency"
                                ].map((item, i) => (
                                    <motion.div
                                        key={item}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: false, amount: 0.5 }}
                                        transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                                        className="flex items-center gap-4 text-brand-green/80 font-bold uppercase tracking-widest text-[10px]"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-brand-ochre" />
                                        {item}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* 2x2 Photo Grid */}
                        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 md:gap-5">
                            {[1, 2, 3, 4].map((num, idx) => (
                                <motion.div
                                    key={num}
                                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{ duration: 1.0, delay: idx * 0.35, ease: "easeOut" }}
                                    className="relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl shadow-md group"
                                >
                                    <Image
                                        src={`/images/tech-edge-${num}.png`}
                                        alt={`CTI Office ${num}`}
                                        fill
                                        unoptimized
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Section - Static Logos */}
            <section className="py-24 bg-white border-t border-brand-sage/10">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <SectionTag>Partnerships</SectionTag>
                        <SectionTitle centered noMotion>
                            Trusted by <LetterAnimation text="Industry" className="ml-1" /> <br />
                            <LetterAnimation text="Leaders" className="italic-accent text-brand-ochre" />
                        </SectionTitle>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-items-center">
                        {clientLogos.map((logo, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                                className="w-full flex items-center justify-center transition-all duration-500 hover:scale-110"
                            >
                                <img
                                    src={logo.path}
                                    alt={logo.name}
                                    className="max-h-12 md:max-h-16 w-auto object-contain"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                    }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <ContactCTA />
        </PageWrapper>
    );
}
