"use client";

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Project } from '@/data/projects';

interface SinglePageProjectBookProps {
    projects: Project[];
    onClose: () => void;
    coverImage?: string;
}

/**
 * SinglePageProjectBook Component - "Standing 3D Book" Mode
 * 
 * Features:
 * - Fixed 3D Cover (Left side, approx 40% width)
 * - Interactive Pages (Right side, approx 60% width)
 * - Pages flip towards the center spine and vanish
 * - Entire container remains static in size and position
 */
const SinglePageProjectBook: React.FC<SinglePageProjectBookProps> = ({ 
    projects, 
    onClose,
    coverImage = "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipping, setIsFlipping] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const handleNext = useCallback(() => {
        if (isFlipping) return;
        setIsFlipping(true);
        
        // Wait for flip animation to complete before updating index
        setTimeout(() => {
            setCurrentIndex(prev => (prev + 1) % projects.length); // Loop back to start
            setIsFlipping(false);
        }, 600);
    }, [isFlipping, projects.length]);

    // Auto-flip logic
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            handleNext();
        }, 6000); // Flip every 6 seconds

        return () => clearInterval(interval);
    }, [handleNext, isPaused]);

    const currentProject = projects[currentIndex];
    const nextProject = projects[currentIndex + 1];

    return (
        <div 
            className="relative w-full h-full bg-[#FEF9F3] shadow-2xl flex overflow-hidden group perspective-3000 border border-brand-sage/20"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
        >
            
            {/* 1. FIXED 3D COVER (Static - Left 40%) */}
            <div className="relative w-[40%] h-full z-10 border-r border-black/10 overflow-hidden shrink-0">
                {/* Fixed Cover Image */}
                <div 
                    className="absolute inset-0 bg-cover bg-center brightness-75 transition-all duration-700" 
                    style={{ backgroundImage: `url(${coverImage})` }}
                />
                
                {/* Premium Leather Texture Overlay */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/leather.png')]" />

                 {/* Spine Shadow Effect */}
                 <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-black/60 to-transparent z-20" />
                 <div className="absolute top-0 right-0 w-[1px] h-full bg-white/20 z-30" />
                 
                 {/* Branding on fixed cover */}
                 <div className="absolute top-8 left-8 text-white flex flex-col items-start gap-1 z-20 pointer-events-none">
                    <span className="text-[7px] font-bold uppercase tracking-[0.2em] text-brand-ochre opacity-80">Portfolio</span>
                    <h3 className="font-display text-xl font-bold leading-none tracking-widest opacity-60">CTI</h3>
                 </div>

                 {/* Vertical Spine Subtitle */}
                 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 rotate-[-90deg] origin-center z-20 text-[6px] font-bold uppercase tracking-[0.4em] text-white/20 whitespace-nowrap pointer-events-none">
                    Architectural Excellence
                 </div>
            </div>

            {/* 2. INTERACTIVE PAGE AREA (Right 60%) */}
            <div className="relative flex-1 h-full bg-white perspective-2000 preserve-3d overflow-visible">
                
                {/* Underlying Next Project (Visible during flip) */}
                {nextProject && (
                    <div className="absolute inset-0 z-0 bg-white flex flex-col overflow-hidden">
                        <div 
                            className="w-full h-[65%] bg-cover bg-center grayscale-[0.3] opacity-40 transition-all duration-700"
                            style={{ backgroundImage: `url(${nextProject.image || coverImage})` }}
                        />
                        <div className="flex-1 p-6 flex flex-col justify-center opacity-20">
                            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-brand-ochre mb-1">Up Next</span>
                            <h2 className="font-display text-xl font-light text-brand-green">{nextProject.name}</h2>
                        </div>
                        {/* Hinge Shadow cast from left side */}
                        <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-black/20 to-transparent" />
                    </div>
                )}

                {/* Current Active Page content */}
                <div className="absolute inset-0 z-10 bg-white flex flex-col overflow-hidden shadow-[inset_15px_0_30px_rgba(0,0,0,0.05)]">
                    <AnimatePresence mode="wait">
                        {!isFlipping && (
                            <motion.div
                                key={`content-${currentIndex}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                                className="flex flex-col h-full"
                            >
                                {/* Project Featured Image (Top 65%) */}
                                <div className="relative w-full h-[65%] overflow-hidden shrink-0">
                                    <motion.div
                                        initial={{ scale: 1.05 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 1.0 }}
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${currentProject.image || coverImage})` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
                                </div>

                                {/* Project Info Detail (Bottom 35%) */}
                                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center gap-3">
                                    <motion.div
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-3"
                                    >
                                        <div className="space-y-1">
                                            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-brand-ochre block">
                                                {currentProject.type} &bull; 0{currentIndex + 1}
                                            </span>
                                            <h2 className="font-display text-xl md:text-2xl font-light text-brand-green leading-tight">
                                                {currentProject.name}
                                            </h2>
                                        </div>

                                        <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-wider text-brand-green/30 border-b border-brand-sage/30 pb-2 w-fit">
                                            <MapPin size={10} className="text-brand-ochre" /> {currentProject.city || 'Chennai'}
                                        </div>

                                        <p className="text-brand-green/60 text-[10px] md:text-[11px] leading-relaxed font-light max-w-xs line-clamp-2">
                                            {currentProject.shortDescription}
                                        </p>

                                        <div className="pt-1">
                                            <motion.button
                                                whileHover={{ x: 5 }}
                                                onClick={handleNext}
                                                className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.1em] text-brand-ochre hover:text-brand-green transition-colors focus:outline-none"
                                            >
                                                Next Project <ChevronRight size={12} />
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Hinge Shadow Overlay (Left Edge of Right Page) */}
                    <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-black/20 to-transparent z-20 pointer-events-none" />
                    
                    {/* Click trigger for the whole page */}
                    {!isFlipping && <div className="absolute inset-0 z-30 cursor-pointer" onClick={handleNext} />}
                </div>

                {/* 3. PHYSICAL FLIPPING PAGE MOCKUP */}
                <AnimatePresence>
                    {isFlipping && (
                        <motion.div
                            key={`flip-${currentIndex}`}
                            initial={{ rotateY: 0, opacity: 1 }}
                            animate={{ rotateY: -180, opacity: [1, 1, 0] }} // Vanishes as it hits the spine
                            transition={{ 
                                rotateY: { duration: 0.6, ease: [0.645, 0.045, 0.355, 1] },
                                opacity: { duration: 0.6, times: [0, 0.85, 1] } 
                            }}
                            className="absolute inset-0 z-50 origin-left preserve-3d pointer-events-none"
                        >
                            {/* Front Side (Showing current project as it flips) */}
                            <div className="absolute inset-0 bg-white backface-hidden shadow-2xl border-l border-brand-sage flex flex-col overflow-hidden">
                                <div 
                                    className="w-full h-[65%] bg-cover bg-center" 
                                    style={{ backgroundImage: `url(${currentProject.image || coverImage})` }} 
                                />
                                <div className="flex-1 p-6 opacity-20 bg-white">
                                    <h2 className="font-display text-xl font-light text-brand-green">{currentProject.name}</h2>
                                </div>
                                {/* Folding Dark Shadow */}
                                <div className="absolute inset-0 bg-black/40" />
                            </div>
                            
                            {/* Back Side (White paper back of the page) */}
                            <div className="absolute inset-0 bg-[#F5F1EB] rotate-y-180 backface-hidden shadow-2xl border-r border-black/5" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* SHARED CONTROLS (Floating Over Overall Container) */}
            <div className="absolute top-6 right-6 z-[100] flex items-center gap-4">
                {/* Progress dot/bar style */}
                <div className="px-3 py-1.5 bg-white/80 backdrop-blur-md rounded-full text-[8px] font-bold tracking-[0.1em] text-brand-green/40 border border-brand-sage/50 uppercase shadow-sm">
                    {currentIndex + 1} / {projects.length}
                </div>
                
                {/* Close Interaction */}
                <button 
                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                    className="w-10 h-10 rounded-full bg-brand-green text-white hover:bg-brand-ochre transition-all flex items-center justify-center shadow-xl group focus:outline-none focus:ring-2 focus:ring-brand-ochre"
                >
                    <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>
            </div>

            {/* Overall Atmospheric Texture */}
            <div className="absolute inset-0 pointer-events-none z-[110] opacity-[0.04] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/paper.png')]" />

            {/* Hold Indicator */}
            <AnimatePresence>
                {isPaused && !isFlipping && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 bg-black/20 backdrop-blur-md rounded-full border border-white/10"
                    >
                        <span className="text-[7px] font-bold uppercase tracking-[0.4em] text-white opacity-60">Holding Page</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SinglePageProjectBook;
