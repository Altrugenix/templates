"use client";

import { motion } from "framer-motion";

const skills = [
  { icon: "javascript", label: "Next.js & React" },
  { icon: "data_object", label: "TypeScript" },
  { icon: "css", label: "Tailwind CSS" },
  { icon: "cloud", label: "Cloudflare Workers" },
  { icon: "design_services", label: "Figma & UX Research" },
  { icon: "api", label: "Node.js / Bun" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function SkillsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3"
          >
            <h2 className="font-headline text-4xl font-bold tracking-tight mb-6">The Technical Toolkit</h2>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              I leverage modern frameworks to build systems that are resilient, scalable, and delightful to use. My focus is on the bridge between pixel-perfect design and clean code.
            </p>
            <div className="flex items-center gap-4 text-secondary font-bold">
              <span className="material-symbols-outlined">terminal</span>
              <span>Engineering Excellence</span>
            </div>
          </motion.div>
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="md:w-2/3 grid grid-cols-2 lg:grid-cols-3 gap-4 w-full"
          >
            {skills.map((skill, idx) => (
              <motion.div 
                key={idx}
                variants={item}
                whileHover={{ y: -5, backgroundColor: "rgb(236, 238, 240)" }}
                className="p-6 bg-surface-container-low rounded-xl flex flex-col gap-4 transition-colors group cursor-default"
              >
                <span className="material-symbols-outlined text-secondary transition-transform group-hover:scale-110">
                  {skill.icon}
                </span>
                <span className="font-bold">{skill.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
