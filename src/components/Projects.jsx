import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Gamepad2, ArrowUpRight, Info, Sparkles } from 'lucide-react';
import { projects } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';
import ProjectModal from './ProjectModal';
import TicTacToeModal from './TicTacToeModal';

const TAG_STYLES = {
  ML: {
    pill: 'bg-primary/20 text-primary-light border-primary/45',
    shadow: 'hover:shadow-[0_24px_60px_rgba(245,158,11,0.3)]',
  },
  AI: {
    pill: 'bg-secondary/20 text-secondary-light border-secondary/45',
    shadow: 'hover:shadow-[0_24px_60px_rgba(236,72,153,0.3)]',
  },
  WEB: {
    pill: 'bg-highlight/20 text-highlight-light border-highlight/45',
    shadow: 'hover:shadow-[0_24px_60px_rgba(196,181,253,0.3)]',
  },
  FINTECH: {
    pill: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/45',
    shadow: 'hover:shadow-[0_24px_60px_rgba(16,185,129,0.3)]',
  },
  DATA: {
    pill: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/45',
    shadow: 'hover:shadow-[0_24px_60px_rgba(34,211,238,0.3)]',
  },
};

const STATUS_DOTS = {
  violet: 'bg-primary-light',
  coral: 'bg-secondary-light',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
};

function ProjectRow({ project, index, onSelectProject, onOpenDemo }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  // Parallax vertical float for the tilted preview card
  const cardY = useTransform(scrollYProgress, [0, 1], [35, -35]);

  const tagStyle = TAG_STYLES[project.shortTag] || TAG_STYLES.WEB;
  const tagAccent = tagStyle.pill;
  const shadowAccent = tagStyle.shadow;
  const statusDot = STATUS_DOTS[project.statusColor] || 'bg-emerald-400';

  const defaultTilt = index % 2 === 0 ? 'lg:rotate-2' : 'lg:-rotate-2';

  return (
    <motion.article
      ref={rowRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 md:py-14 border-t border-white/10 first:border-t-0"
    >
      {/* Left Content Column (7 cols) */}
      <div className="lg:col-span-7 space-y-5">
        {/* Numbered Entry & Category Tag */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-text-muted tracking-widest">
            {project.number || `0${index + 1}`}
          </span>
          <span className="h-[1px] w-8 bg-white/20" />
          <span
            className={`text-[11px] font-mono font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full border ${tagAccent}`}
          >
            {project.shortTag || 'PROJECT'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-text-subtle">
            <span className={`w-1.5 h-1.5 rounded-full ${statusDot}`} />
            {project.status}
          </span>
        </div>

        {/* Big Uppercase Title */}
        <h3 className="font-display uppercase text-3xl sm:text-5xl md:text-[3.5rem] leading-[0.95] tracking-tight text-white">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl">
          {project.description}
        </p>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 text-text-muted border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Interactive Links Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => onSelectProject(project)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#09070e] hover:bg-gradient-brand hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Click for Details</span>
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-primary/60 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all group"
          >
            <Github className="w-3.5 h-3.5 text-primary-light" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {project.hasDemo && (
            <button
              onClick={onOpenDemo}
              className="btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Play AI Demo</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Tilted Floating Preview Card (5 cols) */}
      <motion.div style={{ y: cardY }} className="lg:col-span-5">
        <div
          onClick={() => onSelectProject(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProject(project);
            }
          }}
          className={`group relative cursor-pointer rounded-2xl overflow-hidden bg-[#14101d] border border-primary/25 shadow-2xl transition-all duration-500 ${defaultTilt} hover:rotate-0 hover:scale-[1.02] ${shadowAccent}`}
          aria-label={`Open details for ${project.title}`}
        >
          <div className="relative h-60 sm:h-72 w-full overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09070e] via-black/25 to-transparent opacity-85" />

            {/* Floating Tag */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                {project.number || `0${index + 1}`} &bull; {project.shortTag}
              </span>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-primary-light">
                  {project.subtitle}
                </p>
                <p className="text-sm font-semibold text-white mt-0.5 line-clamp-1">
                  {project.tagline}
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white text-[#09070e] flex items-center justify-center shrink-0 group-hover:bg-gradient-brand group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);

  return (
    <section id="projects" className="py-24 md:py-32 relative glitter-dark text-white overflow-hidden">
      <GlitterField theme="dark" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="PROJECTS"
          theme="dark"
          eyebrow="01 &bull; Featured Engineering"
          subtitle="From multimodal medical deep learning on 3D MRI DICOM volumes to real-time Minimax & Random Forest game AI."
        />

        <div className="divide-y divide-white/10">
          {projects.map((project, idx) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={idx}
              onSelectProject={setSelectedProject}
              onOpenDemo={() => setIsGameModalOpen(true)}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Playable Tic-Tac-Toe AI Modal */}
      <TicTacToeModal
        isOpen={isGameModalOpen}
        onClose={() => setIsGameModalOpen(false)}
      />
    </section>
  );
}
