import React from 'react';
import { Button } from './ui/Button';
import { Logo } from './Icons';

const Navbar = () => {
  return (
    <div className="fixed top-8 left-0 right-0 z-50 px-4 flex justify-center">
      {/* 
        Navbar Container:
        - Rounded-full for pill shape
        - Dark background with blur
        - Subtle top border highlight via inset shadow simulation or border
      */}
      <header className="w-full max-w-[1150px] bg-[#0F0F0F]/80 backdrop-blur-2xl border border-white/[0.06] rounded-full py-2 pl-4 md:pl-6 pr-2 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
        
        {/* Subtle top gloss effect */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-50 pointer-events-none" />

        {/* Left: Logo - Responsive width */}
        <div className="flex items-center gap-2 md:gap-3 w-auto md:w-[200px] pl-2 shrink-0">
          <Logo className="w-5 h-5 text-[#F95517]" />
          <span className="text-white font-medium text-lg tracking-tight">NduzAI</span>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-8 lg:gap-10">
          {['Home', 'Market', 'Features', 'Pricing', 'Support'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[15px] text-[#999] hover:text-white transition-colors font-medium tracking-wide"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right: CTA Button - Responsive width */}
        <div className="flex justify-end w-auto md:w-[200px] shrink-0">
          <Button 
            className="bg-[#F95517] hover:bg-[#FF6611] text-white border-none shadow-none rounded-full px-6 md:px-8 h-[46px] text-sm md:text-[15px] font-medium transition-transform active:scale-95"
          >
            Sign Up Now
          </Button>
        </div>
      </header>
    </div>
  );
};

export default Navbar;