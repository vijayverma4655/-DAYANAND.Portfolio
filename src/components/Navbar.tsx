/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Code, MessageSquare } from "lucide-react";
import { aboutInfo } from "../data";
// @ts-ignore
import geminiLogo from "../../assets/gemini-svg.svg";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "projects", label: "Projects" }
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#081b29]/90 border-b border-brand-500/20 backdrop-blur-md shadow-[0_0_15px_rgba(0,238,255,0.1)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand with glowing blue-cyan accent */}
          <button
            id="nav-logo-btn"
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <motion.div 
              className="p-1.5 bg-brand-500 rounded-lg text-[#081b29] group-hover:bg-[#00cce0] transition-colors duration-200 shadow-[0_0_10px_rgba(0,238,255,0.4)]"
              whileHover={{ rotate: -10, scale: 1.1 }}
            >
              <img src={geminiLogo} alt="Logo" className="w-[18px] h-[18px]" id="logo-icon" />
            </motion.div>
            <span className="font-display font-extrabold text-lg tracking-tight text-white">
              {aboutInfo.fullName.toUpperCase()}<span className="text-brand-500 neon-glow">.Portfolio</span>
            </span>
          </button>

          {/* Desktop Navigation with high contrast slider layout active links */}
          <div className="hidden md:flex items-center space-x-1 relative z-10">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-bold tracking-tight cursor-pointer transition-colors relative duration-300 ${
                    isActive
                      ? "text-[#081b29] font-extrabold"
                      : "text-neutral-300 hover:text-brand-500"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span 
                      layoutId="navActiveBackground"
                      className="absolute inset-0 bg-brand-500 rounded-lg -z-0 shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button with glowing trim */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-neutral-300 hover:text-brand-500 hover:bg-white/5 border border-transparent hover:border-brand-500/25 transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer Animated in Dark/Cyber style */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            id="mobile-drawer" 
            className="md:hidden bg-[#0d2334] border-b border-brand-500/20 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 shadow-2xl">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-bold transition-all ${
                    activeSection === item.id
                      ? "bg-brand-500/20 text-brand-500 border-l-4 border-brand-500 pl-3 shadow-[inset_0_0_10px_rgba(0,238,255,0.1)]"
                      : "text-neutral-300 hover:text-brand-500 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
