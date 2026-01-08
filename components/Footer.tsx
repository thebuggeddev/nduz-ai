import React from 'react';
import { Logo } from './Icons';
import { Twitter, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 py-16 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16"
        >
          <motion.div variants={item} className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Logo className="w-6 h-6 text-white" />
              <span className="text-white font-bold tracking-tight">NduzAI</span>
            </div>
            <p className="text-brand-muted text-xs leading-relaxed max-w-xs mb-8">
              Your thoughts into polished, professional text with intelligent suggestions for grammar, style, and tone. Unlock your full writing potential today!
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-brand-muted hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-brand-muted hover:text-white transition-colors">
                 <Instagram size={20} />
              </a>
              <a href="#" className="text-brand-muted hover:text-white transition-colors">
                 <Youtube size={20} />
              </a>
            </div>
          </motion.div>
          
          <motion.div variants={item}>
            <h4 className="text-white font-semibold mb-6 text-sm">Product</h4>
            <ul className="space-y-4 text-xs text-brand-muted">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Updates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </motion.div>

          <motion.div variants={item}>
            <h4 className="text-white font-semibold mb-6 text-sm">Company</h4>
            <ul className="space-y-4 text-xs text-brand-muted">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          <motion.div variants={item}>
            <h4 className="text-white font-semibold mb-6 text-sm">Resources</h4>
            <ul className="space-y-4 text-xs text-brand-muted">
              <li><a href="#" className="hover:text-white transition-colors">Examples</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Docs</a></li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;