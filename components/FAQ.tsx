import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

const faqs = [
  { id: 1, q: "What is this AI platform used for?", a: "Our AI platform is designed to automate content creation, optimize SEO, and improve workflow efficiency for businesses of all sizes." },
  { id: 2, q: "Do I need technical skills to use this AI?", a: "No, our platform is user-friendly and designed for everyone. You don't need any coding or technical skills to get started." },
  { id: 3, q: "Can I integrate this AI with my existing tools?", a: "Yes, we offer seamless integration with popular tools and provide a robust API for custom integrations." },
  { id: 4, q: "Is there a free trial available?", a: "Yes, we offer a 14-day free trial with full access to all features so you can experience the power of our AI." },
  { id: 5, q: "What support options do you offer?", a: "We provide 24/7 customer support via chat and email, along with comprehensive documentation and video tutorials." }
];

interface FAQItemProps {
  item: { id: number; q: string; a: string };
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ item, isOpen, onClick }) => {
  return (
    // Applied border logic to the parent wrapper instead of absolute overlay to ensure visibility
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={clsx(
        "relative group mb-5 p-[1px] rounded-[25px] transition-all duration-500",
        isOpen 
            ? "bg-gradient-to-r from-[#F95517] via-[#F95517]/40 to-[#F95517]/10" 
            : "bg-gradient-to-r from-[#F95517] via-[#F95517]/10 to-white/5" 
      )}
    >
      {/* Content Container */}
      <div className="relative bg-[#080808] rounded-[25px] overflow-hidden h-full transition-colors duration-500">
        
        {/* Inner Left Glow to reinforce the left-side lighting effect */}
        <div className={clsx(
           "absolute top-0 left-0 bottom-0 w-[150px] bg-gradient-to-r from-[#F95517]/10 to-transparent pointer-events-none transition-opacity duration-500",
           isOpen ? "opacity-100" : "opacity-30 group-hover:opacity-60"
        )} />

        <button 
          className="w-full flex items-center justify-between p-6 pl-10 pr-10 md:py-8 text-left focus:outline-none relative z-10"
          onClick={onClick}
        >
          <div className="flex items-center gap-8 md:gap-12 w-full">
            <span className={clsx(
                "text-sm md:text-base font-normal tracking-widest transition-colors duration-300 w-6",
                isOpen ? "text-white" : "text-white/60 group-hover:text-white/80"
            )}>
              0{item.id}
            </span>
            <span className={clsx(
              "text-base md:text-lg font-normal tracking-wide transition-colors duration-300 flex-1", 
              isOpen ? "text-white" : "text-gray-300 group-hover:text-white"
            )}>
              {item.q}
            </span>
          </div>
          <span className={clsx(
            "shrink-0 ml-4 transition-colors duration-300", 
            isOpen ? "text-white" : "text-white/70 group-hover:text-white"
          )}>
            {isOpen ? <Minus size={22} strokeWidth={1} /> : <Plus size={22} strokeWidth={1} />}
          </span>
        </button>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            >
              <div className="px-10 pb-8 pl-[5rem] md:pl-[6.5rem] text-gray-400 text-base leading-relaxed font-light max-w-4xl relative z-10">
                {item.a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="py-32 bg-black relative overflow-hidden">
        
      {/* Main Container */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Heading */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-[3.25rem] font-medium text-white tracking-tight leading-[1.2]">
            Frequently Asked Questions<br />
            (FAQ)
          </h2>
        </motion.div>
        
        {/* FAQ List - Set max-w to 1200px to standardize alignment */}
        <div className="max-w-[1200px] mx-auto flex flex-col gap-5">
          {faqs.map((item) => (
            <FAQItem 
              key={item.id} 
              item={item} 
              isOpen={openId === item.id} 
              onClick={() => setOpenId(openId === item.id ? null : item.id)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;