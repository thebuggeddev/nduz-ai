import React, { useState } from 'react';
import { Button } from './ui/Button';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const featuresList = [
  "Keyword optimization",
  "Automated meta tags",
  "SEO monitoring",
  "Monthly reports",
  "Content suggestions",
  "Link optimization",
  "Multi-user access",
  "API Integration"
];

const PricingCard = ({ 
  title, 
  price, 
  isPro = false,
  availableFeatures 
}: { 
  title: string, 
  price: number, 
  isPro?: boolean,
  availableFeatures: number 
}) => {
  return (
    <div className={clsx(
      "rounded-3xl p-8 flex flex-col h-full transition-all duration-300 relative overflow-hidden",
      isPro 
        ? "bg-[#0c0c0c] border border-white/5" 
        : "bg-[#050505] border border-white/5 hover:border-white/10"
    )}>
      
      {/* Internal Red Glow for Pro Card */}
      {isPro && (
        <div className="absolute inset-0 bg-gradient-to-t from-[#F95517]/20 via-transparent to-transparent pointer-events-none" />
      )}

      <div className="relative z-10 flex flex-col h-full">
          <div className="mb-6">
            <h3 className="text-white font-medium text-xl mb-4">{title}</h3>
            <div className="flex items-baseline gap-1 h-10">
              <span className="text-3xl font-medium text-gray-400 self-end mb-1">$</span>
              
              {/* Animated Price Number */}
              <AnimatePresence mode="popLayout">
                <motion.span 
                  key={price}
                  initial={{ y: 20, opacity: 0, filter: "blur(5px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -20, opacity: 0, filter: "blur(5px)" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-4xl font-medium text-white"
                >
                  {price}
                </motion.span>
              </AnimatePresence>
              
              <span className="text-gray-500 text-sm self-end mb-1 ml-1">/mo</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-white/5 mb-8" />

          <div className="flex-1 space-y-5 mb-10">
            {featuresList.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className={clsx(
                  "shrink-0",
                  idx < availableFeatures ? "text-white" : "text-white/20"
                )}>
                  {/* Using a simpler checkmark for this design */}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className={clsx(
                  "text-sm font-light",
                  idx < availableFeatures ? "text-gray-300" : "text-gray-600"
                )}>{feature}</span>
              </div>
            ))}
          </div>

          <Button 
            variant={isPro ? 'primary' : 'outline'} 
            className={clsx(
              "w-full rounded-xl py-6 text-sm font-medium border-none shadow-none", 
              isPro 
                ? "bg-[#F95517] hover:bg-[#ff6a33] text-white" 
                : "bg-white/[0.03] text-gray-300 hover:bg-white/[0.08]"
            )}
          >
            Get Started
          </Button>
      </div>
    </div>
  );
};

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    { title: "Pricing", monthly: 29, yearly: 19, availableFeatures: 4 },
    { title: "Pro", monthly: 79, yearly: 49, isPro: true, availableFeatures: 6 },
    { title: "Business", monthly: 149, yearly: 99, availableFeatures: 8 }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-medium text-white tracking-tight">
            Choose your plan
          </h2>
          <p className="text-gray-500 text-sm font-light">
            14 days unlimited free trial. No contract or credit card required.
          </p>
          
          <div className="flex items-center justify-center gap-4 mt-8 pt-4">
            <span 
              className={clsx("text-sm font-medium cursor-pointer transition-colors", !isYearly ? "text-white" : "text-gray-500")} 
              onClick={() => setIsYearly(false)}
            >
              Monthly
            </span>
            
            {/* Toggle Switch */}
            <div 
              className="w-12 h-6 rounded-full p-1 cursor-pointer relative border border-white/20 bg-transparent transition-colors hover:border-white/40"
              onClick={() => setIsYearly(!isYearly)}
            >
              <div className={clsx(
                "w-4 h-4 rounded-full transition-all duration-300 absolute top-0.5 shadow-sm",
                isYearly ? "left-[1.6rem] bg-white" : "left-1 bg-brand-orange"
              )} />
            </div>
            
            <span 
              className={clsx("text-sm font-medium cursor-pointer flex items-center gap-2 transition-colors", isYearly ? "text-white" : "text-gray-500")} 
              onClick={() => setIsYearly(true)}
            >
              Yearly <span className="text-[10px] font-bold text-[#050505] bg-white/10 text-white border border-white/20 px-1.5 py-0.5 rounded-md">35% OFF</span>
            </span>
          </div>
        </motion.div>

        {/* Set max-w to 1200px to standardize alignment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1200px] mx-auto items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <PricingCard 
                title={plan.title} 
                price={isYearly ? plan.yearly : plan.monthly} 
                isPro={plan.isPro}
                availableFeatures={plan.availableFeatures} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;