import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, ChevronRight, Cpu, Github, ArrowUpRight } from 'lucide-react';
import { hackathons } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';

export default function Hackathons() {
  return (
    <section id="hackathons" className="py-24 md:py-32 relative glitter-dark text-white overflow-hidden">
      <GlitterField theme="dark" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="HACKATHONS"
          theme="dark"
          eyebrow="03 &bull; Competitions & Hackathons"
          subtitle="Building applied AI solutions in competitive hackathons, Kaggle challenges, and algorithmic problem solving."
        />

        <div className="space-y-8">
          {hackathons.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="glass-panel p-6 sm:p-9 rounded-card hover:border-secondary/50 transition-all hover:shadow-glow-brand"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-brand p-[1px] shrink-0 shadow-glow-primary">
                    <div className="w-full h-full bg-[#14101d] rounded-[15px] flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-primary-light" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-condensed uppercase text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {item.role}
                      </h3>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-secondary/20 border border-secondary/40 text-secondary-light">
                        {item.badge}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-primary-light mt-1 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-highlight" />
                      <span>{item.company}</span>
                    </div>
                  </div>
                </div>

                {item.period && (
                  <div className="text-xs font-mono font-bold text-text-muted flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-highlight" />
                    <span>{item.period}</span>
                  </div>
                )}
              </div>

              <ul className="space-y-3 mt-5 text-sm sm:text-base text-text-muted">
                {item.highlights.map((point, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-secondary shrink-0 mt-1" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-white border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {item.github && (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-primary/35 hover:border-primary-light text-xs font-mono font-bold uppercase tracking-wider text-primary-light transition-all group"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{item.githubLabel || 'View GitHub'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
