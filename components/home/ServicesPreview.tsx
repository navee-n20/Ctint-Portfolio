"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { services } from "@/data/services";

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

export default function ServicesPreview() {
    return (
        <section id="services" className="py-24 bg-brand-sage/20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-2xl">
                        <SectionTag>Our Expertise</SectionTag>
                        <SectionTitle noMotion>
                            <span className="opacity-100">Comprehensive</span>
                            <AnimatedText textElements={[
                                { text: " Solutions", highlight: true },
                                { text: "", br: true },
                                { text: "for Every Industry" }
                            ]} />
                        </SectionTitle>
                    </div>
                    <Link
                        href="/services"
                        className="hidden md:flex items-center gap-4 px-8 py-4 border border-brand-green text-[10px] font-bold uppercase tracking-widest text-brand-green hover:bg-brand-green hover:text-white transition-all group"
                    >
                        View All Services
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 md:gap-x-12">
                    {services.map((service, idx) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.15 }}
                            transition={{ 
                                duration: 1, 
                                delay: idx * 0.12, 
                                ease: [0.21, 1, 0.36, 1] 
                            }}
                            className="group"
                        >
                            <div className="relative mb-6 overflow-hidden aspect-[16/10] bg-brand-sage group-hover:shadow-xl transition-all duration-500">
                                <img
                                    key={service.imageUrl}
                                    src={service.imageUrl}
                                    alt={service.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => console.error(`Failed to load image for: ${service.name}`, e)}
                                />
                                <div className="absolute inset-0 bg-brand-green/20 group-hover:bg-brand-green/10 transition-colors" />
                                <span className="absolute top-4 right-6 font-display text-4xl font-light text-white/20 select-none">{service.number}</span>
                                {/* Hover line */}
                                <div className="absolute top-0 left-0 w-0 h-1 bg-brand-ochre group-hover:w-full transition-all duration-500" />
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-display text-2xl font-light text-brand-green">{service.name}</h3>
                                <p className="text-brand-green/60 text-xs md:text-sm leading-relaxed line-clamp-2">
                                    {service.shortDescription}
                                </p>
                                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
                                    {service.tags.slice(0, 3).map((tag) => (
                                        <span key={tag} className="text-[9px] uppercase tracking-widest text-brand-green/30 font-bold border-b border-brand-sage pb-1">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="pt-4">
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-ochre opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300"
                                    >
                                        Learn More <ArrowRight size={12} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center md:hidden">
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-4 px-8 py-4 border border-brand-green text-[10px] font-bold uppercase tracking-widest text-brand-green hover:bg-brand-green hover:text-white transition-all w-full justify-center"
                    >
                        View All Services
                        <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
