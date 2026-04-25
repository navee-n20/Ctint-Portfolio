"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 300);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    whileHover={{ y: -5 }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-50 flex h-11 w-11 items-center justify-center rounded-sm bg-brand-ochre text-white shadow-lg transition-colors hover:bg-brand-green"
                    aria-label="Back to top"
                >
                    <ChevronUp className="h-6 w-6" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
