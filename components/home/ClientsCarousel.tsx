"use client";

import { motion } from "framer-motion";
import SectionTag from "../shared/SectionTag";
import SectionTitle from "../shared/SectionTitle";

import { clientLogos } from "@/data/clients";

const duplicatedLogos = [...clientLogos, ...clientLogos];

export default function ClientsCarousel() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{
                    duration: 1.2,
                    ease: [0.21, 0.45, 0.32, 0.9],
                    delay: 0.1
                }}
            >
                <div className="container mx-auto px-4 mb-12">
                    <div className="flex flex-col items-center text-center">
                        <SectionTag>Partnerships</SectionTag>
                        <SectionTitle centered>Trusted by Industry Leaders</SectionTitle>
                        <p className="text-gray-600 max-w-2xl mt-4">
                            We take pride in collaborating with some of the most prestigious organizations
                            across various sectors, delivering excellence through every square foot.
                        </p>
                    </div>
                </div>

                <div className="relative flex overflow-x-hidden group mt-10">
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

                    <motion.div
                        className="flex whitespace-nowrap gap-16 py-8"
                        animate={{
                            x: [0, -3500],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 50,
                                ease: "linear",
                            },
                        }}
                    >
                        {duplicatedLogos.map((logo, index) => (
                            <div
                                key={`${logo.name}-${index}`}
                                className="inline-flex items-center justify-center w-64 h-32 px-4 transition-all duration-300 hover:scale-105"
                            >
                                <img
                                    src={logo.path}
                                    alt={logo.name}
                                    className="max-w-full max-h-full object-contain pointer-events-none rounded-lg shadow-sm border border-gray-100 p-2"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                    }}
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
