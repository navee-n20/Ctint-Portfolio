"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Total animation time is roughly 2.5s to 3s. We unmount after 2.8s
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  // Framer Motion Variants
  const containerVariants: Variants = {
    hidden: { opacity: 1 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.15, // slight stagger between pieces
        delayChildren: 0.2
      }
    },
    exit: { 
      opacity: 0, 
      transition: { duration: 0.6, ease: "easeInOut" as const } 
    }
  };

  const itemVariants: Variants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring",
        stiffness: 120, // determines bounce speed
        damping: 12,    // determines bounce bounciness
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
        ease: "easeOut" as const,
        delay: 1.0 // Text appears after pieces drop
      } 
    }
  };

  // Grouped glow scale animation
  const assembleVariants: Variants = {
    hidden: { scale: 1, filter: "drop-shadow(0px 0px 0px rgba(0,0,0,0))" },
    visible: { 
      scale: 1.05, 
      filter: "drop-shadow(0px 0px 15px rgba(0,0,0,0.15))",
      transition: { 
        duration: 0.8, 
        ease: "easeInOut" as const,
        delay: 1.4 // Occurs after everything is assembled
      } 
    }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[9999] bg-[#FCFAF8] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "6rem 6rem", // Creates the large cube look
          }}
        >
          <motion.div variants={assembleVariants} className="flex flex-row items-center gap-4 md:gap-6 scale-150 md:scale-[2]">
            {/* Logo Icon Container */}
            <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
              <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full drop-shadow-lg">
                <motion.g variants={itemVariants}>
                  {/* C Shape */}
                  <path 
                    d="M 20 20 h 36 v 22 h -18 v 36 h 18 v 29.5 L 20 85 z" 
                    fill="black" 
                  />
                </motion.g>

                <motion.g variants={itemVariants}>
                  {/* T Shape */}
                  <path 
                    d="M 64 20 h 18 v 22 h 18 v 18 h -18 v 36.25 L 64 107.5 z" 
                    fill="black" 
                  />
                </motion.g>

                <motion.g variants={itemVariants}>
                  {/* Yellow Accent Square */}
                  <rect x="86" y="24" width="14" height="14" fill="#d4a017" />
                </motion.g>
              </svg>
            </div>

            {/* Logo Text */}
            <motion.div variants={textVariants} className="flex flex-col justify-center select-none pt-1">
              <span className="font-display text-[22px] md:text-[28px] font-black tracking-tight leading-[1] text-black">
                Concept
              </span>
              <span className="font-display text-[22px] md:text-[28px] font-black tracking-tight leading-[1] text-black">
                Trunk
              </span>
              <div className="flex justify-end w-full pr-[1px] mt-1 text-[#d4a017]">
                <span className="font-display text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] ">
                  Interiors
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
