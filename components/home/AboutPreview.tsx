"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Shield, Key, ArrowRight, Play } from "lucide-react";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { projects } from "@/data/projects";
import SinglePageProjectBook from "@/components/shared/SinglePageProjectBook";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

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

export default function AboutPreview() {
    const [isBookOpen, setIsBookOpen] = useState(false);

    return (
        <section id="about" className="py-24 bg-[#FEF9F3] overflow-hidden text-brand-green">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Visual Block / 3D Book Container */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            onViewportEnter={() => !isBookOpen && setIsBookOpen(true)}
                            transition={{ duration: 1.0, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.5 }}
                            className="relative"
                        >
                        <div
                            className={cn(
                                "relative aspect-[4/5] bg-white shadow-2xl overflow-hidden group transition-all duration-700",
                                !isBookOpen && "cursor-pointer"
                            )}
                            onClick={() => !isBookOpen && setIsBookOpen(true)}
                        >
                            <AnimatePresence mode="wait">
                                {!isBookOpen ? (
                                    <motion.div
                                        key="static-view"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 z-0"
                                    >
                                        <img
                                            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                                            alt="Premium Architectural Corporate Interior by CTI"
                                            loading="eager"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-brand-green/10 mix-blend-multiply opacity-30" />

                                        {/* Minimal Interaction Indicator */}
                                        <div className="absolute inset-0 flex items-end justify-center p-16 z-10 pointer-events-none">
                                            <motion.div 
                                                animate={{ y: [0, -8, 0] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                                className="flex flex-col items-center gap-3 opacity-40 group-hover:opacity-100 transition-opacity duration-700"
                                            >
                                                <div className="w-[1px] h-12 bg-white/50" />
                                                <span className="text-[7px] font-bold uppercase tracking-[0.5em] text-white whitespace-nowrap">Explore Portfolio</span>
                                            </motion.div>
                                        </div>

                                        {/* Label Overlay */}
                                        <div className="absolute top-10 left-10 z-10">
                                            <div className="px-4 py-2 bg-brand-green text-white text-[10px] font-bold uppercase tracking-[0.3em]">
                                                Open 3D Portfolio
                                            </div>
                                        </div>

                                        <div className="absolute bottom-0 right-0 p-12 bg-white flex flex-col items-center justify-center min-w-[160px] min-h-[160px] border-t border-l border-brand-sage z-10">
                                            <span className="font-display text-5xl font-light text-brand-ochre mb-2">9+</span>
                                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-green/40">Years of Trust</span>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="book-view"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute inset-0 z-20"
                                    >
                                        <SinglePageProjectBook
                                            projects={projects}
                                            onClose={() => setIsBookOpen(false)}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {!isBookOpen && (
                            <>
                                <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-brand-ochre/20" />
                                <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-brand-ochre/20" />
                            </>
                        )}
                    </motion.div>

                    {/* Right: Text Content */}
                    <div className="space-y-8">
                        <div>
                            <SectionTag>About Us</SectionTag>
                            <SectionTitle noMotion>
                                <span className="opacity-100">Crafting</span>
                                <AnimatedText textElements={[
                                    { text: " Spaces," },
                                    { text: "", br: true },
                                    { text: "Defining", highlight: true },
                                    { text: " Experiences" }
                                ]} />
                            </SectionTitle>
                            <div className="h-0.5 w-20 bg-brand-ochre mb-8" />
                            <p className="text-brand-green/70 leading-relaxed text-sm md:text-base">
                                Concept Trunk Interiors (CTI) is a leading turnkey solutions provider specializing in interior design, civil works, and technology infrastructure. With a presence in Chennai, Mumbai, Pune, Coimbatore, and Bangalore, we bring nearly a decade of excellence to every project.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                                { icon: Shield, title: "MSME Registered", desc: "Trust and reliability of a government recognized enterprise." },
                                { icon: Key, title: "Turnkey Logic", desc: "From concept design to final handover, we handle everything." },
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{ delay: idx * 0.2, duration: 0.8, ease: "easeOut" }}
                                    className="p-6 bg-white border border-brand-sage hover:border-brand-ochre/30 transition-all group"
                                >
                                    <item.icon className="h-6 w-6 text-brand-ochre mb-4 transition-transform group-hover:scale-110" />
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-green mb-2">{item.title}</h4>
                                    <p className="text-[11px] text-brand-green/50 leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.3em] text-brand-green border-b border-brand-green/20 pb-2 hover:border-brand-ochre hover:text-brand-ochre transition-all group"
                            >
                                Learn More About Our Story
                                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div >
        </section >
    );
}
