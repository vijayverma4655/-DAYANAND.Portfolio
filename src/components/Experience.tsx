/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Calendar, MapPin, ExternalLink, Check, ChevronRight } from "lucide-react";
import { ExperienceItem } from "../types";

interface ExperienceProps {
  experienceList: ExperienceItem[];
}

export default function Experience({ experienceList }: ExperienceProps) {
  const [selectedTechFilter, setSelectedTechFilter] = useState<string | null>(null);
  const [expandedPositionId, setExpandedPositionId] = useState<string | null>("exp-1");

  // Collect all unique technologies across all jobs
  const allUniqueTechs = Array.from(
    new Set(experienceList.flatMap((exp) => exp.technologies))
  ).sort();

  const handleTechClick = (techName: string) => {
    if (selectedTechFilter === techName) {
      setSelectedTechFilter(null); // click again to clear
    } else {
      setSelectedTechFilter(techName);
    }
  };

  const getFilteredExperience = () => {
    if (!selectedTechFilter) return experienceList;
    return experienceList.filter((exp) => exp.technologies.includes(selectedTechFilter));
  };

  return (
    <section id="experience" className="py-20 bg-[#0a1128] relative border-b border-brand-500/10">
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
            <Briefcase size={14} />
            03 // Career History
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Professional Experience Timeline
          </h3>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Chronological log of full-stack engineering cycles and infrastructure delivery roles. Filtered by active tech tags.
          </p>
          <div className="h-[2px] bg-brand-500/20 w-16 mx-auto mt-4"></div>
        </motion.div>

        {/* Interactive Tech Badge Pool for Filtration */}
        <motion.div 
          className="mb-12 bg-[#0c2030] rounded-2xl p-5 border border-brand-500/15 max-w-4xl mx-auto text-left shadow-xl"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex items-center justify-between gap-4 mb-3 pb-3 border-b border-brand-500/10">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
              Filter roles by active technology:
            </span>
            {selectedTechFilter && (
              <button
                id="clear-tech-filter"
                onClick={() => setSelectedTechFilter(null)}
                className="text-xs font-bold text-brand-500 hover:text-[#00eeff] underline cursor-pointer"
              >
                Clear Filter
              </button>
            )}
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {allUniqueTechs.map((tech) => (
              <button
                key={tech}
                id={`tech-filter-${tech.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                onClick={() => handleTechClick(tech)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 border flex items-center gap-1 leading-none ${
                  selectedTechFilter === tech
                    ? "bg-brand-500 text-[#081b29] border-brand-500 font-extrabold shadow-[0_0_15px_rgba(0,238,255,0.4)] scale-102"
                    : "bg-[#081b29] text-neutral-300 border-brand-500/10 hover:border-brand-500/40 hover:text-white"
                }`}
              >
                {selectedTechFilter === tech && <Check size={10} strokeWidth={3} className="text-[#081b29] animate-scaleUp" />}
                {tech}
              </button>
            ))}
          </div>
          
          {selectedTechFilter && (
            <p className="text-[10px] text-brand-500 font-mono mt-3">
              * SHOWING WORK EXPERIENCE THAT UTILIZED "{selectedTechFilter.toUpperCase()}"
            </p>
          )}
        </motion.div>

        {/* Main Timeline Block */}
        <motion.div 
          className="max-w-3xl mx-auto relative pl-4 sm:pl-8 border-l border-brand-500/10 text-left"
          layout="position"
        >
          <AnimatePresence mode="popLayout">
            {getFilteredExperience().length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 p-6 bg-[#0c2030] rounded-2xl border border-brand-500/15"
              >
                <span className="text-neutral-400 font-mono text-sm leading-relaxed block">
                  NO ROLES DISCOVERED FOR THE FILTER "{selectedTechFilter}".
                </span>
                <button
                  onClick={() => setSelectedTechFilter(null)}
                  className="mt-3 px-4 py-2 bg-brand-500 text-[#081b29] font-bold rounded-lg text-xs hover:bg-white cursor-pointer transition-all"
                >
                  Reset Technology Filter
                </button>
              </motion.div>
            ) : (
              getFilteredExperience().map((exp) => {
                const isExpanded = expandedPositionId === exp.id;
                
                return (
                  <motion.div
                    key={exp.id}
                    id={`exp-card-${exp.id}`}
                    className="mb-12 relative group"
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  >
                    {/* Outer timeline locator dot with hover expansion */}
                    <div className={`absolute -left-[21px] sm:-left-[37px] top-1.5 w-[12px] h-[12px] rounded-full border-2 transition-all duration-300 group-hover:scale-125 ${
                      exp.isCurrent
                        ? "border-[#00eeff] bg-[#081b29] ring-4 ring-[#00eeff]/10"
                        : "border-neutral-500 bg-[#081b29] ring-4 ring-neutral-500/10"
                    }`}></div>

                    <div className="bg-[#0c2030] border border-brand-500/15 rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-[0_0_20px_rgba(0,238,255,0.05)] hover:border-brand-500/30 transition-all">
                      
                      {/* Header meta data */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-brand-500/10 pb-3">
                        <div>
                          {exp.companyUrl ? (
                            <a
                              id={`exp-link-${exp.id}`}
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-brand-500 hover:text-white font-extrabold text-sm group/link"
                            >
                              {exp.company}
                              <ExternalLink size={12} className="ml-1 opacity-0 group-hover/link:opacity-100 transition-all text-brand-500" />
                            </a>
                          ) : (
                            <span className="text-neutral-400 font-semibold text-sm">{exp.company}</span>
                          )}
                          <h4 className="font-display text-lg font-bold text-white mt-0.5">{exp.role}</h4>
                        </div>

                        <div className="flex flex-col sm:items-end text-neutral-400 font-mono text-[11px] font-medium leading-normal shrink-0">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} className="text-[#00eeff]" />
                            {exp.duration}
                          </span>
                          <span className="flex items-center gap-1 sm:mt-1">
                            <MapPin size={11} className="text-[#00eeff]" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Achievements/Tasks Accordion with layout properties */}
                      <div className="mt-4">
                        <button
                          id={`exp-toggle-${exp.id}`}
                          onClick={() => setExpandedPositionId(isExpanded ? null : exp.id)}
                          className="w-full flex items-center justify-between text-neutral-300 hover:text-white text-xs font-bold uppercase tracking-wider font-mono cursor-pointer mb-3"
                        >
                          <span>Achievements & Tasks</span>
                          <ChevronRight size={14} className={`transform transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded ? (
                            <motion.div 
                              id={`exp-desc-box-${exp.id}`} 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <ul className="space-y-2.5 text-neutral-300 text-sm leading-relaxed pb-1">
                                {exp.description.map((bullet, bIdx) => (
                                  <li key={bIdx} className="flex gap-2">
                                    <span className="text-brand-500 mt-1 shrink-0 font-bold">&bull;</span>
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          ) : (
                            <p className="text-xs text-neutral-400 font-medium tracking-tight">
                              {exp.description[0].substring(0, 95)}... <span className="text-brand-500 font-bold hover:underline cursor-pointer">Read all items</span>
                            </p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Applied Technologies list */}
                      <div className="mt-4 pt-4 border-t border-brand-500/10 flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            id={`exp-${exp.id}-tech-${tech.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                            onClick={() => handleTechClick(tech)}
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                              selectedTechFilter === tech
                                ? "bg-brand-500 text-[#081b29] font-extrabold"
                                : "bg-[#081b29] text-brand-300 border border-brand-500/15 hover:border-brand-500/40 hover:text-white"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </motion.div>
 
      </div>
    </section>
  );
}
