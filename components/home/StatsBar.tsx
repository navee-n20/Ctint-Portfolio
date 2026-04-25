"use client";

import AnimatedCounter from "@/components/shared/AnimatedCounter";

const stats = [
    { value: 9, suffix: "+", label: "Years of Excellence" },
    { value: 500, suffix: "+", label: "Projects Completed" },
    { value: 5, suffix: "", label: "Cities of Presence" },
    { value: 100, suffix: "%", label: "Turnkey Solutions" },
];

export default function StatsBar() {
    return (
        <div className="bg-brand-sage py-12 border-y border-brand-green/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="space-y-2">
                            <div className="font-display text-4xl md:text-5xl font-light text-brand-green">
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-green/40">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
