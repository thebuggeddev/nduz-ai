import React from 'react';
import { clsx } from 'clsx';

interface CardWrapperProps {
  children?: React.ReactNode;
  glowPosition?: 'top-right' | 'top-left' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const CardWrapper = ({ 
  children, 
  glowPosition = 'top-right',
  className
}: CardWrapperProps) => {
  
  // Updated gradients to fade to #050505 (background) for a seamless look
  // The glow starts hot (white/peach), goes to brand orange, then fades to background black
  const borderGradients = {
    'top-right': 'bg-gradient-to-bl from-[#FFCBB0] via-[#F95517] via-15% to-[#050505] to-60%',
    'top-left': 'bg-gradient-to-br from-[#FFCBB0] via-[#F95517] via-15% to-[#050505] to-60%',
    'bottom-left': 'bg-gradient-to-tr from-[#FFCBB0] via-[#F95517] via-15% to-[#050505] to-60%',
    'bottom-right': 'bg-gradient-to-tl from-[#FFCBB0] via-[#F95517] via-15% to-[#050505] to-60%',
  };

  // Internal bloom effect to simulate light spilling into the card
  const bloomPositions = {
    'top-right': 'top-0 right-0 bg-[radial-gradient(circle_at_100%_0%,rgba(249,85,23,0.25)_0%,transparent_50%)]',
    'top-left': 'top-0 left-0 bg-[radial-gradient(circle_at_0%_0%,rgba(249,85,23,0.25)_0%,transparent_50%)]',
    'bottom-left': 'bottom-0 left-0 bg-[radial-gradient(circle_at_0%_100%,rgba(249,85,23,0.25)_0%,transparent_50%)]',
    'bottom-right': 'bottom-0 right-0 bg-[radial-gradient(circle_at_100%_100%,rgba(249,85,23,0.25)_0%,transparent_50%)]',
  };

  return (
    <div className={clsx("p-[1px] rounded-[32px] relative group h-full transition-all duration-500", borderGradients[glowPosition], className)}>
      <div className="bg-[#0c0c0c] rounded-[31px] h-full w-full overflow-hidden relative">
        
        {/* Inner Bloom Glow */}
        <div className={clsx("absolute w-[300px] h-[300px] pointer-events-none opacity-80 mix-blend-screen transition-opacity duration-500", bloomPositions[glowPosition])} />

        {/* Subtle noise/gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
        
        {/* Content */}
        <div className="relative z-10 h-full">
            {children}
        </div>
      </div>
    </div>
  );
};