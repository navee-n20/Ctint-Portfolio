"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionTagProps {
    children: string;
    centered?: boolean;
    className?: string;
}

export default function SectionTag({ children, centered, className }: SectionTagProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={cn(
                "flex items-center gap-4 mb-4",
                centered && "justify-center",
                className
            )}
        >
            <div className="h-px w-8 bg-brand-ochre" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-ochre">
                {children}
            </span>
        </motion.div>
    );
}
