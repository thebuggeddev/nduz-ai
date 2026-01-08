import React from "react";
import { Button } from "./ui/Button";
import { Sparkles, Layers, Zap, Trophy } from "lucide-react";
import { CardWrapper } from "./ui/CardWrapper";
import { motion } from "framer-motion";

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  glowPosition,
}: {
  icon: any;
  title: string;
  description: string;
  glowPosition: "top-right" | "top-left" | "bottom-left" | "bottom-right";
}) => (
  <CardWrapper glowPosition={glowPosition} className="w-[320px]">
    <div className="p-10 h-full flex flex-col min-h-[300px]">
      <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-colors">
        <Icon
          size={28}
          className="text-white group-hover:text-brand-orange transition-colors"
        />
      </div>
      <h3 className="text-white text-xl font-semibold mb-4">{title}</h3>
      <p className="text-brand-muted text-sm leading-relaxed">{description}</p>
    </div>
  </CardWrapper>
);

const WhyChoose = () => {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-6">
        {/* Set max-w to 1200px to standardize alignment */}
        <div className="flex lg:flex-row flex-col gap-20 items-center max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.1]">
              Why Choose Our
              <br />
              AI Solution?
            </h2>
            <div className="space-y-6 text-brand-muted text-sm md:text-base leading-relaxed max-w-md">
              <p>
                Our AI technology is designed to deliver unparalleled accuracy,
                efficiency, and innovation. Our AI technology is designed to
                deliver unparalleled accuracy, efficiency, and innovation.
              </p>
              <p>
                Our AI technology is designed to deliver unparalleled accuracy,
                efficiency, and innovation.
              </p>
            </div>
            <Button
              variant="outline"
              className="rounded-full px-8 py-6 text-sm border-white/20"
            >
              Sign Up Now
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <FeatureCard
                icon={Sparkles}
                title="AI Models"
                description="Stay on top of every transaction with our real-time tracking feature. Instantly record your expenses and watch as they update across all your devices, giving you a live overview of your spending."
                glowPosition="top-right"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FeatureCard
                icon={Layers}
                title="Seamless Integration"
                description="Stay on top of every transaction with our real-time tracking feature. Instantly record your expenses and watch as they update across all your devices, giving you a live overview of your spending."
                glowPosition="bottom-left"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <FeatureCard
                icon={Zap}
                title="Continuous Learning"
                description="Stay on top of every transaction with our real-time tracking feature. Instantly record your expenses and watch as they update across all your devices, giving you a live overview of your spending."
                glowPosition="top-right"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <FeatureCard
                icon={Trophy}
                title="Proven Results"
                description="Stay on top of every transaction with our real-time tracking feature. Instantly record your expenses and watch as they update across all your devices, giving you a live overview of your spending."
                glowPosition="bottom-left"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
