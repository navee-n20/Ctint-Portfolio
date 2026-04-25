"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OchreDividerProps {
    className?: string;
}

export default function OchreDivider({ className }: OchreDividerProps) {
    return (
        <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={cn(
                "h-px w-full bg-linear-to-r from-transparent via-brand-ochre/30 to-transparent my-12",
                className
            )}
        />
    );
}
