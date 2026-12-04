import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Eye, Globe, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';

const iconMap = {
  Code2: Code2,
  Brain: Brain,
  Eye: Eye,
  Globe: Globe,
  Wrench: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative glitter-light text-[#09070e] overflow-hidden">
      <GlitterField theme="light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="SKILLS"
          theme="light"
          eyebrow="04 &bull; Technical Stack"
          subtitle="Core languages, AI/ML frameworks, computer vision pipelines, and modern web engineering tools."
        />

        {/* Large Stacked Uppercase Skills Editorial Layout */}
        <div className="space-y-10">
          {skillCategories.map((cat, idx) => {
            const IconComponent = iconMap[cat.icon] || Code2;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="border-t border-amber-800/15 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#09070e] text-primary-light flex items-center justify-center shrink-0 border border-amber-500/30 shadow-md">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 font-bold block">
                      0{idx + 1}
                    </span>
                    <h3 className="font-condensed uppercase text-xl font-bold text-[#09070e] tracking-wide">
                      {cat.title}
                    </h3>
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-wrap gap-x-6 gap-y-3 items-baseline">
                  {cat.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: sIdx * 0.04 }}
                      className="group relative inline-flex flex-col"
                    >
                      <span className="font-display uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#09070e] group-hover:text-gradient-jewel transition-all cursor-default leading-none">
                        {skill.name}
                      </span>
                      {skill.desc && (
                        <span className="text-[11px] font-mono text-text-darkMuted mt-1 group-hover:text-pink-700 transition-colors">
                          {skill.desc}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
