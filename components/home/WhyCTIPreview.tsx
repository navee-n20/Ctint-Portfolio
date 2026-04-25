"use client";

import { motion } from "framer-motion";
import { Target, Clock, Lightbulb, ShieldCheck, Banknote, Users } from "lucide-react";
import SectionTag from "@/components/shared/SectionTag";
import SectionTitle from "@/components/shared/SectionTitle";

const features = [
    { icon: Target, title: "Turnkey Delivery", desc: "Single-point responsibility for design, procurement, and execution." },
    { icon: Clock, title: "On-Time Execution", desc: "Strict adherence to timelines through efficient project management." },
    { icon: Lightbulb, title: "Innovative Design", desc: "Creative solutions that optimize space and enhance user experience." },
    { icon: ShieldCheck, title: "Quality Assured", desc: "Rigorous quality checks at every stage of the project lifecycle." },
    { icon: Banknote, title: "Budget-Conscious", desc: "Transparent pricing and cost-effective solutions without compromise." },
    { icon: Users, title: "Client-First", desc: "A collaborative approach centered around fulfilling client needs." },
];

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

export default function WhyCTIPreview() {
    return (
        <section id="why-cti" className="py-24 bg-brand-linen relative overflow-hidden">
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

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div>
                            <SectionTag>The CTI Advantage</SectionTag>
                            <SectionTitle noMotion>
                                <span className="opacity-100">Why</span>
                                <AnimatedText textElements={[
                                    { text: " Leaders" },
                                    { text: "", br: true },
                                    { text: "Choose", highlight: true },
                                    { text: " CTI" }
                                ]} />
                            </SectionTitle>
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="text-brand-green/70 leading-relaxed text-sm md:text-base max-w-xl"
                            >
                                With a commitment to innovation and quality, we ensure that every project is a masterpiece of design and engineering. Our holistic approach covers every technical and aesthetic detail.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                            className="p-8 border border-brand-ochre/20 bg-white space-y-6"
                        >
                            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-green">Certifications &amp; Presence</h4>
                            <div className="flex flex-wrap gap-4">

                                <span className="px-4 py-2 border border-brand-sage text-[10px] font-bold uppercase tracking-widest text-brand-green">MSME Registered</span>
                            </div>
                            <ul className="space-y-3">
                                {["Chennai (HQ) — Medavakkam", "Mumbai — Regional Office", "Pune — Regional Office", "Coimbatore — Regional Office", "Bangalore — Regional Office"].map((city) => (
                                    <li key={city} className="flex items-center gap-3 text-sm text-brand-green/60">
                                        <div className="w-1 h-1 rounded-full bg-brand-ochre" />
                                        {city}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Right: Feature Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{
                                    duration: 1,
                                    delay: idx * 0.1,
                                    ease: [0.21, 1, 0.36, 1]
                                }}
                                whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
                                className="group p-8 bg-white border border-brand-sage/20 shadow-[0_10px_30px_-15px_rgba(28,45,39,0.08)] hover:shadow-[0_20px_40px_-10px_rgba(28,45,39,0.15)] hover:border-brand-ochre/20 transition-all flex flex-col gap-4"
                            >
                                <div className="w-12 h-12 flex items-center justify-center bg-brand-sage/10 rounded-xl text-brand-ochre shadow-inner transition-transform group-hover:scale-110 duration-500">
                                    <feature.icon size={24} />
                                </div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-brand-green group-hover:text-brand-ochre transition-colors duration-500">{feature.title}</h4>
                                <p className="text-[11px] text-brand-green/50 leading-relaxed font-light">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
