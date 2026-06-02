/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, Code2, Layers, Cpu, Zap } from "lucide-react";
import { AboutInfo } from "../types";

interface AboutProps {
  aboutInfo: AboutInfo;
}

type TabType = "journey" | "philosophy" | "toolkit";

export default function About({ aboutInfo }: AboutProps) {
  const [activeTab, setActiveTab] = useState<TabType>("journey");

  const values = [
    {
      icon: <Zap className="text-brand-500 animate-pulse" size={18} />,
      title: "Creative Flow",
      description: "Optimizing cutting, pacing, and visual effects to create engaging storytelling."
    },
    {
      icon: <Cpu className="text-[#00eeff]" size={18} />,
      title: "Digital Efficiency",
      description: "Structuring digital workflows, managing E-Mitra portals, and handling technical documentation."
    },
    {
      icon: <Layers className="text-indigo-400" size={18} />,
      title: "Design Excellence",
      description: "Drafting social media creatives, banners, and custom posters with proper design hierarchies."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" }
    },
    exit: { opacity: 0, y: -15, transition: { duration: 0.2 } }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "journey":
        return (
          <motion.div 
            key="journey"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4 text-neutral-300 leading-relaxed text-sm sm:text-base text-left"
          >
            <p>
              My journey into digital media began with a strong interest in visual storytelling and creative arts. I spent countless hours editing clips, creating graphics, and experimenting with various software to bring ideas to life.
            </p>
            <p>
              With hands-on experience, I entered the freelance world offering professional video editing, mastering tools like Premiere Pro and DaVinci Resolve. I honed my skills in pacing, visual effects, and graphic design using Canva.
            </p>
            <p>
              Expanding my skill set, I also gained practical experience as an E-Mitra Operator. Managing online portals and technical support gave me a robust understanding of digital operations, while my IT and accounting certifications solidified my technical foundation.
            </p>
          </motion.div>
        );
      case "philosophy":
        return (
          <motion.div 
            key="philosophy"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4 text-neutral-300 leading-relaxed text-sm sm:text-base text-left"
          >
            <p className="font-semibold text-[#00eeff] neon-glow">
              "Simple is robust. Creative is engaging."
            </p>
            <p>
              I believe content creation is a discipline of removing unnecessary noise. The best video edit is one with perfect pacing; the best design is clean and communicative; the best digital operation is efficient and user-friendly.
            </p>
            <p>
              I place extreme value on continuous learning. Earning certifications like DGCA Drone Piloting, RS-CIT, and Tally Prime has taught me that staying updated with tools and technologies is essential for delivering top-tier services.
            </p>
            <p>
              Lastly, I maintain that audience empathy guides creation. A video isn't just about effects; it's about making a connection with the viewers and respecting their time and attention.
            </p>
          </motion.div>
        );
      case "toolkit":
        return (
          <motion.div 
            key="toolkit"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4 text-neutral-300 leading-relaxed text-sm sm:text-base text-left"
          >
            <p>
              My active workspace contains carefully chosen tools configured for speed, focus, and visual feedback:
            </p>
            <ul className="space-y-3 pt-1">
              <li className="flex items-start gap-2.5 text-sm text-neutral-300">
                <span className="font-semibold text-brand-500 font-mono mt-0.5">01 //</span>
                <span><strong>Video & Audio</strong>: Adobe Premiere Pro, DaVinci Resolve, Filmora, CapCut, VN, FL Studio, and BandLab for comprehensive media production.</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-neutral-300">
                <span className="font-semibold text-brand-500 font-mono mt-0.5">02 //</span>
                <span><strong>Design & Operations</strong>: Canva for high-quality graphic design and robust platforms for E-Mitra services, digital documentation, and Tally accounting.</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-neutral-300">
                <span className="font-semibold text-brand-500 font-mono mt-0.5">03 //</span>
                <span><strong>Hardware Space</strong>: Multi-monitor setup customized for timeline editing, color grading, and handling technical support inquiries simultaneously.</span>
              </li>
            </ul>
          </motion.div>
        );
    }
  };

  return (
    <section id="about" className="py-20 bg-[#0a1128] border-y border-brand-500/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with scroll entry visual */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#00eeff] mb-2 flex items-center justify-center gap-1.5">
            <User size={14} />
            01 // About Me
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Professional Profile & Core Strategy
          </h3>
          <div className="h-[2px] bg-brand-500/20 w-16 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Interactive Biography Toggles */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex border-b border-brand-500/10 overflow-x-auto scrollbar-none">
              {(["journey", "philosophy", "toolkit"] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  id={`tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-4 text-sm font-bold tracking-tight transition-all relative cursor-pointer whitespace-nowrap ${
                    activeTab === tab
                      ? "text-brand-500 font-extrabold neon-glow"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  <span className="capitalize">{tab === "journey" ? "My Journey" : tab === "philosophy" ? "Creative Philosophy" : "Workspace & Toolkit"}</span>
                  {activeTab === tab && (
                    <motion.span 
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-500 rounded-t-lg shadow-[0_0_10px_rgba(0,238,255,0.4)]"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="bg-[#081b29] rounded-2xl p-6 sm:p-8 border border-brand-500/10 min-h-[300px] overflow-hidden relative shadow-[0_0_20px_rgba(0,0,0,0.3)]">
              <AnimatePresence mode="wait">
                {renderTabContent()}
              </AnimatePresence>
            </div>
          </div>

          {/* Core Values Panel */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              className="bg-[#081b29] border border-brand-500/15 shadow-xl rounded-2xl p-6 text-left"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <h4 className="font-display font-bold text-lg text-white mb-4 flex items-center gap-2">
                <Code2 className="text-[#00eeff]" size={18} />
                Guiding Principles
              </h4>
              <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
                Every edit, design element, and digital operation is driven by three fundamental variables:
              </p>

              <div className="space-y-4">
                {values.map((v, i) => (
                  <motion.div 
                    key={i} 
                    className="flex gap-3 text-left p-2 rounded-xl hover:bg-white/5 transition-colors group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="p-2 h-max bg-brand-500/5 group-hover:bg-brand-500/10 border border-brand-500/10 rounded-lg mt-0.5">
                      {v.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-white group-hover:text-brand-500 transition-colors">{v.title}</h5>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{v.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="p-4 bg-brand-500/5 border border-brand-500/10 rounded-2xl text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-xs text-brand-300 font-medium">Looking for a creative video editor or digital operations expert? No project is too complex. Let's create it.</span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
