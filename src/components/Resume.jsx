import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Code2,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { personalInfo, experiences, educations } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';

export default function Resume() {
  const topEdu = educations[0];

  return (
    <section id="resume" className="py-24 md:py-32 relative glitter-light text-[#09070e] overflow-hidden">
      <GlitterField theme="light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="RESUME"
          theme="light"
          eyebrow="06 &bull; Curriculum Vitae"
          subtitle="Preview or download my latest resume covering my B.Tech CSE (AI/ML) academics, internships, technical skills, and applied AI projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Quick Snapshot & Action Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="light-panel p-6 sm:p-8 rounded-card space-y-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-amber-800/15">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#09070e] text-primary-light flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-condensed uppercase text-2xl font-bold text-[#09070e] leading-none">
                      {personalInfo.name}
                    </h3>
                    <p className="text-xs font-mono text-amber-800 mt-1">
                      MA RESUME.pdf
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/30">
                  Updated
                </span>
              </div>

              {/* Highlights from Resume */}
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#09070e] block">{topEdu?.degree}</span>
                    <span className="text-xs text-text-darkMuted">
                      DY Patil (RAIT), Nerul &bull; Sep 2025 &ndash; June 2029 &bull; <strong>{topEdu?.cgpa}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Briefcase className="w-4 h-4 text-pink-600 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#09070e] block">Internships</span>
                    <ul className="text-xs text-text-darkMuted space-y-1 mt-0.5">
                      {experiences.map((exp) => (
                        <li key={exp.id}>
                          {exp.role}, <strong>{exp.company}</strong> ({exp.period})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Code2 className="w-4 h-4 text-violet-700 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#09070e] block">Core Stack</span>
                    <span className="text-xs text-text-darkMuted">
                      Python, PyTorch, Scikit-Learn, Java, C, Fastify, React, SQLite, Tailwind CSS
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#09070e] block">Highlights</span>
                    <span className="text-xs text-text-darkMuted flex items-center gap-1.5 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      30+ LeetCode DSA &bull; 4+ Projects &bull; Technical Co-Head IETE
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={personalInfo.resumePdf}
                  download="Mehwish_Alam_Resume.pdf"
                  className="btn-gradient flex-1 py-3 px-5 rounded-full font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={personalInfo.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 rounded-full bg-white hover:bg-[#09070e] text-[#09070e] hover:text-white border border-amber-800/20 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Fullscreen</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Live PDF Embed Viewer (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 light-panel p-3 sm:p-4 rounded-card"
          >
            <div className="flex items-center justify-between px-2 pb-3 text-xs font-mono text-text-darkMuted">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Live PDF Preview &bull; 2 Pages
              </span>
              <a
                href={personalInfo.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-800 hover:text-pink-700 font-semibold inline-flex items-center gap-1 transition-colors"
              >
                <span>Open in new tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="rounded-xl overflow-hidden border border-amber-800/15 bg-white">
              <iframe
                src={`${personalInfo.resumePdf}#view=FitH`}
                title="Mehwish Alam Resume PDF"
                className="w-full h-[520px] sm:h-[640px] bg-white"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
