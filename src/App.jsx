import React, { useState } from 'react';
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
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

export default function App() {
  useLenis();

  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [autoSpeakTrigger, setAutoSpeakTrigger] = useState(0);

  const handleMeetAI = () => {
    setIsAIAssistantOpen(true);
    setAutoSpeakTrigger((prev) => prev + 1);
  };

  const handleOpenAI = () => {
    setIsAIAssistantOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09070e] text-text selection:bg-secondary/40 selection:text-white flex flex-col relative font-sans antialiased">
        {/* Sticky Minimal Navigation */}
        <Navbar onOpenAI={handleOpenAI} />

        {/* Main Content Sections (Exact Section Order, Alternating Dark/Light) */}
        <main className="flex-1">
          <Hero onMeetAI={handleMeetAI} />
          <About />
          <Projects />
          <Experience />
          <Hackathons />
          <Skills />
          <Education />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating AI Assistant Widget with Web Speech API Audio & Knowledge Base */}
        <AIAssistant
          isOpen={isAIAssistantOpen}
          setIsOpen={setIsAIAssistantOpen}
          autoSpeakTrigger={autoSpeakTrigger}
        />
      </div>
    </MotionConfig>
  );
}
