"use client";

import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Github, ExternalLink, ArrowRight } from "lucide-react";

export type Project = {
  id: string | number;
  name: string;
  description: string;
  imageSrc: string;
  tags: string[];
  sourceCode?: string;
  liveDemo?: string;
};

interface ProjectSliderProps {
  projects: Project[];
  className?: string;
}

export const ProjectSlider = ({
  projects,
  className,
}: ProjectSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const activeProject = projects[currentIndex];

  const nextProject = () => setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  const prevProject = () => setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  const displayedMobileProjects = showAllMobile ? projects : projects.slice(0, 2);

  return (
    <div
      className={cn(
        "relative w-full text-white font-sans",
        className
      )}
    >
        {/* === Mobile Dynamic View (NEW THEME) === */}
        <div className="flex lg:hidden flex-col gap-8 w-full mt-4">
          {displayedMobileProjects.map((project, idx) => (
            <div key={project.id} className="flex flex-col relative rounded-3xl overflow-hidden border border-white/10 bg-[#050505] shadow-2xl">
              {/* Image Banner */}
              <div className="relative w-full h-[250px] overflow-hidden">
                <img
                  src={project.imageSrc}
                  alt={project.name}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-transparent pointer-events-none" />
              </div>

              {/* Content Body */}
              <div className="p-6 relative z-10 -mt-20">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[9px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-white/80">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-3xl font-light tracking-tighter text-white mb-2">
                  {project.name}
                </h3>
                <p className="text-white/50 font-light text-sm line-clamp-3 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.sourceCode && (
                    <a href={project.sourceCode} target="_blank" rel="noreferrer" className="flex-1 flex justify-center items-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 active:scale-[0.98] transition-all text-[10px] uppercase tracking-widest text-white">
                      Code <Github className="w-3 h-3" />
                    </a>
                  )}
                  {project.liveDemo && project.liveDemo !== "#" && (
                    <a href={project.liveDemo} target="_blank" rel="noreferrer" className="flex-1 flex justify-center items-center gap-2 px-4 py-3 rounded-xl border border-transparent bg-white text-black hover:bg-white/90 active:scale-[0.98] transition-all text-[10px] font-bold uppercase tracking-widest">
                      Live <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
          {projects.length > 2 && (
            <button
              onClick={() => setShowAllMobile(!showAllMobile)}
              className="w-full py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-mono uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 mt-2 group outline-none"
            >
              {showAllMobile ? "View Less" : "View More"} 
              <ChevronRight className={cn("w-4 h-4 transition-transform duration-300", showAllMobile ? "-rotate-90" : "rotate-90 group-hover:translate-y-1")} />
            </button>
          )}
        </div>

        {/* === Desktop Dynamic Display === */}
        <div className="hidden lg:flex flex-row gap-6 h-full items-stretch lg:h-[480px] w-full">
          {/* Main Dynamic Display */}
          <div className="flex-1 order-1 flex flex-col relative rounded-none lg:rounded-[2rem] overflow-hidden border border-white/10 bg-[#030303] shadow-[0_0_50px_rgba(0,0,0,0.5)] group h-[400px] lg:h-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={activeProject.imageSrc}
                alt={activeProject.name}
                initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                loading="eager"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen transition-transform duration-[20s] group-hover:scale-110"
              />
            </AnimatePresence>
            
            {/* Subtle vignette and gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-[2rem] pointer-events-none" />
            
            {/* Ultrathin Navigation Arrows */}
            <div className="absolute top-6 right-6 flex gap-3 pointer-events-auto z-20">
              <button 
                onClick={prevProject}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 hover:bg-white/5 backdrop-blur-xl transition-all"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={nextProject}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 hover:bg-white/5 backdrop-blur-xl transition-all"
                aria-label="Next project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full lg:w-4/5 pointer-events-none z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  className="pointer-events-auto flex flex-col gap-3 md:gap-4"
                >
                  {/* Ultrathin Tags */}
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag, i) => (
                      <span key={i} className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.2em] px-3 md:px-4 py-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-white/60">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Typography: Ultrathin & Elegant */}
                  <h3 className="text-3xl md:text-5xl font-light tracking-tighter text-white">
                    {activeProject.name}
                  </h3>
                  
                  <p className="text-white/50 font-light leading-relaxed max-w-xl text-xs md:text-sm line-clamp-2 md:line-clamp-none">
                    {activeProject.description}
                  </p>
                  
                  {/* Ultrathin CTA Buttons */}
                  <div className="flex flex-wrap gap-3 mt-1">
                    {activeProject.sourceCode && (
                      <a href={activeProject.sourceCode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-transparent hover:bg-white/5 transition-all text-[10px] md:text-xs uppercase tracking-widest text-white/70 hover:text-white">
                        Source Code <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                    {activeProject.liveDemo && activeProject.liveDemo !== "#" && (
                      <a href={activeProject.liveDemo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/10 backdrop-blur-xl hover:bg-white/20 transition-all text-[10px] md:text-xs uppercase tracking-widest text-white">
                        Live Demo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar List */}
          <div className="w-full lg:w-[350px] shrink-0 order-2 flex flex-col h-[350px] lg:h-full rounded-[1.5rem] lg:rounded-[2rem] border border-white/10 bg-[#050505]/40 backdrop-blur-3xl p-4 lg:p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] uppercase text-white/40">
                Project Index
              </h3>
              <span className="text-[9px] font-mono text-white/30 border border-white/10 px-2 py-0.5 rounded-full">
                {projects.length}
              </span>
            </div>
            
            <div className="flex flex-col gap-2 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent h-full pb-2">
              {projects.map((project, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={project.id}
                    onClick={() => setCurrentIndex(index)}
                    className={cn(
                      "relative flex items-center gap-3 p-2.5 rounded-2xl transition-all duration-500 text-left w-full group overflow-hidden",
                      isActive 
                        ? "bg-white/5 shadow-2xl" 
                        : "bg-transparent hover:bg-white/[0.02]"
                    )}
                  >
                    {/* Active Indicator Line */}
                    {isActive && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute left-0 top-3 bottom-3 w-[2px] bg-white rounded-r-full"
                      />
                    )}

                    <div className={cn(
                      "relative w-12 h-12 md:w-14 md:h-14 shrink-0 overflow-hidden rounded-xl transition-all duration-500",
                      isActive ? "opacity-100 ring-1 ring-white/20" : "opacity-40 group-hover:opacity-70 grayscale group-hover:grayscale-0"
                    )}>
                      <img
                        src={project.imageSrc}
                        alt={project.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex-col overflow-hidden">
                      <h4 className={cn(
                        "font-light tracking-tight text-xs md:text-sm mb-1 truncate transition-colors duration-300",
                        isActive ? "text-white" : "text-white/40 group-hover:text-white/80"
                      )}>
                        {project.name}
                      </h4>
                      <p className="text-[9px] md:text-[10px] font-light text-white/30 line-clamp-1 truncate">
                        {project.tags.join(" · ")}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
    </div>
  );
};
