import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative glitter-light text-[#09070e] overflow-hidden">
      <GlitterField theme="light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="EXPERIENCE"
          theme="light"
          eyebrow="02 &bull; Practical Exposure"
          subtitle="Internships in data analytics, AI web development, and hands-on industry exposure."
        />

        {/* Editorial Timeline */}
        <div className="relative border-l-2 border-amber-700/25 ml-3 md:ml-36 space-y-10">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative pl-7 md:pl-10 group"
            >
              <div className="absolute -left-[17px] top-2 w-8 h-8 rounded-full bg-white border-2 border-amber-600 group-hover:border-pink-600 flex items-center justify-center shadow-md transition-colors">
                <Briefcase className="w-3.5 h-3.5 text-amber-700 group-hover:text-pink-600 transition-colors" />
              </div>

              <div className="hidden md:block absolute -left-40 top-2.5 text-right w-32">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-text-darkMuted group-hover:text-amber-800 transition-colors">
                  {exp.period}
                </span>
              </div>

              <div className="light-panel p-6 sm:p-8 rounded-card transition-all">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-condensed uppercase text-2xl sm:text-3xl font-bold text-[#09070e] tracking-tight">
                        {exp.role}
                      </h3>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-brand text-white shadow-sm">
                        {exp.badge}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-amber-800 mt-1">
                      {exp.company}{exp.location ? ` • ${exp.location}` : ''}
                    </div>
                  </div>

                  <div className="md:hidden text-xs font-mono font-bold text-text-darkMuted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 mt-4 text-sm text-text-darkMuted">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <ChevronRight className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-amber-800/15">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-xs px-3 py-1 rounded-full bg-white text-[#09070e] font-mono font-medium border border-amber-700/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
