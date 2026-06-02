/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, MapPin, Calendar, BookOpen, Award, ChevronDown } from "lucide-react";
import { EducationItem } from "../types";

interface EducationProps {
  educationList: EducationItem[];
}

export default function Education({ educationList }: EducationProps) {
  const [activeAccordionId, setActiveAccordionId] = useState<string | null>("edu-1");

  const toggleAccordion = (id: string) => {
    setActiveAccordionId(activeAccordionId === id ? null : id);
  };

  return (
    <section id="education" className="py-20 bg-[#081b29] relative border-b border-brand-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#00eeff] mb-2 flex items-center justify-center gap-1.5">
            <GraduationCap size={14} />
            04 // Scholastic Records
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Education & Certifications
          </h3>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Credited qualifications, specializations, and honors. Focus on engineering systems and interface layout.
          </p>
          <div className="h-[2px] bg-brand-500/20 w-16 mx-auto mt-4"></div>
        </motion.div>

        {/* Chronological double cards */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {educationList.map((edu, idx) => {
            const isExpanded = activeAccordionId === edu.id;

            return (
              <motion.div
                key={edu.id}
                id={`edu-card-${edu.id}`}
                className="bg-[#0c2030] border border-brand-500/15 rounded-3xl p-6 sm:p-7 shadow-xl hover:border-brand-500/40 transition-all flex flex-col justify-between"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1, type: "spring", stiffness: 150, damping: 15 }}
                whileHover={{ y: -4, boxShadow: "0 0 25px rgba(0,238,255,0.05)" }}
              >
                <div>
                  {/* Top degree heading */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-3 items-start">
                      <motion.div 
                        className="p-2.5 bg-brand-500/5 border border-brand-500/15 rounded-xl text-brand-500 mt-1 shrink-0 shadow-[0_0_10px_rgba(0,238,255,0.1)]"
                        whileHover={{ scale: 1.1, rotate: -5 }}
                      >
                        <GraduationCap size={20} />
                      </motion.div>
                      <div>
                        {edu.institutionUrl ? (
                          <a
                            id={`edu-link-${edu.id}`}
                            href={edu.institutionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-display font-bold text-base text-white hover:text-brand-500 transition-colors"
                          >
                            {edu.institution}
                          </a>
                        ) : (
                          <h4 className="font-display font-bold text-base text-white">{edu.institution}</h4>
                        )}
                        <p className="text-brand-500 font-bold text-sm mt-0.5">{edu.degree}</p>
                      </div>
                    </div>
                  </div>

                  {/* Meta items */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs font-mono text-neutral-400 font-medium pb-4 border-b border-brand-500/10">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-[#00eeff]" />
                      {edu.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} className="text-[#00eeff]" />
                      {edu.location}
                    </span>
                    {edu.grade && (
                      <span className="px-2 py-0.5 bg-[#081b29] text-brand-300 rounded border border-brand-500/10">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  {/* Coursework & Honors Accordion */}
                  <div className="mt-4">
                    <button
                      id={`edu-accordion-btn-${edu.id}`}
                      onClick={() => toggleAccordion(edu.id)}
                      className="w-full flex items-center justify-between text-xs font-bold text-neutral-300 uppercase tracking-wider font-mono cursor-pointer hover:text-brand-500 transition-colors"
                    >
                      <span className="flex items-center gap-1">
                        <BookOpen size={12} />
                        Syllabus & Special Honors
                      </span>
                      <ChevronDown size={14} className={`transform transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div 
                          id={`edu-accordion-box-${edu.id}`} 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden mt-4 space-y-4"
                        >
                          
                          {/* Coursework chips */}
                          {edu.relevantCoursework && (
                            <div className="space-y-1.5">
                              <h5 className="text-[10px] font-bold text-neutral-450 uppercase tracking-widest font-mono">Specialized Courses:</h5>
                              <div className="flex flex-wrap gap-1">
                                {edu.relevantCoursework.map((course) => (
                                  <motion.span
                                    key={course}
                                    id={`edu-${edu.id}-course-${course.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                                    className="text-[10px] font-mono font-bold bg-[#081b29] text-brand-300 px-2 py-1 rounded border border-brand-500/10 cursor-pointer"
                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 238, 255, 0.05)" }}
                                  >
                                    {course}
                                  </motion.span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Achievements list */}
                          {edu.achievements && (
                            <div className="space-y-1.5 mt-3">
                              <h5 className="text-[10px] font-bold text-neutral-450 uppercase tracking-widest font-mono">Scholastic Honors:</h5>
                              <ul className="space-y-2 text-xs text-neutral-300 leading-relaxed">
                                {edu.achievements.map((achievement, aIdx) => (
                                  <li key={aIdx} className="flex gap-2">
                                    <Award size={12} className="text-brand-500 mt-0.5 shrink-0" />
                                    <span>{achievement}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Print bottom detail */}
                <div className="mt-6 pt-3 border-t border-brand-500/10 text-right">
                  <span className="text-[9px] font-mono font-bold text-brand-500 uppercase tracking-widest">
                    ALUMNUS ID // EXP 2026
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
