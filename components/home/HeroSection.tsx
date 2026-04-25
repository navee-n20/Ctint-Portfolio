"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const slides = [
    {
        id: 1,
        image: "/images/hero/hero-lobby.jpg",
        firstWord: "Living",
        textElements: [
            { text: " with", br: false },
            { text: "", br: true },
            { text: "Modern " },
            { text: "Interior", highlight: true },
            { text: "", br: true },
            { text: "Concepts" }
        ],
        subtext: "CTI is a leading turnkey solutions provider specializing in interior design, civil works, and technology infrastructure.",
    },
    {
        id: 2,
        image: "/images/hero/hero-reception.jpg",
        firstWord: "Designing",
        textElements: [
            { text: " Spaces for" },
            { text: "", br: true },
            { text: "Corporate", highlight: true },
            { text: " Excellence" }
        ],
        subtext: "We craft high-performance workspaces that inspire collaboration, leadership, and business growth.",
    },
    {
        id: 3,
        image: "/images/hero/hero-workspace.jpg",
        firstWord: "Workspaces",
        textElements: [
            { text: " Built for" },
            { text: "", br: true },
            { text: "Productivity", highlight: true },
            { text: " & Purpose" }
        ],
        subtext: "From open-plan floors to private suites — every square foot is engineered with intent and precision.",
    },
    {
        id: 4,
        image: "/images/hero/hero-meeting-room.jpg",
        firstWord: "First",
        textElements: [
            { text: " Impressions" },
            { text: "", br: true },
            { text: "That" },
            { text: "", br: true },
            { text: "Define ", highlight: true },
            { text: "Your Brand" }
        ],
        subtext: "We design stunning reception areas and lobbies that communicate your company's identity from the first step.",
    },
    {
        id: 5,
        image: "/images/hero/hero-boardroom.jpg",
        firstWord: "Smart",
        textElements: [
            { text: " Interiors for the" },
            { text: "", br: true },
            { text: "Future of " },
            { text: "Work", highlight: true }
        ],
        subtext: "Integrating technology infrastructure seamlessly into beautiful, functional corporate environments.",
    },
];

const AnimatedHeadline = ({ firstWord, textElements }: { firstWord: string, textElements: { text: string; highlight?: boolean; br?: boolean }[] }) => {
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
                        <span key={`word-${index}-${wordIndex}`} className={`inline-block whitespace-nowrap ${el.highlight ? "text-[#C9933A]" : ""}`}>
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
        <h1 className="font-display text-3xl md:text-5xl lg:text-[50px] xl:text-[60px] font-bold leading-[1.1] text-[#1E3A2F] mb-6 uppercase tracking-tighter">
            <span>{firstWord}</span>
            <motion.span
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
                    hidden: {}
                }}
            >
                {nodes}
            </motion.span>
        </h1>
    );
};

export default function HeroSection() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative min-h-[95vh] lg:h-[100vh] flex items-center overflow-hidden bg-[#f9f6f0] pt-20">
            {/* Background Decor */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05]">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'linear-gradient(#1E3A2F 1px, transparent 1px), linear-gradient(90deg, #1E3A2F 1px, transparent 1px)',
                        backgroundSize: '80px 80px'
                    }}
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 h-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full">
                    {/* Left Side: Content */}
                    <div className="lg:col-span-12 xl:col-span-5 text-left flex flex-col justify-center py-12 min-h-[500px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentSlide}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                className="flex flex-col justify-center"
                            >
                                <AnimatedHeadline
                                    firstWord={slides[currentSlide].firstWord}
                                    textElements={slides[currentSlide].textElements}
                                />
                                <p className="text-base md:text-lg text-gray-600 mb-12 max-w-lg leading-relaxed font-medium min-h-[60px]">
                                    {slides[currentSlide].subtext}
                                </p>
                                <div className="flex flex-col sm:flex-row items-center gap-6">
                                    <Link
                                        href="/services"
                                        className="w-full sm:w-auto px-12 py-5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-[#1E3A2F] transition-all text-center border border-black"
                                    >
                                        Explore Now
                                    </Link>
                                    <Link
                                        href="/contact"
                                        className="w-full sm:w-auto px-10 py-5 border border-[#1E3A2F]/30 text-[#1E3A2F] text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-[#1E3A2F] hover:text-white transition-all text-center"
                                    >
                                        Get a Quote
                                    </Link>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Slide Dots */}
                        <div className="flex gap-4 mt-20">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentSlide(index)}
                                    className={`h-[2px] transition-all duration-500 ${currentSlide === index ? "w-16 bg-[#C9933A]" : "w-6 bg-[#1E3A2F]/20"
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Straightened and Larger Image Card */}
                    <div className="lg:col-span-12 xl:col-span-7 relative hidden lg:flex items-center justify-end">
                        <div
                            className="relative w-full aspect-[16/10] xl:aspect-[1.2/1] max-w-[850px] shadow-[40px_40px_80px_-20px_rgba(0,0,0,0.15)] bg-white p-3 border border-black/5"
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentSlide}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 1.5 }}
                                    className="absolute inset-x-3 inset-y-3"
                                >
                                    <div className="relative w-full h-full overflow-hidden bg-gray-100">
                                        <motion.img
                                            src={slides[currentSlide].image}
                                            className="absolute inset-0 w-full h-full object-cover"
                                            alt="Corporate IT Office Interior"
                                            initial={{ scale: 1.25 }}
                                            animate={{
                                                scale: 1,
                                                transition: { duration: 15, ease: "linear" }
                                            }}
                                        />
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Minimal decoration */}
                            <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-[#C9933A]/30 z-20 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Vertical Indicator */}
            <div className="absolute bottom-10 right-10 flex flex-col items-center gap-6 hidden xl:flex opacity-30">
                <span className="text-[10px] [writing-mode:vertical-lr] uppercase tracking-[0.5em] font-bold text-[#1E3A2F]">
                    Modern IT Solutions
                </span>
                <div className="w-px h-24 bg-[#1E3A2F]" />
            </div>
        </section>
    );
}
