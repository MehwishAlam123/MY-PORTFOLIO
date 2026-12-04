import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FileText, Send, Volume2, Sparkles, Github, Linkedin, Code, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import GlitterField from './GlitterField';

export default function Hero({ onMeetAI }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax offsets for avatar and shiny metallic orbs
  const orbGoldY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const orbRoseY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const orbDiamondY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen glitter-dark text-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden flex flex-col justify-between"
    >
      {/* Twinkling Starlight Glitter Field */}
      <GlitterField theme="dark" />

      {/* Champagne Gold & Rose Quartz Ambient Aura */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-gradient-glow pointer-events-none opacity-75 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full relative z-10 flex-1 flex flex-col justify-center">
        {/* Top Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-6 md:mb-8"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-primary/30 text-[11px] font-mono uppercase tracking-[0.16em] text-primary-light shadow-glow-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
            </span>
            <span>{personalInfo.availability}</span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-text-muted">
            <a
              href={personalInfo.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-primary/25 hover:border-primary-light text-white transition-all"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5 text-primary-light" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-secondary/30 hover:border-secondary-light text-white transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5 text-secondary-light" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-highlight/30 hover:border-highlight-light text-white transition-all"
              aria-label="LeetCode Profile"
            >
              <Code className="w-3.5 h-3.5 text-highlight" />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>

        {/* Giant Editorial Headline + Overlapping Avatar Stage */}
        <div className="relative py-2 sm:py-4">
          <motion.div
            style={{ y: headlineY }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 select-none lg:max-w-[65%]"
          >
            <h1 className="font-display uppercase tracking-tight leading-[0.9] text-white">
              <span className="block text-[2.25rem] sm:text-[3.25rem] md:text-[4.25rem] lg:text-[4.5rem] xl:text-[5.25rem] drop-shadow-[0_4px_24px_rgba(255,255,255,0.16)]">
                HI, I&apos;M
              </span>
              <span className="block text-[3rem] sm:text-[4.75rem] md:text-[5.75rem] lg:text-[6rem] xl:text-[7.25rem] text-gradient drop-shadow-[0_8px_36px_rgba(236,72,153,0.3)]">
                MEHWISH ALAM
              </span>
            </h1>
          </motion.div>

          {/* Center / Right Avatar Overlapping Giant Text + Floating Glossy Shiny Orbs */}
          <motion.div
            style={{ y: avatarY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 lg:mt-0 lg:absolute lg:right-8 xl:right-14 lg:top-1/2 lg:-translate-y-1/2 z-20 flex justify-center"
          >
            <div className="relative w-60 h-72 sm:w-72 sm:h-80 md:w-80 md:h-[23rem]">
              {/* Drifting Glossy Champagne Gold Orb */}
              <motion.div
                style={{ y: orbGoldY }}
                animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="glossy-orb-gold w-20 h-20 sm:w-24 sm:h-24 rounded-full absolute -top-7 -left-8 z-30 pointer-events-none"
                aria-hidden="true"
              />

              {/* Drifting Glossy Rose Quartz Orb */}
              <motion.div
                style={{ y: orbRoseY }}
                animate={{ y: [0, 16, 0], x: [0, -10, 0] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glossy-orb-rose w-16 h-16 sm:w-20 sm:h-20 rounded-full absolute -bottom-6 -right-7 z-30 pointer-events-none"
                aria-hidden="true"
              />

              {/* Drifting Glossy Diamond Prism Orb */}
              <motion.div
                style={{ y: orbDiamondY }}
                animate={{ y: [0, -10, 0], x: [0, -8, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                className="glossy-orb-diamond w-12 h-12 sm:w-14 sm:h-14 rounded-full absolute top-10 -right-8 z-10 pointer-events-none"
                aria-hidden="true"
              />

              {/* Lustrous Champagne-Rose Frame */}
              <div className="relative w-full h-full rounded-[28px] p-1.5 bg-gradient-brand shadow-glow-brand z-20">
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#14101d] relative">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09070e]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-primary/30">
                    <span className="text-[11px] font-mono font-semibold text-white uppercase tracking-wider">
                      B.Tech CSE (AI/ML)
                    </span>
                    <span className="text-[11px] font-mono font-bold text-primary-light">
                      8.66 CGPA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Intro Column + CTAs + Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-20"
        >
          {/* Left Intro & Buttons */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary-light font-semibold">
              {personalInfo.role} &bull; {personalInfo.headline}
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl">
              {personalInfo.bio}
            </p>

            {/* Primary Action Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={personalInfo.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient px-6 py-3 rounded-full font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-full font-mono font-semibold text-xs uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border border-primary/30 hover:border-primary-light transition-all flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5 text-primary-light" />
                <span>Contact Me</span>
              </a>

              <button
                onClick={onMeetAI}
                className="px-5 py-3 rounded-full font-mono font-semibold text-xs uppercase tracking-wider bg-gradient-brand-subtle hover:bg-white/10 text-white border border-secondary/45 hover:border-secondary-light transition-all flex items-center gap-2 group shadow-glow-secondary"
                title="Opens the AI assistant and speaks her introduction"
              >
                <Volume2 className="w-4 h-4 text-primary-light group-hover:scale-110 transition-transform animate-pulse" />
                <span>Meet my AI Assistant</span>
                <Sparkles className="w-3.5 h-3.5 text-secondary-light" />
              </button>
            </div>
          </div>

          {/* Right Stat Strip */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {personalInfo.stats.slice(0, 3).map((stat, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-4 text-left hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="font-display text-3xl sm:text-4xl text-gradient leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-white mt-2">{stat.label}</div>
                <div className="text-[11px] font-mono text-text-muted truncate">{stat.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Hint */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full mt-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-text-subtle relative z-10">
        <span>Navi Mumbai, India</span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-primary-light transition-colors"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-primary-light" />
        </a>
      </div>
    </section>
  );
}
