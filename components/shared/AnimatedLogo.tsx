"use client";

import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedLogoProps {
    className?: string;
    light?: boolean;
    scale?: number;
}

export default function AnimatedLogo({ className, light = true, scale = 1 }: AnimatedLogoProps) {
    const textColor = light ? "text-white" : "text-black";
    const accentColor = "#C9933A"; // Brand Ochre

    const containerVariants: Variants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { y: -100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 12,
                mass: 1
            }
        }
    };

    const textVariants: Variants = {
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
                delay: 1.0
            }
        }
    };

    const assembleVariants: Variants = {
        hidden: { scale: 1, filter: "drop-shadow(0px 0px 0px rgba(0,0,0,0))" },
        visible: {
            scale: 1.05,
            filter: "drop-shadow(0px 0px 15px rgba(255,255,255,0.1))",
            transition: {
                duration: 0.8,
                ease: "easeInOut",
                delay: 1.4
            }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            className={cn("flex flex-row items-center gap-1 md:gap-2", className)}
            style={{ transform: `scale(${scale})` }}
        >
            <motion.div variants={assembleVariants} className="flex flex-row items-center gap-1 md:gap-2">
                {/* Logo Icon Container */}
                <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full drop-shadow-lg">
                        <motion.g variants={itemVariants}>
                            {/* C Shape */}
                            <path
                                d="M 20 20 h 36 v 22 h -18 v 36 h 18 v 29.5 L 20 85 z"
                                fill={light ? "white" : "black"}
                            />
                        </motion.g>

                        <motion.g variants={itemVariants}>
                            {/* T Shape */}
                            <path
                                d="M 64 20 h 18 v 22 h 18 v 18 h -18 v 36.25 L 64 107.5 z"
                                fill={light ? "white" : "black"}
                            />
                        </motion.g>

                        <motion.g variants={itemVariants}>
                            {/* Yellow Accent Square */}
                            <rect x="86" y="24" width="14" height="14" fill={accentColor} />
                        </motion.g>
                    </svg>
                </div>

                {/* Logo Text */}
                <motion.div variants={textVariants} className="flex flex-col justify-center select-none pt-1">
                    <span className={cn("font-display text-[22px] md:text-[28px] font-black tracking-tight leading-[1]", textColor)}>
                        Concept
                    </span>
                    <span className={cn("font-display text-[22px] md:text-[28px] font-black tracking-tight leading-[1]", textColor)}>
                        Trunk
                    </span>
                    <div className="flex justify-end w-full pr-[1px] mt-1" style={{ color: accentColor }}>
                        <span className="font-display text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] ">
                            Interiors
                        </span>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
