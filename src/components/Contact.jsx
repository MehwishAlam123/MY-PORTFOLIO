import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Code,
  Copy,
  Check,
  Send,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import GhostHeading from './GhostHeading';
import GlitterField from './GlitterField';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Internship Opportunity',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#FDE68A', '#F59E0B', '#EC4899', '#C4B5FD'],
      });

      const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        `[Portfolio] ${formState.subject} - from ${formState.name}`
      )}&body=${encodeURIComponent(
        `From: ${formState.name} (${formState.email})\n\n${formState.message}`
      )}`;
      window.location.href = mailtoLink;

      setTimeout(() => {
        setIsSubmitted(false);
        setFormState({
          name: '',
          email: '',
          subject: 'Internship Opportunity',
          message: '',
        });
      }, 4500);
    }, 600);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative glitter-light text-[#09070e] overflow-hidden">
      <GlitterField theme="light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <GhostHeading
          title="LET'S WORK TOGETHER"
          theme="light"
          eyebrow="06 &bull; Get In Touch"
          subtitle="Actively seeking Software Development (SDE) and Machine Learning (ML) internship opportunities. Reach out anytime."
          size="2xl"
        />

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Direct Info + Resume + Socials (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="light-panel p-5 rounded-card flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#09070e] text-primary-light flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                    Email
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-semibold text-[#09070e] hover:text-pink-700 transition-colors truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white hover:bg-[#09070e] hover:text-primary-light text-[#09070e] border border-amber-700/20 transition-colors shrink-0"
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="light-panel p-5 rounded-card flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#09070e] text-secondary-light flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${personalInfo.cleanPhone}`}
                    className="text-sm font-semibold text-[#09070e] hover:text-pink-700 transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyPhone}
                className="p-2 rounded-lg bg-white hover:bg-[#09070e] hover:text-primary-light text-[#09070e] border border-amber-700/20 transition-colors shrink-0"
                title="Copy phone to clipboard"
                aria-label="Copy phone"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="light-panel p-5 rounded-card flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#09070e] text-highlight flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-text-darkMuted uppercase tracking-wider block">
                  Current Location
                </span>
                <span className="text-sm font-semibold text-[#09070e]">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            {/* Resume Download CTA */}
            <a
              href={personalInfo.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient w-full py-3.5 px-5 rounded-full font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Attached Social Links Grid */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <a
                href={personalInfo.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="light-panel p-3.5 rounded-xl text-center group transition-all"
              >
                <Github className="w-5 h-5 text-[#09070e] mx-auto group-hover:text-amber-700 transition-colors" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-text-darkMuted group-hover:text-[#09070e] mt-1.5 block">
                  GitHub
                </span>
              </a>

              <a
                href={personalInfo.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="light-panel p-3.5 rounded-xl text-center group transition-all"
              >
                <Linkedin className="w-5 h-5 text-[#09070e] mx-auto group-hover:text-pink-600 transition-colors" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-text-darkMuted group-hover:text-[#09070e] mt-1.5 block">
                  LinkedIn
                </span>
              </a>

              <a
                href={personalInfo.socials.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="light-panel p-3.5 rounded-xl text-center group transition-all"
              >
                <Code className="w-5 h-5 text-[#09070e] mx-auto group-hover:text-violet-700 transition-colors" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-text-darkMuted group-hover:text-[#09070e] mt-1.5 block">
                  LeetCode
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 light-panel p-6 sm:p-9 rounded-card"
          >
            <h3 className="font-condensed uppercase text-2xl font-bold text-[#09070e] mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-text-darkMuted mb-6">
              Drop a note regarding internship roles, collaborations, or technical questions.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-text-darkMuted mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-800/20 text-[#09070e] placeholder-text-subtle text-sm focus:outline-none focus:border-pink-600 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-text-darkMuted mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="e.g. sarah@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-800/20 text-[#09070e] placeholder-text-subtle text-sm focus:outline-none focus:border-pink-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-text-darkMuted mb-1.5">
                  Opportunity Type
                </label>
                <select
                  id="subject"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-800/20 text-[#09070e] text-sm focus:outline-none focus:border-pink-600 transition-colors"
                >
                  <option value="Internship Opportunity">SDE / Machine Learning Internship</option>
                  <option value="Research & Projects">Research &amp; Project Collaboration</option>
                  <option value="Mentorship & Networking">Tech Chat &amp; Mentorship</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-text-darkMuted mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Share details about your team, internship role, or project..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-amber-800/20 text-[#09070e] placeholder-text-subtle text-sm focus:outline-none focus:border-pink-600 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gradient w-full py-3.5 rounded-full font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : isSubmitted ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-200" />
                    <span>Message Prepared! Opening Mail App...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
