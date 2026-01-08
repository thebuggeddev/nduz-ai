import React from 'react';
import { Button } from './ui/Button';
import { motion } from 'framer-motion';

// Four-pointed star component for the background
const Star = ({ className, size = 24 }: { className?: string; size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="white" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
  </svg>
);

// Curved grid lines background component
const CurvedGrid = () => (
  <svg 
    className="absolute inset-0 w-full h-full pointer-events-none opacity-20" 
    viewBox="0 0 1440 900" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    {/* Horizontal Curves */}
    <path d="M-100 200 Q 720 500 1540 200" stroke="white" strokeWidth="0.5" strokeOpacity="0.3" />
    <path d="M-100 400 Q 720 700 1540 400" stroke="white" strokeWidth="0.5" strokeOpacity="0.2" />
    <path d="M-100 600 Q 720 900 1540 600" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
    
    {/* Vertical Curves / Latitude lines effect */}
    <path d="M200 -100 Q 400 450 200 1000" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
    <path d="M400 -100 Q 550 450 400 1000" stroke="white" strokeWidth="0.5" strokeOpacity="0.15" />
    <path d="M1240 -100 Q 1040 450 1240 1000" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
    <path d="M1040 -100 Q 890 450 1040 1000" stroke="white" strokeWidth="0.5" strokeOpacity="0.15" />
    
    {/* Center subtle curve */}
    <path d="M720 -100 L 720 1000" stroke="white" strokeWidth="0.5" strokeOpacity="0.05" />
  </svg>
);

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] pt-40 pb-24 overflow-hidden flex flex-col justify-center items-center">
        
        {/* --- Background Elements --- */}
        
        {/* Dark base */}
        <div className="absolute inset-0 bg-[#050505]"></div>
        
        {/* Red/Orange Glows (Ambient) */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.08 }}
            transition={{ duration: 1.5 }}
            className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#F95517] blur-[120px] rounded-full pointer-events-none mix-blend-screen" 
        />
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#F95517] blur-[100px] rounded-full pointer-events-none mix-blend-screen" 
        />
        
        {/* Curved Grid Lines */}
        <CurvedGrid />
        
        {/* Dotted Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.07] pointer-events-none"></div>

        {/* Stars */}
        <Star className="absolute top-[25%] left-[10%] opacity-60 animate-pulse" size={20} />
        <Star className="absolute top-[15%] right-[20%] opacity-40" size={12} />
        <Star className="absolute bottom-[30%] left-[15%] opacity-30" size={16} />
        <Star className="absolute bottom-[20%] right-[10%] opacity-50 animate-pulse delay-700" size={24} />
        <Star className="absolute top-[40%] left-[5%] opacity-20" size={10} />
        <Star className="absolute top-[60%] right-[25%] opacity-20" size={14} />


        {/* --- Content --- */}
        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
            
            {/* Badge */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-10 inline-flex items-center p-1 pr-4 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm"
            >
                <span className="bg-white text-black text-[10px] font-bold px-2.5 py-1 rounded-full mr-3 tracking-wide">
                    75% SAVE
                </span>
                <span className="text-gray-400 text-xs tracking-wide">
                    For the Black Friday weekend
                </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium text-white tracking-tight leading-[1.05] mb-8"
            >
                Revolutionizing AI for<br />
                <span className="text-white">Smarter Solutions</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
            >
                Empower your business with cutting-edge artificial intelligence that automates, analyzes, and accelerates growth.
            </motion.p>

            {/* Input Form */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-[500px] mx-auto mb-6"
            >
                <div className="relative w-full flex items-center bg-[#1A1A1A] rounded-full p-1.5 border border-white/5 shadow-2xl">
                    <input 
                        type="email" 
                        placeholder="Enter email" 
                        className="flex-1 bg-transparent border-none outline-none px-6 text-white placeholder-gray-500 text-base h-12"
                    />
                    <Button className="bg-[#F95517] hover:bg-[#ff6a33] text-white px-8 h-12 rounded-full font-medium text-sm transition-transform active:scale-95 shadow-none border-none">
                        Sign Up Now
                    </Button>
                </div>
            </motion.div>
            
            {/* Footer Note */}
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-gray-600 text-xs"
            >
                We care about your data in our <a href="#" className="underline decoration-gray-600 underline-offset-2 hover:text-gray-400 transition-colors">privacy policy</a>.
            </motion.p>
        </div>
    </section>
  );
};

export default Hero;