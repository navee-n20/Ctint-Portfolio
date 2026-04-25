import React from 'react';
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className, light }: LogoProps) {
  const textColor = light ? 'text-white' : 'text-brand-green';
  const iconColor = light ? 'text-white' : 'text-brand-green';
  const accentColor = 'text-brand-ochre'; // Yellow/Gold color

  return (
    <div className={cn("flex flex-row items-center gap-2.5", className)}>
      {/* Icon */}
      <div className={cn("relative w-auto h-10 md:h-12 flex-shrink-0 flex items-center justify-center", iconColor)}>
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
          {/* C Shape - Forms the left side of the shield */}
          <path 
            d="M 20 20 h 36 v 22 h -18 v 36 h 18 v 29.5 L 20 85 z" 
            fill="currentColor" 
          />
          {/* T Shape - Forms the right side of the shield */}
          <path 
            d="M 64 20 h 18 v 22 h 18 v 18 h -18 v 36.25 L 64 107.5 z" 
            fill="currentColor" 
          />
          {/* Yellow Accent Square */}
          <rect x="86" y="24" width="14" height="14" fill="currentColor" className={accentColor} />
        </svg>
      </div>

      {/* Text column: Concept, Trunk, Interiors */}
      <div className="flex flex-col justify-center select-none">
        <span className={cn("font-display text-[16px] md:text-[18px] font-black tracking-tight leading-[1]", textColor)}>
          Concept
        </span>
        <span className={cn("font-display text-[16px] md:text-[18px] font-black tracking-tight leading-[1]", textColor)}>
          Trunk
        </span>
        {/* INTERIORS text - Right-aligned under Concept Trunk text */}
        <div className="flex justify-end w-full pr-[1px] mt-0.5">
          <span className={cn("font-display text-[6.5px] md:text-[7.5px] font-bold uppercase tracking-[0.3em]", accentColor)}>
            Interiors
          </span>
        </div>
      </div>
    </div>
  );
}
