"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const LetterAnimation = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
    // Split by words to handle wrapping correctly, but keep spaces as their own entries
    const words = text.split(/( )/);

    const container = {
        hidden: { opacity: 0 },
        visible: (i: number = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 20,
                stiffness: 100,
            } as const,
        },
        hidden: {
            opacity: 0,
            y: 20,
            filter: "blur(4px)",
            transition: {
                type: "spring",
                damping: 20,
                stiffness: 100,
            } as const,
        },
    };

    return (
        <motion.span
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            className={cn("inline-flex flex-wrap", className)}
        >
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block whitespace-nowrap">
                    {Array.from(word).map((letter, charIndex) => (
                        <motion.span
                            key={`${wordIndex}-${charIndex}`}
                            variants={child}
                            className={className}
                            style={{ display: "inline-block", whiteSpace: "pre" }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </span>
            ))}
        </motion.span>
    );
};
