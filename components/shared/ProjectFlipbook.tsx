"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Project } from '@/data/projects';

interface ProjectFlipbookProps {
    projects: Project[];
    isOpen: boolean;
    onClose: () => void;
    initialIndex?: number;
}

/**
 * ProjectFlipbook Component - Realistic 3D Book Mode
 * 
 * Layout:
 * - Two halves (Left & Right)
 * - Spine in the center
 * - Pages flip from right to left, hinged at the center spine.
 * - Flipped pages rest on the left side.
 */
const ProjectFlipbook: React.FC<ProjectFlipbookProps> = ({ 
    projects, 
    isOpen, 
    onClose, 
    initialIndex = 0 
}) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [isFlipping, setIsFlipping] = useState(false);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');

    useEffect(() => {
        if (isOpen) {
            setCurrentIndex(initialIndex);
            setIsFlipping(false);
        }
    }, [isOpen, initialIndex]);

    const handleNext = useCallback(() => {
        if (isFlipping || currentIndex >= projects.length - 1) return;
        setDirection('next');
        setIsFlipping(true);
        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setIsFlipping(false);
        }, 1000);
    }, [currentIndex, isFlipping, projects.length]);

    const handlePrev = useCallback(() => {
        if (isFlipping || currentIndex <= 0) return;
        setDirection('prev');
        setIsFlipping(true);
        setTimeout(() => {
            setCurrentIndex(prev => prev - 1);
            setIsFlipping(false);
        }, 1000);
    }, [currentIndex, isFlipping]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, handleNext, handlePrev]);

    if (!isOpen) return null;

    const currentProject = projects[currentIndex];
    const prevProject = projects[currentIndex - 1];
    const nextProject = projects[currentIndex + 1];

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl"
            >
                {/* Background Grid Pattern */}
                <div
                    className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: '8rem 8rem'
                    }}
                />

                {/* Close Button */}
                <button onClick={onClose} className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]">
                    <X size={32} strokeWidth={1} />
                </button>

                {/* The "Book" Stage */}
                <div className="relative w-full max-w-7xl h-[80vh] flex items-center justify-center px-12 perspective-3000">
                    <div className="relative w-full h-full flex preserve-3d">
                        
                        {/* LEFT PAGE (Static/Standing Cover) */}
                        <div className="relative w-1/2 h-full bg-brand-green/20 overflow-hidden shadow-2xl border-y border-l border-white/5 origin-right">
                            {prevProject ? (
                                <>
                                    <div className="absolute inset-0 bg-cover bg-center brightness-50" style={{ backgroundImage: `url(${prevProject.image})` }} />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/20" />
                                    <div className="absolute inset-0 p-12 flex flex-col justify-end text-white/40">
                                        <span className="text-[10px] uppercase tracking-widest mb-2">Previous Project</span>
                                        <h3 className="font-display text-4xl font-light">{prevProject.name}</h3>
                                    </div>
                                </>
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-brand-green">
                                     <div className="text-white/20 font-display text-8xl font-black rotate-[-90deg] uppercase tracking-[0.5em]">CTI</div>
                                </div>
                            )}
                            {/* Spine Shadow on Left */}
                            <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/60 to-transparent z-10" />
                        </div>

                        {/* RIGHT PAGE (Underlying Next Content) */}
                        <div className="relative w-1/2 h-full bg-brand-green overflow-hidden shadow-2xl border-y border-r border-white/5">
                            {nextProject && !isFlipping ? (
                                <>
                                    <div className="absolute inset-0 bg-cover bg-center opacity-40 grayscale" style={{ backgroundImage: `url(${nextProject.image})` }} />
                                    <div className="absolute inset-0 p-12 flex flex-col justify-center items-center text-center text-white/20">
                                        <h3 className="font-display text-4xl font-light mb-4">{nextProject.name}</h3>
                                        <span className="text-[10px] uppercase tracking-widest">Next Page</span>
                                    </div>
                                </>
                            ) : null}
                            
                            {/* Current Active Project (Visible when not flipping next) */}
                            {!isFlipping && (
                                <div className="absolute inset-0 z-10 bg-brand-green">
                                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${currentProject.image})` }} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
                                    <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-between text-white">
                                        <div className="space-y-4">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-ochre block">Project {currentIndex + 1} &bull; {currentProject.type}</span>
                                            <h2 className="font-display text-4xl md:text-6xl font-light leading-tight">{currentProject.name}</h2>
                                        </div>
                                        <div className="max-w-md space-y-6">
                                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-ochre border-b border-white/10 pb-4 w-fit">
                                                <MapPin size={14} /> {currentProject.city}
                                            </div>
                                            <p className="text-white/70 text-base md:text-lg font-light leading-relaxed">{currentProject.shortDescription}</p>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 z-20 cursor-pointer" onClick={handleNext} />
                                </div>
                            )}

                             {/* Spine Shadow on Right */}
                             <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/60 to-transparent z-10" />
                        </div>

                        {/* FLIPPING PAGE (Animated Center hinge) */}
                        <AnimatePresence mode="wait">
                            {isFlipping && (
                                <motion.div 
                                    key={`flip-${currentIndex}-${direction}`}
                                    initial={{ rotateY: direction === 'next' ? 0 : -180 }}
                                    animate={{ rotateY: direction === 'next' ? -180 : 0 }}
                                    transition={{ duration: 1, ease: [0.645, 0.045, 0.355, 1] }}
                                    className="absolute inset-0 w-1/2 h-full left-1/2 origin-left preserve-3d z-30"
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    {/* Front Side of Flipping Page (Coming from right) */}
                                    <div className="absolute inset-0 bg-brand-green overflow-hidden backface-hidden shadow-2xl">
                                        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${projects[direction === 'next' ? currentIndex : currentIndex - 1].image})` }} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
                                        <div className="absolute inset-0 p-12 text-white/50 bg-black/40" /> {/* Darken during turn */}
                                    </div>

                                    {/* Back Side of Flipping Page (Hidden, revealed as it flips to left) */}
                                    <div className="absolute inset-0 bg-brand-green overflow-hidden shadow-2xl rotate-y-180 backface-hidden">
                                        <div className="absolute inset-0 bg-cover bg-center grayscale" style={{ backgroundImage: `url(${projects[direction === 'next' ? currentIndex : currentIndex - 1].image})` }} />
                                        <div className="absolute inset-0 bg-black/60" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-12 z-[110]">
                        <button onClick={handlePrev} disabled={currentIndex === 0 || isFlipping} className="text-white/30 hover:text-brand-ochre transition-all disabled:opacity-0">
                            <ChevronLeft size={32} strokeWidth={1} />
                        </button>
                        <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/50">{currentIndex + 1} / {projects.length}</div>
                        <button onClick={handleNext} disabled={currentIndex >= projects.length - 1 || isFlipping} className="text-white/30 hover:text-brand-ochre transition-all disabled:opacity-0">
                            <ChevronRight size={32} strokeWidth={1} />
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProjectFlipbook;
