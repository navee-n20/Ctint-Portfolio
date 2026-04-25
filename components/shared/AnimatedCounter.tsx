"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedCounterProps {
    target: number;
    suffix?: string;
    duration?: number;
}

export default function AnimatedCounter({ target, suffix = "", duration = 2 }: AnimatedCounterProps) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, target, { duration, ease: "easeOut" });
            return controls.stop;
        }
    }, [isInView, target, count, duration]);

    useEffect(() => {
        return rounded.on("change", (latest) => setDisplayValue(latest));
    }, [rounded]);

    return (
        <span ref={ref} className="inline-block">
            {displayValue}
            {suffix}
        </span>
    );
}
