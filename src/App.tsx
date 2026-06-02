/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowUp, Heart, ExternalLink, Sparkles, MapPin, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";

// Data sources
import {
  aboutInfo,
  skillCategories,
  experienceList,
  educationList,
  projectList
} from "./data";
// @ts-ignore
import geminiLogo from "../assets/gemini-svg.svg";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Monitor scroll positioning to dynamic-update navbar highlights
  useEffect(() => {
    const handleScroll = () => {
      // Show/Hide back-to-top button
      setShowScrollTop(window.scrollY > 400);

      const sections = ["home", "about", "skills", "experience", "education", "projects", "contact"];
      const scrollPosition = window.scrollY + 200; // Offset height

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-brand-100 selection:text-brand-900 bg-[#081b29]">
      
      {/* Dynamic Header Navbar bar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Structural Layout Cascade */}
      <main className="flex-1">
        
        {/* 1. Home / Hero section */}
        <Home aboutInfo={aboutInfo} onNavigate={handleNavigate} />

        {/* 2. About section */}
        <About aboutInfo={aboutInfo} />

        {/* 3. Skills section */}
        <Skills skillCategories={skillCategories} />

        {/* 4. Experience Timeline section */}
        <Experience experienceList={experienceList} />

        {/* 5. Education timeline section */}
        <Education educationList={educationList} />

        {/* 6. Projects showcases gallery */}
        <Projects projectList={projectList} />



      </main>

      {/* Footer layout block */}
      <footer className="bg-neutral-900 text-neutral-400 py-12 border-t border-neutral-800 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Branding widget */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 group cursor-pointer" onClick={scrollToTop}>
                <motion.div 
                  className="p-1.5 bg-brand-500 rounded-lg text-[#081b29] group-hover:bg-[#00cce0] transition-colors duration-200 shadow-[0_0_10px_rgba(0,238,255,0.4)]"
                  whileHover={{ rotate: -10, scale: 1.1 }}
                >
                  <img src={geminiLogo} alt="Logo" className="w-[18px] h-[18px]" />
                </motion.div>
                <span className="font-display font-extrabold text-lg tracking-tight text-white">
                  {aboutInfo.fullName.toLowerCase()}<span className="text-brand-500 neon-glow">.portfolio</span>
                </span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
                Video Editor & Digital Operations Specialist specializing in dynamic edits, creative design, and digital workflows. Based in {aboutInfo.location}.
              </p>
            </div>

            {/* Quick links list */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-300 font-mono">Index Directories</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <button onClick={() => handleNavigate("home")} className="text-left group transition-colors cursor-pointer flex items-center">
                  <span className="text-[10px] font-mono text-brand-500 mr-2"></span>
                  <span className="text-neutral-200 group-hover:text-white font-medium">Home</span>
                </button>
                <button onClick={() => handleNavigate("about")} className="text-left group transition-colors cursor-pointer flex items-center">
                  <span className="text-[10px] font-mono text-brand-500 mr-2"></span>
                  <span className="text-neutral-200 group-hover:text-white font-medium">About Us</span>
                </button>
                <button onClick={() => handleNavigate("skills")} className="text-left group transition-colors cursor-pointer flex items-center">
                  <span className="text-[10px] font-mono text-brand-500 mr-2"></span>
                  <span className="text-neutral-200 group-hover:text-white font-medium">Skills</span>
                </button>
                <button onClick={() => handleNavigate("experience")} className="text-left group transition-colors cursor-pointer flex items-center">
                  <span className="text-[10px] font-mono text-brand-500 mr-2"></span>
                  <span className="text-neutral-200 group-hover:text-white font-medium">Experience</span>
                </button>
                <button onClick={() => handleNavigate("education")} className="text-left group transition-colors cursor-pointer flex items-center">
                  <span className="text-[10px] font-mono text-brand-500 mr-2"></span>
                  <span className="text-neutral-200 group-hover:text-white font-medium">Education</span>
                </button>
                <button onClick={() => handleNavigate("projects")} className="text-left group transition-colors cursor-pointer flex items-center">
                  <span className="text-[10px] font-mono text-brand-500 mr-2"></span>
                  <span className="text-neutral-200 group-hover:text-white font-medium">Projects</span>
                </button>
                
              </div>
            </div>

            {/* Contact Information coordinate */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-300 font-mono">Contact Info</h4>
              <div className="flex flex-col gap-3 pt-1">
                <div className="flex items-start gap-2 text-neutral-400">
                  <MapPin size={14} className="mt-0.5 text-brand-500 shrink-0" />
                  <span className="text-xs">{aboutInfo.location}</span>
                </div>
                {aboutInfo.phone && (
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Phone size={14} className="text-brand-500 shrink-0" />
                    <span className="text-xs">{aboutInfo.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-neutral-400">
                  <Mail size={14} className="text-brand-500 shrink-0" />
                  <a href={`mailto:${aboutInfo.email}`} className="text-xs hover:text-white transition-colors">
                    {aboutInfo.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

         
        </div>
      </footer>

      {/* Float Scroll-to-Top Button with spring AnimatePresence */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            onClick={scrollToTop}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            transition={{ type: "spring", stiffness: 350, damping: 20 }}
            className="fixed bottom-6 right-6 p-3 bg-brand-600 hover:bg-brand-700 text-white rounded-full shadow-lg hover:shadow-xl cursor-pointer z-40 flex items-center justify-center font-bold"
            title="Scroll back to Top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
