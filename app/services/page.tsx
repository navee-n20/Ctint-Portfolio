"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import PageWrapper from "@/components/layout/PageWrapper";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";
import { LetterAnimation } from "@/components/shared/LetterAnimation";
import { services } from "@/data/services";
import { ArrowRight, Check } from "lucide-react";
import ContactCTA from "@/components/home/ContactCTA";

export default function ServicesPage() {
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
                    <SectionTag centered>Excellence in Execution</SectionTag>
                    <SectionTitle centered className="max-w-4xl" noMotion>
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <span>Our <LetterAnimation text="Comprehensive" className="italic-accent text-brand-ochre ml-1" /></span> <br />
                            <span><LetterAnimation text="Service Ecosystem" /></span>
                        </motion.div>
                    </SectionTitle>
                    <p className="text-brand-green/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mt-8">
                        From civil structural works to high-end interior styling and smart building technology, we provide an end-to-end turnkey experience.
                    </p>
                </div>
            </section>

            {/* Services Listing */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="space-y-32">
                        {services.map((service, idx) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.15 }}
                                transition={{ duration: 0.9, ease: "easeOut" }}
                                className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Visual Side */}
                                <div className="w-full lg:w-1/2">
                                    <div className="aspect-video relative bg-brand-sage group overflow-hidden rounded-2xl shadow-lg border border-brand-green/5">
                                        {/* Image Reveal */}
                                        <Image
                                            src={service.servicePageImage}
                                            alt={service.name}
                                            fill
                                            unoptimized
                                            className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                                        />

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-brand-green/10 group-hover:bg-transparent transition-colors duration-700" />
                                        <div className="absolute inset-0 border border-brand-green/5 group-hover:border-brand-ochre/20 transition-all duration-500" />

                                        {/* Badge */}
                                        <div className={`absolute top-0 ${idx % 2 !== 0 ? "right-0" : "left-0"} p-8 bg-brand-green text-white shadow-xl z-20`}>
                                            <span className="font-display text-4xl font-light">{service.number}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content Side */}
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0 },
                                        visible: {
                                            opacity: 1,
                                            transition: {
                                                staggerChildren: 0.12,
                                                delayChildren: 0.2
                                            }
                                        }
                                    }}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, amount: 0.3 }}
                                    className="w-full lg:w-1/2 space-y-8"
                                >
                                    <motion.div
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                                        }}
                                    >
                                        <h3 className="font-display text-4xl font-light text-brand-green mb-4">{service.name}</h3>
                                        <p className="text-brand-green/70 leading-relaxed">{service.fullDescription}</p>
                                    </motion.div>

                                    <motion.div
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                                        }}
                                    >
                                        {service.features.map((feature) => (
                                            <div key={feature} className="flex items-center gap-3 text-sm text-brand-green/60">
                                                <div className="shrink-0 w-5 h-5 rounded-full bg-brand-sage flex items-center justify-center">
                                                    <Check size={12} className="text-brand-ochre" />
                                                </div>
                                                {feature}
                                            </div>
                                        ))}
                                    </motion.div>

                                    <motion.div
                                        className="pt-4"
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                                        }}
                                    >
                                        <Link
                                            href={`/services/${service.slug}`}
                                            className="inline-flex items-center gap-4 px-10 py-4 bg-brand-green text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-ochre transition-all"
                                        >
                                            Detailed Specifications <ArrowRight size={14} />
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <ContactCTA />
        </PageWrapper>
    );
}
