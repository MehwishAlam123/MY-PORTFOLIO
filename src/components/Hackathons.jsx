import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, ChevronRight, Cpu } from 'lucide-react';
import { hackathons } from '../data/portfolioData';

export default function Hackathons() {
  return (
    <section id="hackathons" className="py-20 relative bg-[#09091A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary-light uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-highlight" />
            <span>Competitions &amp; Hackathons</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
            Hackathons &amp; <span className="text-gradient">Competitions</span>
          </h2>
          <p className="text-text-muted mt-3 text-base">
            Building applied AI solutions in competitive hackathons, Kaggle challenges, and algorithmic problem solving.
          </p>
        </div>

        {/* Hackathon Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {hackathons.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 sm:p-8 rounded-card hover:border-primary/40 transition-all hover:shadow-glow-primary"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-brand p-[1px] shrink-0 shadow-glow-primary">
                    <div className="w-full h-full bg-[#14142E] rounded-[11px] flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-highlight" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-heading font-bold text-white">
                        {item.role}
                      </h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-highlight">
                        {item.badge}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-primary-light mt-1 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-secondary" />
                      <span>{item.company}</span>
                    </div>
                  </div>
                </div>

                {item.period && (
                  <div className="text-xs font-mono font-semibold text-text-muted flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-highlight" />
                    <span>{item.period}</span>
                  </div>
                )}
              </div>

              {/* Highlights */}
              <ul className="space-y-3 mt-5 text-sm text-text-muted">
                {item.highlights.map((point, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Pills */}
              <div className="flex flex-wrap gap-2 pt-5 mt-6 border-t border-white/5">
                {item.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs px-2.5 py-1 rounded-md bg-surface text-text-muted font-medium border border-white/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
