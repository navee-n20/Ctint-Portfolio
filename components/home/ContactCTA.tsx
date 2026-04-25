"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LetterAnimation } from "@/components/shared/LetterAnimation";

export default function ContactCTA() {
    return (
        <section className="py-24 bg-brand-ochre text-brand-green relative overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green rounded-full blur-3xl -ml-48 -mb-48" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-display text-4xl md:text-6xl font-light text-brand-green leading-tight mb-4">
                            Ready <LetterAnimation text="to Transform" className="ml-1" /> <br />
                            <LetterAnimation text="Your" /> <span className="italic text-white"><LetterAnimation text="Space?" className="ml-1 text-white" /></span>
                        </h2>
                        <p className="text-xs md:text-sm font-bold uppercase tracking-[0.5em] text-brand-green/60">
                            Let's Discuss Your Project Today
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto px-10 py-5 bg-brand-green text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-brand-green/90 transition-all flex items-center justify-center gap-4"
                        >
                            Start a Project <ArrowRight size={16} />
                        </Link>
                        <Link
                            href="/projects"
                            className="w-full sm:w-auto px-10 py-5 border border-brand-green text-brand-green text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-white/20 transition-all"
                        >
                            View Our Work
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
