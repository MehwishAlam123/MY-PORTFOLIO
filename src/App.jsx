import React from 'react';
import { MotionConfig } from 'framer-motion';
import useLenis from './hooks/useLenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Hackathons from './components/Hackathons';
import Skills from './components/Skills';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09070e] text-text selection:bg-secondary/40 selection:text-white flex flex-col relative font-sans antialiased">
        {/* Sticky Minimal Navigation */}
        <Navbar />

        {/* Main Content Sections (Exact Section Order, Alternating Dark/Light) */}
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Hackathons />
          <Skills />
          <Education />
          <Resume />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
