import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function GhostHeading({
  title,
  theme = 'dark',
  eyebrow,
  subtitle,
  align = 'left',
  size = 'xl',
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const trailOneY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const trailTwoY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const trailThreeY = useTransform(scrollYProgress, [0, 1], [-42, 42]);

  const isDark = theme === 'dark';
  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const sizeClasses =
    size === '2xl'
      ? 'text-[3.25rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[7.5rem]'
      : 'text-[3rem] sm:text-[4.75rem] md:text-[6rem] lg:text-[7rem]';

  const strokeClass = isDark ? 'text-stroke-dark' : 'text-stroke-light';

  return (
    <div ref={containerRef} className={`flex flex-col ${alignClasses} mb-14 md:mb-16 relative select-none`}>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-[0.2em] mb-4 border ${
            isDark
              ? 'bg-white/5 border-primary/30 text-primary-light shadow-glow-primary'
              : 'bg-[#fff5eb] border-amber-700/20 text-amber-800 shadow-sm'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-gradient-brand" />
          <span>{eyebrow}</span>
        </motion.div>
      )}

      {/* Oversized Display Heading with Echo / Ghost Trail */}
      <div className="relative inline-block w-full overflow-visible">
        <motion.div
          aria-hidden="true"
          style={{ y: trailThreeY }}
          className={`pointer-events-none absolute inset-x-0 -top-6 sm:-top-9 font-display uppercase leading-[0.88] tracking-tight opacity-30 ${sizeClasses} ${strokeClass}`}
        >
          {title}
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ y: trailTwoY }}
          className={`pointer-events-none absolute inset-x-0 -top-3 sm:-top-5 font-display uppercase leading-[0.88] tracking-tight opacity-50 ${sizeClasses} ${strokeClass}`}
        >
          {title}
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ y: trailOneY }}
          className={`pointer-events-none absolute inset-x-0 -top-1.5 sm:-top-2.5 font-display uppercase leading-[0.88] tracking-tight opacity-70 ${sizeClasses} ${strokeClass}`}
        >
          {title}
        </motion.div>

        {/* Main Solid Foreground Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`relative z-10 font-display uppercase leading-[0.9] tracking-tight ${sizeClasses} ${
            isDark ? 'text-white drop-shadow-[0_4px_24px_rgba(253,230,138,0.18)]' : 'text-[#09070e]'
          }`}
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`mt-5 text-sm sm:text-base max-w-2xl leading-relaxed ${
            isDark ? 'text-text-muted' : 'text-text-darkMuted'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
