/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Sliders, CheckCircle2 } from "lucide-react";
import { SkillCategory } from "../types";

interface SkillsProps {
  skillCategories: SkillCategory[];
}

interface Scenario {
  id: string;
  name: string;
  description: string;
  requiredSkills: string[];
}

export default function Skills({ skillCategories }: SkillsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeScenario, setActiveScenario] = useState<string>("default");

  const scenarios: Scenario[] = [
    {
      id: "default",
      name: "High-End Video Production",
      description: "Professional editing with dynamic cutting, color grading, and custom effects.",
      requiredSkills: ["Adobe Premiere Pro", "DaVinci Resolve", "Filmora", "FL Studio"]
    },
    {
      id: "social",
      name: "Social Media Campaigns",
      description: "Fast-paced content tailored for platforms with custom creatives and punchy edits.",
      requiredSkills: ["CapCut", "VN", "Canva", "Graphic Design Tools", "BandLab"]
    },
    {
      id: "operations",
      name: "Digital Ops & Management",
      description: "Handling online portals, documentation, and accounting effectively.",
      requiredSkills: ["Online Portals", "Digital Documentation", "Tally Prime & Busy (with GST)", "Technical Support"]
    },
    {
      id: "drone",
      name: "Aerial Videography",
      description: "Capturing and editing stunning drone footage utilizing certified drone operations.",
      requiredSkills: ["Drone Piloting (DGCA Certified)", "Adobe Premiere Pro", "DaVinci Resolve"]
    }
  ];

  const getFilteredCategories = () => {
    if (selectedCategory === "all") return skillCategories;
    return skillCategories.filter((cat) => cat.id === selectedCategory);
  };

  const getTierAndColor = (level: number) => {
    if (level >= 95) return { tier: "Expert Elite", bg: "bg-brand-500/10 text-brand-500 border-brand-500/30 neon-glow" };
    if (level >= 90) return { tier: "Advanced Pro", bg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" };
    return { tier: "Highly Proficient", bg: "bg-[#081b29] text-neutral-400 border-neutral-700/50" };
  };

  const isSkillHighlighted = (skillName: string) => {
    if (activeScenario === "default" && selectedCategory !== "all") return false;
    const scenario = scenarios.find((s) => s.id === activeScenario);
    return scenario ? scenario.requiredSkills.includes(skillName) : false;
  };

  return (
    <section id="skills" className="py-20 bg-[#081b29] relative border-b border-brand-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#00eeff] mb-2 flex items-center justify-center gap-1.5">
            <Award size={14} />
            02 // Technical Skills
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Professional Competency Grid
          </h3>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Interactive skill metrics calculated from active project delivery hours. Toggled and filtered in real-time.
          </p>
          <div className="h-[2px] bg-brand-500/20 w-16 mx-auto mt-4"></div>
        </motion.div>

        {/* Live Architecture Planner Sub-widget (Highly Tactical Interactivity) */}
        <motion.div 
          className="bg-[#0c2030] border border-brand-500/25 shadow-xl rounded-2xl p-5 mb-12 max-w-4xl mx-auto text-left"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-[#00eeff]/10">
            <div>
              <h4 className="font-display font-bold text-sm text-white uppercase tracking-wide flex items-center gap-1.5">
                <Sliders size={16} className="text-brand-500" />
                Scenario Skill Highlighter
              </h4>
              <p className="text-xs text-neutral-450 mt-1">
                Select a target system requirement below to instantly illuminate the architectural skills essential for its success.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {scenarios.map((sc) => (
                <button
                  key={sc.id}
                  id={`scenario-btn-${sc.id}`}
                  onClick={() => {
                    setActiveScenario(sc.id);
                    setSelectedCategory("all"); // Reset category filter to show all matches
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 border ${
                    activeScenario === sc.id
                      ? "bg-brand-500 text-[#081b29] border-brand-500 shadow-[0_0_15px_rgba(0,238,255,0.4)]"
                      : "bg-[#081b29] text-neutral-300 border-brand-500/20 hover:bg-brand-500/10 hover:text-white"
                  }`}
                >
                  {sc.name}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 bg-[#081b29]/80 rounded-lg border border-brand-500/15 flex gap-2.5 items-start">
            <CheckCircle2 size={16} className="text-brand-500 mt-0.5 shrink-0" />
            <div className="text-xs text-neutral-300 leading-relaxed overflow-hidden relative w-full h-5">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={activeScenario}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-x-0 top-0"
                >
                  <span className="font-bold text-[#00eeff]">Highlighted Scenario Needs: </span>
                  {scenarios.find((s) => s.id === activeScenario)?.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Categories Tab Toggles */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-10 max-w-2xl mx-auto">
          <button
            id="skill-cat-all"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold tracking-tight uppercase cursor-pointer transition-all relative ${
              selectedCategory === "all"
                ? "bg-brand-500 text-[#081b29] shadow-[0_0_15px_rgba(0,238,255,0.3)] font-extrabold"
                : "bg-[#0c2030] text-neutral-300 border border-brand-500/10 hover:text-white hover:bg-[#112d41]"
            }`}
          >
            Show All Stack
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              id={`skill-cat-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-tight uppercase cursor-pointer transition-all relative ${
                selectedCategory === cat.id
                  ? "bg-brand-500 text-[#081b29] shadow-[0_0_15px_rgba(0,238,255,0.3)] font-extrabold"
                  : "bg-[#0c2030] text-neutral-300 border border-brand-500/10 hover:text-white hover:bg-[#112d41]"
              }`}
            >
              {cat.categoryName.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Main Grid View */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
          layout="position"
        >
          <AnimatePresence mode="popLayout">
            {getFilteredCategories().map((cat) => (
              <motion.div
                key={cat.id}
                id={`skill-block-${cat.id}`}
                className="bg-[#0c2030] border border-brand-500/15 rounded-3xl p-6 sm:p-8 shadow-xl text-left"
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              >
                <div className="flex items-start justify-between mb-4 pb-3 border-b border-brand-500/10">
                  <div>
                    <h4 className="font-display font-bold text-lg text-white tracking-tight leading-none">
                      {cat.categoryName}
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">{cat.description}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-brand-500 uppercase tracking-widest bg-[#081b29] px-2 py-1 rounded border border-brand-500/20">
                    {cat.id}
                  </span>
                </div>

                {/* Grid of actual skills inside this category */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => {
                    const isHighlighted = isSkillHighlighted(skill.name);
                    const badgeInfo = getTierAndColor(skill.level);

                    return (
                      <div
                        key={skill.name}
                        id={`skill-item-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                        className={`space-y-2 p-2.5 rounded-xl transition-all duration-300 border ${
                          isHighlighted
                            ? "bg-[#00eeff]/5 border-brand-500/50 shadow-[0_0_15px_rgba(0,238,255,0.05)]"
                            : "bg-transparent border-transparent"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className={`font-bold text-sm ${isHighlighted ? "text-brand-500 font-extrabold neon-glow" : "text-white"}`}>
                                {skill.name}
                              </span>
                              {isHighlighted && (
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping"></span>
                              )}
                            </div>
                            <div className="text-[10px] text-neutral-400 font-mono mt-0.5">
                              EXPERIENCE OF {skill.yearsOfExp}Y IN THIS TOOL
                            </div>
                          </div>

                          {/* Level/tier indicator */}
                          <span className={`text-[10px] font-bold tracking-wide px-2 py-0.5 rounded border leading-none shrink-0 ${badgeInfo.bg}`}>
                            {badgeInfo.tier}
                          </span>
                        </div>

                        {/* Meter bar */}
                        <div className="relative h-2 w-full bg-[#081b29] rounded-full overflow-hidden mt-1">
                          <motion.div
                            className={`absolute top-0 bottom-0 left-0 rounded-full ${
                              isHighlighted ? "bg-brand-500 shadow-[0_0_10px_#00eeff]" : "bg-neutral-500"
                            }`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease: "easeOut", delay: 0.05 }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
