"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-block font-label text-secondary font-semibold tracking-wider uppercase text-xs mb-4 px-3 py-1 bg-secondary-container/30 rounded-full"
          >
            Available for freelance
          </motion.span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-8">
            Alchie Tagudin: The <span className="text-secondary">Code-Slinging</span> Creative with a <span className="italic font-light">Curious Core</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed mb-10">
            Crafting digital experiences where logic meets artistry. I specialize in building high-performance frontend systems that feel as good as they look.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects" 
              className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold flex items-center gap-2 group transition-all"
            >
              View Selected Works
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact" 
              className="border border-outline-variant px-8 py-4 rounded-lg font-bold hover:bg-surface-container-low transition-colors"
            >
              Let&apos;s Connect
            </motion.a>
          </div>
        </motion.div>
      </div>
      
      {/* Asymmetric Decorative Element */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-1/3 aspect-square bg-tertiary-fixed/40 blur-[120px] rounded-full hidden lg:block" 
      />
    </section>
  );
}
