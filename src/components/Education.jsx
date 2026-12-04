import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { educations } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 relative glitter-dark text-white overflow-hidden">
      <GlitterField theme="dark" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="EDUCATION"
          theme="dark"
          eyebrow="05 &bull; Academic Trajectory"
          subtitle="Academic qualifications and university specialization in Artificial Intelligence & Machine Learning."
        />

        {/* Vertical Timeline */}
        <div className="max-w-4xl relative border-l-2 border-white/15 ml-3 sm:ml-6 space-y-8">
          {educations.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-7 sm:pl-10 group"
            >
              {/* Marker Icon */}
              <div className="absolute -left-[15px] top-2 w-7 h-7 rounded-full bg-[#09070e] border-2 border-primary group-hover:border-secondary flex items-center justify-center transition-colors">
                <GraduationCap className="w-3.5 h-3.5 text-primary-light" />
              </div>

              {/* Card */}
              <div className="glass-panel p-6 sm:p-7 rounded-card hover:border-primary/50 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold px-3 py-0.5 rounded-full bg-primary/20 text-primary-light border border-primary/40">
                      {edu.period}
                    </span>
                    {edu.cgpa && (
                      <span className="text-xs font-mono font-bold px-3 py-0.5 rounded-full bg-secondary/20 text-secondary-light border border-secondary/40">
                        {edu.cgpa}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-text-muted flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-highlight" />
                    <span>{edu.location}</span>
                  </span>
                </div>

                <h3 className="font-condensed uppercase text-xl sm:text-2xl font-bold text-white mt-1 tracking-wide">
                  {edu.degree}
                </h3>
                <h4 className="text-sm font-semibold text-primary-light mt-0.5">
                  {edu.institution}
                </h4>
                <p className="text-xs sm:text-sm text-text-muted mt-3 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
