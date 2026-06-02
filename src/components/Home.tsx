/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  Mail, 
  Github, 
  Linkedin, 
  Sparkles, 
  X, 
  FileText, 
  Twitter, 
  Instagram, 
  Globe
} from "lucide-react";
import { AboutInfo } from "../types";

const WhatsappIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.065-.3-.15-1.265-.461-2.406-1.472-.883-.788-1.48-1.761-1.653-2.059-.173-.298-.018-.458.13-.606.134-.133.3-.346.451-.518.149-.175.201-.298.301-.498.099-.198.05-.371-.025-.521-.075-.148-.673-1.611-.922-2.206-.241-.579-.481-.5-.673-.508-.184-.008-.396-.011-.595-.011-.2 0-.522.074-.795.371-.274.295-1.045 1.02-1.045 2.479s1.07 2.876 1.219 3.076c.15.2 2.1 3.208 5.086 4.493.712.308 1.267.492 1.7.63.714.227 1.365.195 1.881.118.574-.085 1.767-.721 2.016-1.417.25-.696.25-1.291.176-1.416-.076-.126-.275-.201-.576-.351z"/>
    <path d="M11.996 22A9.972 9.972 0 0 1 6.8 20.485L2 22l1.543-4.723A9.957 9.957 0 1 1 12 22z"/>
  </svg>
);

interface HomeProps {
  aboutInfo: AboutInfo;
  onNavigate: (sectionId: string) => void;
}

export default function Home({ aboutInfo, onNavigate }: HomeProps) {
  const [showResumeModal, setShowResumeModal] = useState(false);

  // Typewriter effect variables and state
  const typingRoles = [
    "Video Editing Expert",
    "Creative Designer",
    "Digital Operations Specialist",
    "E-Mitra Operator",
    "Certified Drone Pilot"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP floating animation for orbs
    const ctx = gsap.context(() => {
      gsap.to(orb1Ref.current, {
        x: "random(-50, 50)",
        y: "random(-50, 50)",
        duration: "random(4, 8)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      
      gsap.to(orb2Ref.current, {
        x: "random(-60, 60)",
        y: "random(-60, 60)",
        duration: "random(5, 9)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleTyping = () => {
      const fullRole = typingRoles[roleIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullRole.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText === fullRole) {
          // Pause before deleting
          setTypingSpeed(1800);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(fullRole.substring(0, currentText.length - 1));
        setTypingSpeed(45);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % typingRoles.length);
          setTypingSpeed(250);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  // Framer Motion presets for staggered container components
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-8 overflow-hidden bg-[#081b29] text-white"
    >
      {/* Dynamic Grid Background with Glow Nodes */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="grid-neon" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00eeff" strokeWidth="0.8" strokeOpacity="0.2" />
              <circle cx="0" cy="0" r="1.5" fill="#00eeff" fillOpacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-neon)" />
        </svg>
      </div>

      {/* Cybernetic Aura Floating Spotlights */}
      <div ref={orb1Ref} className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-cyan-500/10 filter blur-[80px] pointer-events-none"></div>
      <div ref={orb2Ref} className="absolute bottom-[30%] right-[10%] w-72 h-72 rounded-full bg-blue-500/10 filter blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* 1. Left side - Morphing liquid organic blob avatar with cyan glowing trim */}
          <div className="lg:col-span-5 flex justify-center order-first lg:order-last">
            <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px] flex items-center justify-center">
              
              {/* Outer Cybernetic backlights */}
              <div className="absolute inset-0 bg-[#00eeff]/20 rounded-full blur-[40px] pointer-events-none animate-pulse" />

              {/* Liquid morphing outline boundary */}
              <motion.div
                className="absolute inset-[4px] border-2 border-brand-500 box-neon-glow"
                animate={{
                  borderRadius: [
                    "38% 62% 63% 37% / 41% 44% 56% 59%",
                    "55% 45% 48% 52% / 53% 58% 42% 47%",
                    "43% 57% 65% 35% / 37% 41% 59% 63%",
                    "38% 62% 63% 37% / 41% 44% 56% 59%"
                  ]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Inner floating profile image container */}
              <motion.div
                id="morphing-avatar"
                className="w-[88%] h-[88%] overflow-hidden relative group"
                animate={{
                  borderRadius: [
                    "38% 62% 63% 37% / 41% 44% 56% 59%",
                    "55% 45% 48% 52% / 53% 58% 42% 47%",
                    "43% 57% 65% 35% / 37% 41% 59% 63%",
                    "38% 62% 63% 37% / 41% 44% 56% 59%"
                  ]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <img
                  id="profile-headshot"
                  src={aboutInfo.imageUrl}
                  alt={aboutInfo.fullName}
                  className="object-cover w-full h-full scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glassmorphic gradient tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#081b29]/80 to-transparent opacity-40 group-hover:opacity-10 transition-opacity duration-300" />
              </motion.div>

              {/* Radial Live Beacon Tag */}
              <div className="absolute -bottom-1 sm:bottom-4 px-3.5 py-1.5 bg-[#081b29]/90 border border-brand-500/40 rounded-full text-[10px] font-bold text-brand-300 flex items-center gap-2 shadow-[0_0_15px_rgba(0,238,255,0.2)]">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping shrink-0" />
                <span className="tracking-widest uppercase font-mono">DAYANAND // ONLINE</span>
              </div>
            </div>
          </div>

          {/* 2. Right side - Copy deck with dynamic Typewriter loop and glowing CTAs */}
          <motion.div 
            className="lg:col-span-7 flex flex-col space-y-6 text-left lg:pl-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-1">
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-neutral-200">
                Hello, I'm
              </h3>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
                {aboutInfo.fullName}
              </h1>

              {/* Dynamic Typewriter text with elegant cyan accent */}
              <div className="font-display text-xl sm:text-2xl font-bold tracking-tight flex items-center gap-1.5 h-10">
                <span className="text-neutral-300">And I'm a</span>
                <span className="text-brand-500 neon-glow typewriter-cursor pr-1">
                  {currentText}
                </span>
              </div>
            </motion.div>

            <motion.p 
              variants={itemVariants}
              className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl font-sans"
            >
              {aboutInfo.bio} {aboutInfo.tagline}
            </motion.p>

            {/* Neon Accent Social Channels Bar */}
            <motion.div variants={itemVariants} className="flex items-center gap-3.5 pt-2">
              {aboutInfo.githubUrl && (
                <motion.a
                  id="home-social-github"
                  href={aboutInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full border border-[#00eeff]/40 hover:border-[#00eeff] text-[#00eeff] hover:bg-[#00eeff]/10 flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                  title="GitHub"
                >
                  <Github size={18} />
                </motion.a>
              )}
              {aboutInfo.linkedinUrl && (
                <motion.a
                  id="home-social-linkedin"
                  href={aboutInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full border border-[#00eeff]/40 hover:border-[#00eeff] text-[#00eeff] hover:bg-[#00eeff]/10 flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </motion.a>
              )}
              {aboutInfo.twitterUrl && (
                <motion.a
                  id="home-social-twitter"
                  href={aboutInfo.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full border border-[#00eeff]/40 hover:border-[#00eeff] text-[#00eeff] hover:bg-[#00eeff]/10 flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                  title="Twitter"
                >
                  <Twitter size={18} />
                </motion.a>
              )}
              {aboutInfo.instagramUrl && (
                <motion.a
                  id="home-social-instagram"
                  href={aboutInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full border border-[#00eeff]/40 hover:border-[#00eeff] text-[#00eeff] hover:bg-[#00eeff]/10 flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                  title="Instagram"
                >
                  <Instagram size={18} />
                </motion.a>
              )}
              {aboutInfo.whatsappUrl && (
                <motion.a
                  id="home-social-whatsapp"
                  href={aboutInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full border border-[#00eeff]/40 hover:border-[#00eeff] text-[#00eeff] hover:bg-[#00eeff]/10 flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                  title="WhatsApp"
                >
                  <WhatsappIcon size={18} />
                </motion.a>
              )}
              <motion.a
                id="home-social-email"
                href={`mailto:${aboutInfo.email}`}
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-10 h-10 rounded-full border border-[#00eeff]/40 hover:border-[#00eeff] text-[#00eeff] hover:bg-[#00eeff]/10 flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                title="Email Direct"
              >
                <Mail size={18} />
              </motion.a>
            </motion.div>

            {/* Highlight Interactive Buttons matching style */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <motion.button
                id="cta-resume"
                onClick={() => setShowResumeModal(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-transparent border-2 border-brand-500 hover:bg-brand-500 text-brand-500 hover:text-[#081b29] font-bold tracking-tight rounded-lg cursor-pointer transition-all duration-300 text-sm flex items-center gap-2"
              >
                <FileText size={16} />
                Contact Me / Resume
              </motion.button>
            </motion.div>
          </motion.div>

        </div>

        {/* 3. Bottom Stats Grid - horizontal bar with dividers as seen in image */}
        <div id="home-interactive-stats" className="mt-16 sm:mt-24 border-t border-brand-500/10 pt-10 pb-4 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-brand-500/20">
            {aboutInfo.stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                className="flex flex-col items-center justify-center text-center p-3 sm:p-5"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
              >
                <div className="flex items-baseline space-x-1 justify-center">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none neon-glow">
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="text-brand-500 font-extrabold text-xl sm:text-2xl">{stat.suffix}</span>
                  )}
                </div>
                <div className="text-xs font-mono font-medium text-neutral-400 mt-2 tracking-wider uppercase">
                  {stat.label === "Years of Craft" ? "Years of experience" : 
                   stat.label === "Projects Delivered" ? "Projects completed" : 
                   stat.label === "Client-side FPS" ? "Technologies mastered" : stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Glassmorphic Resume Modal aligned with cyberpunk themes */}
      <AnimatePresence>
        {showResumeModal && (
          <div id="resume-modal" className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Backdrop overlay */}
            <motion.div 
              className="absolute inset-0 bg-[#081b29]/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResumeModal(false)}
            />

            {/* Modal Box */}
            <motion.div 
              className="relative bg-[#0d2334] border border-[#00eeff]/30 shadow-2xl rounded-2xl max-w-3xl w-full overflow-hidden max-h-[90vh] flex flex-col z-10 text-left"
              initial={{ scale: 0.92, opacity: 0, y: 35 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 35 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-[#00eeff]/10 bg-[#0b1f2e] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="text-brand-500" size={20} />
                  <span className="font-display font-bold text-lg text-white">Curriculum Vitae</span>
                </div>
                <button
                  id="close-resume-btn"
                  onClick={() => setShowResumeModal(false)}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto space-y-6 text-[#f3f4f6]">
                <div className="border-b border-brand-500/10 pb-4 flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <h3 className="text-3xl font-display font-bold text-white">{aboutInfo.fullName}</h3>
                    <p className="text-brand-500 font-semibold">{aboutInfo.title}</p>
                    <p className="text-xs text-neutral-400 mt-1">{aboutInfo.location} &bull; {aboutInfo.email}</p>
                  </div>
                  <div className="flex flex-col gap-1 text-xs sm:text-right font-mono text-neutral-400 bg-[#0a1b26] p-2.5 rounded-lg border border-brand-500/10">
                    <div>UPDATED // MAY 2026</div>
                    <div>STATUS // DYNAMIC PROFILE LIVE</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-500">Executive Brief</h4>
                  <p className="text-neutral-300 text-sm leading-relaxed">{aboutInfo.longBio}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-500">Core Capabilities</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-[#0b1f2e] p-3 rounded-lg border border-brand-500/10">
                      <div className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                        Media Production
                      </div>
                      <p className="text-xs text-neutral-400">Professional video editing, color grading, beat making, and graphic design.</p>
                    </div>
                    <div className="bg-[#0b1f2e] p-3 rounded-lg border border-brand-500/10">
                      <div className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                        Digital Operations
                      </div>
                      <p className="text-xs text-neutral-400">E-Mitra services, digital documentation, technical support, and Tally accounting.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-500">Selected Chronicles</h4>
                  <div className="space-y-3">
                    <div className="relative pl-4 border-l-2 border-brand-500">
                      <div className="flex justify-between text-xs font-medium text-neutral-400">
                        <span>Freelance & Self-Employed // Rajasthan, India</span>
                        <span>2023 - Present</span>
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">Video Editor & Designer</div>
                      <p className="text-xs text-neutral-400 mt-1">Providing high-end video editing and creative design services across multiple platforms.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 py-4 border-t border-[#00eeff]/10 bg-[#0b1f2e] flex items-center justify-end gap-2.5">
                <button
                  id="modal-print-btn"
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-brand-500 hover:bg-[#00cce0] text-[#081b29] text-xs font-bold tracking-tight uppercase rounded-lg cursor-pointer transition-colors"
                >
                  Print / Download PDF
                </button>
                <button
                  id="modal-close-bottom-btn"
                  onClick={() => setShowResumeModal(false)}
                  className="px-4 py-2 bg-[#091a27] hover:bg-[#112d41] text-white text-xs font-bold tracking-tight border border-[#00eeff]/20 rounded-lg cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
