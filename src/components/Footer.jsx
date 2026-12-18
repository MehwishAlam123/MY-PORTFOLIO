import React from 'react';
import { ArrowUp, Github, Linkedin, Code, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09070e] border-t border-primary/20 pt-14 pb-10 text-text-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-gradient-brand" />
            <div>
              <span className="font-display text-lg text-white uppercase tracking-wide">
                MEHWISH <span className="text-gradient">ALAM</span>
              </span>
              <p className="text-[11px] font-mono text-text-muted">
                B.Tech CSE (AI/ML) &bull; DY Patil University (RAIT)
              </p>
            </div>
          </div>

          {/* Nav Links (Exact Order) */}
          <div className="flex items-center gap-5 flex-wrap justify-center font-mono uppercase text-[11px] tracking-wider">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#hackathons" className="hover:text-white transition-colors">Hackathons</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#resume" className="hover:text-white transition-colors">Resume</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Attached Social Icons & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-muted hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-muted hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-muted hover:text-white transition-colors"
              aria-label="LeetCode Profile"
            >
              <Code className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-text-muted hover:text-white transition-colors"
              aria-label="Email Mehwish"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full btn-gradient text-white"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-text-subtle text-[11px] font-mono">
          <p>&copy; {new Date().getFullYear()} Mehwish Alam. Built with React, Vite, Tailwind CSS &amp; Framer Motion.</p>
          <p>Available for SDE &amp; Machine Learning Engineering internships.</p>
        </div>
      </div>
    </footer>
  );
}
