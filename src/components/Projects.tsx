/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, ExternalLink, Github, X, Sparkles, Code } from "lucide-react";
import { ProjectItem } from "../types";

interface ProjectsProps {
  projectList: ProjectItem[];
}

export default function Projects({ projectList }: ProjectsProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 bg-[#0a1128] relative border-b border-brand-500/10">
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
            <FolderGit2 size={14} />
            06 // Selected Projects
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Selected Works & Case Diaries
          </h3>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Practical systems engineered with clean design principles, complete with structural highlights and tech specifications.
          </p>
          <div className="h-[2px] bg-brand-500/20 w-16 mx-auto mt-4"></div>
        </motion.div>



        {/* Grid of Projects with active Layout sorting animations */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          layout="position"
        >
          <AnimatePresence mode="popLayout">
            {projectList.map((proj) => (
              <motion.div
                key={proj.id}
                id={`project-card-${proj.id}`}
                className="bg-[#0c2030] border border-brand-500/15 rounded-3xl overflow-hidden shadow-xl hover:border-brand-500/40 group flex flex-col justify-between transition-all"
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                whileHover={{ y: -6, boxShadow: "0 0 25px rgba(0,238,255,0.05)" }}
              >
                <div>
                  {/* Project Image Panel */}
                  <div className="relative aspect-video bg-[#081b29] overflow-hidden">
                    {proj.video ? (
                      <video
                        src={proj.video}
                        className="object-cover w-full h-full scale-100 group-hover:scale-104 transition-transform duration-500"
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    ) : (
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="object-cover w-full h-full scale-100 group-hover:scale-104 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    {proj.featured && (
                      <span className="absolute top-3 left-3 bg-brand-500 text-[#081b29] font-extrabold text-[9px] px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-md">
                        <Sparkles size={8} /> FEATURED CASE
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 bg-[#081b29]/90 backdrop-blur-xs text-[#00eeff] text-[9px] font-bold px-2 py-0.5 rounded border border-brand-500/20">
                      {proj.category}
                    </span>
                  </div>

                  {/* Card copy */}
                  <div className="p-5 text-left">
                    <h4 className="font-display font-bold text-base text-white group-hover:text-brand-500 transition-colors leading-tight">
                      {proj.title}
                    </h4>
                    <p className="text-neutral-300 text-xs leading-relaxed mt-2 line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                </div>

                {/* Action area */}
                <div className="px-5 pb-5 pt-0 text-left">
                  <div className="flex flex-wrap gap-1 mb-4 h-12 overflow-hidden items-start">
                    {proj.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono font-bold bg-[#081b29] text-brand-300 px-2 py-0.5 rounded-md border border-brand-500/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.technologies.length > 3 && (
                      <span className="text-[8px] font-mono bg-[#081b29] text-neutral-400 px-1.5 py-0.5 rounded border border-brand-500/5">
                        +{proj.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="border-t border-brand-500/10 pt-3 flex items-center justify-between">
                    <button
                      id={`project-details-btn-${proj.id}`}
                      onClick={() => setActiveProject(proj)}
                      className="text-xs font-bold text-[#00eeff] hover:text-white transition-colors cursor-pointer"
                    >
                      Study Brief Case
                    </button>
                    
                    <div className="flex items-center gap-2">
                      {proj.githubUrl && (
                        <motion.a
                          id={`project-${proj.id}-github`}
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener"
                          whileHover={{ scale: 1.15 }}
                          className="p-1.5 text-neutral-400 hover:text-brand-500 hover:bg-[#081b29] rounded border border-transparent hover:border-brand-500/10"
                          title="GitHub Code"
                        >
                          <Github size={14} />
                        </motion.a>
                      )}
                      {proj.demoUrl && (
                        <motion.a
                          id={`project-${proj.id}-demo`}
                          href={proj.demoUrl}
                          whileHover={{ scale: 1.15 }}
                          className="p-1.5 text-neutral-400 hover:text-brand-500 hover:bg-[#081b29] rounded border border-transparent hover:border-brand-500/10"
                          title="Demo Live Preview"
                        >
                          <ExternalLink size={14} />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project details Modal with spring entries */}
        <AnimatePresence>
          {activeProject && (
            <div id="project-details-modal" className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              
              {/* Overlay Backdrop */}
              <motion.div 
                className="absolute inset-0 bg-[#081b29]/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
              />

              {/* Modal Container */}
              <motion.div 
                className="relative bg-[#0c2030] rounded-3xl border border-brand-500/25 shadow-2xl max-w-2xl w-full overflow-hidden z-10 text-white"
                initial={{ scale: 0.94, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 15 }}
                transition={{ type: "spring", stiffness: 280, damping: 25 }}
              >
                {/* Cover picture component */}
                <div className="relative aspect-video bg-[#081b29] overflow-hidden">
                  {activeProject.video ? (
                    <video
                      src={activeProject.video}
                      className="object-cover w-full h-full animate-fadeIn"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                    />
                  ) : (
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="object-cover w-full h-full animate-fadeIn"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <button
                    id="close-project-modal"
                    onClick={() => setActiveProject(null)}
                    className="absolute top-4 right-4 p-2 bg-brand-500 hover:bg-[#00cce0] text-[#081b29] rounded-full transition-colors cursor-pointer shadow-lg"
                  >
                    <X size={16} />
                  </button>
                  <span className="absolute bottom-4 left-4 bg-brand-500 text-[#081b29] text-xs font-bold px-3 py-1 rounded shadow-md">
                    {activeProject.category} // CASE STUDY
                  </span>
                </div>

                {/* Descriptive specifications brief */}
                <div className="p-6 sm:p-8 text-left space-y-5">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-white leading-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-[#00eeff] text-xs font-mono uppercase tracking-widest mt-1.5 neon-glow">
                      TECHNICAL ARCHITECTURE BRIEF
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-neutral-200 text-sm leading-relaxed font-sans">
                      {activeProject.details}
                    </p>
                  </div>

                  {/* Tech requirements indicators */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono font-bold bg-[#081b29] text-brand-300 px-3 py-1 rounded-lg border border-brand-500/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Modal operations tray */}
                  <div className="flex items-center justify-between border-t border-brand-500/10 pt-5 mt-2">
                    <div className="flex gap-2">
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener"
                          className="px-4 py-2 bg-[#081b29] hover:bg-white/5 text-neutral-300 hover:text-white border border-brand-500/10 hover:border-brand-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-300"
                        >
                          <Github size={14} />
                          Inspect Codebase
                        </a>
                      )}
                      {activeProject.demoUrl && (
                        <a
                          href={activeProject.demoUrl}
                          className="px-4 py-2 border-2 border-[#00eeff] hover:bg-[#00eeff] text-[#00eeff] hover:text-[#081b29] rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-300"
                        >
                          <Code size={13} />
                          Launch Experience
                        </a>
                      )}
                    </div>

                    <button
                      id="modal-project-close-btn"
                      onClick={() => setActiveProject(null)}
                      className="text-xs font-bold text-neutral-400 hover:text-white transition-colors uppercase cursor-pointer"
                    >
                      Close Brief
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
