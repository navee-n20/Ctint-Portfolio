"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionTitleProps {
    children: ReactNode;
    centered?: boolean;
    className?: string;
    noMotion?: boolean;
}

export default function SectionTitle({ children, centered, className, noMotion }: SectionTitleProps) {
    if (noMotion) {
        return (
            <h2
                className={cn(
                    "font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-brand-green mb-8",
                    centered && "text-center mx-auto",
                    className
                )}
            >
                {children}
            </h2>
        );
    }
    return (
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
                "font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-brand-green mb-8",
                centered && "text-center mx-auto",
                className
            )}
        >
            {children}
        </motion.h2>
    );
}
