"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { Timeline } from "@/components/ui/timeline";
import { SectionHeader } from "@/components/ui/section-header";

export function EducationSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  const timelineData = [
    {
      title: "TRAINING PROGRAM",
      content: (
        <div>
          <p className="text-white font-semibold text-lg md:text-xl mb-1">
            Data Structures and Algorithms
          </p>
          <p className="text-white/80 text-sm md:text-base font-medium mb-1">
            Specialized Certification Training
          </p>
          <p className="text-white/60 text-sm md:text-sm mb-4 font-light leading-relaxed">
            Completed a focused training program on advanced data structures, problem-solving, and algorithmic efficiency.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">TRAINING</span>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">DATA STRUCTURES</span>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">ALGORITHMS</span>
          </div>
        </div>
      )
    },
    {
      title: "AUG 2023 - PRESENT",
      content: (
        <div>
          <p className="text-white font-semibold text-lg md:text-xl mb-1">
            Lovely Professional University
          </p>
          <p className="text-white/80 text-sm md:text-base font-medium mb-1">
            Bachelor of Technology · Computer Science & Engineering
          </p>
          <p className="text-white/60 text-sm md:text-sm mb-4 font-light leading-relaxed">
            CGPA: 6.52
          </p>
          <div className="flex gap-2">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">EDUCATION</span>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">PUNJAB, INDIA</span>
          </div>
        </div>
      )
    },
    {
      title: "MAR 2021 - MAY 2023",
      content: (
        <div>
          <p className="text-white font-semibold text-lg md:text-xl mb-1">
            Sasi Junior College
          </p>
          <p className="text-white/80 text-sm md:text-base font-medium mb-1">
            Intermediate (MPC)
          </p>
          <p className="text-white/60 text-sm md:text-sm mb-4 font-light leading-relaxed">
            Percentage: 98%
          </p>
          <div className="flex gap-2">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">EDUCATION</span>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">ANDHRA PRADESH</span>
          </div>
        </div>
      )
    },
    {
      title: "MAR 2020 - MAY 2021",
      content: (
        <div>
          <p className="text-white font-semibold text-lg md:text-xl mb-1">
            Pragathi High School
          </p>
          <p className="text-white/80 text-sm md:text-base font-medium mb-1">
            Matriculation (10th Standard)
          </p>
          <p className="text-white/60 text-sm md:text-sm mb-4 font-light leading-relaxed">
            Percentage: 94%
          </p>
          <div className="flex gap-2">
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">EDUCATION</span>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 text-white/50">ANDHRA PRADESH</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section
      id="education"
      className="relative pt-8 md:pt-12 pb-16 md:pb-24 flex items-center justify-center overflow-hidden"
      ref={container}
    >
      <div className="absolute inset-0 z-0 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <SectionHeader number="02" title="EDUCATION" heading="My " emphasize="Journey" />
          
          <div className="mt-2 w-full">
            <Timeline data={timelineData} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
