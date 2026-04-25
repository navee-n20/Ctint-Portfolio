"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Project } from '@/data/projects';

interface InlineProjectBookProps {
    projects: Project[];
    onClose: () => void;
}

const InlineProjectBook: React.FC<InlineProjectBookProps> = ({ projects, onClose }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipping, setIsFlipping] = useState(false);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');

    const handleNext = useCallback(() => {
        if (isFlipping || currentIndex >= projects.length - 1) return;
        setDirection('next');
        setIsFlipping(true);
        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setIsFlipping(false);
        }, 800);
    }, [currentIndex, isFlipping, projects.length]);

    const handlePrev = useCallback(() => {
        if (isFlipping || currentIndex <= 0) return;
        setDirection('prev');
        setIsFlipping(true);
        setTimeout(() => {
            setCurrentIndex(prev => prev - 1);
            setIsFlipping(false);
        }, 800);
    }, [currentIndex, isFlipping]);

    const currentProject = projects[currentIndex];

    return (
        <div className="relative w-full h-full bg-[#FEF9F3] shadow-2xl overflow-hidden border border-brand-sage flex perspective-3000">
            {/* Close Button */}
            <button 
                onClick={(e) => { e.stopPropagation(); onClose(); }}
                className="absolute top-4 right-4 text-brand-green/30 hover:text-brand-green transition-colors z-[60]"
            >
                <X size={20} />
            </button>

            {/* LEFT PAGE: Project Image */}
            <div 
                className="relative w-1/2 h-full bg-brand-sage overflow-hidden cursor-pointer group"
                onClick={handlePrev}
            >
                <motion.div 
                    key={`img-${currentIndex}`}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${currentProject.image || "/images/why-cti-industrial.jpg"})` }}
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                
                {/* Previous Indicator */}
                {currentIndex > 0 && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronLeft size={16} className="text-brand-green" />
                    </div>
                )}

                {/* Spine Shadow */}
                <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/20 to-transparent z-10" />
            </div>

            {/* RIGHT PAGE: Content */}
            <div 
                className="relative w-1/2 h-full bg-white p-8 md:p-12 flex flex-col justify-center cursor-pointer group overflow-hidden"
                onClick={handleNext}
            >
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={`content-${currentIndex}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-ochre block">
                                {currentProject.type} &bull; {currentIndex + 1} / {projects.length}
                            </span>
                            <h2 className="font-display text-2xl md:text-4xl font-light text-brand-green leading-tight">
                                {currentProject.name}
                            </h2>
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-green/40 border-b border-brand-sage pb-4 w-fit">
                            <MapPin size={12} className="text-brand-ochre" /> {currentProject.city}
                        </div>

                        <p className="text-brand-green/60 text-sm md:text-base leading-relaxed font-light">
                            {currentProject.shortDescription}
                        </p>
                    </motion.div>
                </AnimatePresence>

                {/* Next Indicator */}
                {currentIndex < projects.length - 1 && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-sage/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight size={16} className="text-brand-green" />
                    </div>
                )}

                {/* Spine Shadow on Right */}
                <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/10 to-transparent z-10" />
            </div>

            {/* FLIP ANIMATION OVERLAY */}
            <AnimatePresence>
                {isFlipping && (
                    <motion.div 
                        initial={{ rotateY: direction === 'next' ? 0 : -180 }}
                        animate={{ rotateY: direction === 'next' ? -180 : 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute top-0 bottom-0 left-1/2 w-1/2 origin-left z-[50] preserve-3d pointer-events-none"
                    >
                        {/* Front of flipped page */}
                        <div className="absolute inset-0 bg-white backface-hidden shadow-2xl border-l border-brand-sage flex flex-col p-12 justify-center">
                            <div className="opacity-20 translate-x-[-20px] transition-transform duration-800">
                                <h2 className="font-display text-4xl font-light text-brand-green">{projects[currentIndex].name}</h2>
                            </div>
                        </div>
                        {/* Back of flipped page */}
                        <div className="absolute inset-0 bg-brand-sage rotate-y-180 backface-hidden shadow-2xl overflow-hidden">
                             <div 
                                className="absolute inset-0 bg-cover bg-center brightness-75" 
                                style={{ backgroundImage: `url(${projects[direction === 'next' ? currentIndex : currentIndex - 1].image})` }} 
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Centered Spine Line */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-black/5 z-20" />
        </div>
    );
};

export default InlineProjectBook;
