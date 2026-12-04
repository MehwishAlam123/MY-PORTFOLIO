import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Cpu,
  Terminal,
  LineChart,
  GitBranch,
  CheckCircle2,
  MapPin,
  University,
  Github,
  Linkedin,
  Code,
  Award,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import GlitterField from './GlitterField';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative glitter-light text-[#09070e] overflow-hidden">
      <GlitterField theme="light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Floating AI / ML / Code Decorative Icons Around Heading */}
        <div className="relative mb-14 md:mb-20">
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-6, 4, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -top-6 right-12 md:right-32 w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-pink-100 border border-amber-500/30 items-center justify-center shadow-lg text-amber-700"
            aria-hidden="true"
          >
            <Brain className="w-7 h-7" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0], rotate: [8, -4, 8] }}
            transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:flex absolute top-14 right-4 lg:right-8 w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-violet-100 border border-pink-500/30 items-center justify-center shadow-lg text-pink-700"
            aria-hidden="true"
          >
            <Cpu className="w-6 h-6" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex absolute -bottom-4 right-56 w-12 h-12 rounded-xl bg-[#09070e] text-primary-light items-center justify-center shadow-xl border border-amber-400/40"
            aria-hidden="true"
          >
            <Terminal className="w-5 h-5" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0], rotate: [-4, 6, -4] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex absolute top-2 right-[22rem] w-11 h-11 rounded-full bg-white border border-amber-500/30 items-center justify-center shadow-md text-violet-700"
            aria-hidden="true"
          >
            <LineChart className="w-5 h-5" />
          </motion.div>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fff5eb] border border-amber-700/20 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-amber-800 mb-4 shadow-sm"
          >
            <GitBranch className="w-3.5 h-3.5 text-pink-600" />
            <span>00 &bull; Who I Am</span>
          </motion.div>

          {/* Huge Condensed Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display uppercase text-[3.75rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8.5rem] leading-[0.88] tracking-tight text-[#09070e]"
          >
            ABOUT <span className="text-gradient-jewel">ME</span>
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 light-panel rounded-card p-6 sm:p-9 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-xs font-mono font-semibold text-[#09070e] border border-amber-600/25 shadow-sm">
              <University className="w-3.5 h-3.5 text-amber-600" />
              <span>RAIT Nerul, DY Patil University &bull; Batch 2029</span>
            </div>

            <h3 className="font-condensed uppercase text-2xl sm:text-3xl font-bold text-[#09070e] leading-tight tracking-tight">
              Transforming complex algorithms into reliable, human-centric software
            </h3>

            {personalInfo.aboutPitch.map((para, idx) => (
              <p key={idx} className="text-text-darkMuted text-sm sm:text-base leading-relaxed">
                {para}
              </p>
            ))}

            {/* Quick Meta & Attached Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-6 border-t border-amber-800/15">
              <div>
                <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                  Location
                </span>
                <span className="text-xs font-semibold text-[#09070e] flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-pink-600" /> Navi Mumbai
                </span>
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                  Degree
                </span>
                <span className="text-xs font-semibold text-[#09070e] flex items-center gap-1 mt-1">
                  <Award className="w-3.5 h-3.5 text-amber-600" /> B.Tech AI/ML
                </span>
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                  LeetCode
                </span>
                <a
                  href={personalInfo.socials.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-800 hover:text-pink-600 transition-colors flex items-center gap-1 mt-1"
                >
                  <Code className="w-3.5 h-3.5" /> 30+ Solved
                </a>
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                  GitHub
                </span>
                <a
                  href={personalInfo.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-800 hover:text-pink-600 transition-colors flex items-center gap-1 mt-1"
                >
                  <Github className="w-3.5 h-3.5" /> MehwishAlam123
                </a>
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                  LinkedIn
                </span>
                <a
                  href={personalInfo.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-800 hover:text-pink-600 transition-colors flex items-center gap-1 mt-1"
                >
                  <Linkedin className="w-3.5 h-3.5" /> Connect
                </a>
              </div>
            </div>
          </motion.div>

          {/* Core Strengths (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {personalInfo.strengths.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="light-panel p-5 sm:p-6 rounded-card relative overflow-hidden group transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#09070e] text-primary-light shrink-0 mt-0.5 group-hover:bg-gradient-brand group-hover:text-white transition-all shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-condensed uppercase text-base font-bold tracking-wide text-[#09070e] group-hover:text-pink-700 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-text-darkMuted mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
