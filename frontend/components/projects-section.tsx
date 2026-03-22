"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectSlider, Project } from "@/components/ui/project-slider";

const PROJECTS: Project[] = [
  {
    id: "e-governance-chatbot",
    name: "ChatBot for E-Governance",
    description: "Engineered a full-stack e-governance chatbot handling predefined citizen queries for 24/7 information access. Integrated NLP-based query processing and APIs (~90% accuracy).",
    imageSrc: "/images/chatbot_egov.png",
    tags: ["React", "Node.js", "NLP", "MySQL"],
    sourceCode: "https://github.com/peddireddyrohith",
    liveDemo: "#"
  },
  {
    id: "career-counselling",
    name: "AI Career Counselling System",
    description: "Web-based system providing personalized career and course recommendations based on academic marks. Features an intuitive results dashboard.",
    imageSrc: "/images/career_counselling.png",
    tags: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
    sourceCode: "https://github.com/peddireddyrohith",
  },
  {
    id: "smart-hostel",
    name: "Smart Hostel Management",
    description: "A full-stack application designed to manage hostel and PG accommodations efficiently.",
    imageSrc: "/images/smart_hostel.png",
    tags: ["JavaScript", "Full-Stack"],
    sourceCode: "https://github.com/peddireddyrohith/smart-hostel",
    liveDemo: "#"
  },
  {
    id: "ytclone",
    name: "YouTube Clone",
    description: "A responsive YouTube UI clone built with modern web technologies.",
    imageSrc: "/images/youtube_clone.png",
    tags: ["JavaScript", "Frontend"],
    sourceCode: "https://github.com/peddireddyrohith/ytclone",
    liveDemo: "https://ytclone-ecru.vercel.app"
  },
  {
    id: "axioss",
    name: "Axioss Interface",
    description: "A responsive web interface assignment deployed seamlessly.",
    imageSrc: "/images/axioss_interface.png",
    tags: ["JavaScript", "Frontend", "UI"],
    sourceCode: "https://github.com/peddireddyrohith/axioss",
    liveDemo: "https://axioss-nine.vercel.app"
  }
];

export function ProjectsSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  return (
    <section
      id="projects"
      className="relative py-10 md:py-16 flex items-center justify-center overflow-hidden"
      ref={container}
    >
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col"
        >
          <SectionHeader number="06" title="PROJECTS" heading="Selected " emphasize="Works" className="mb-2" />
          
          <div className="mt-4">
            <ProjectSlider projects={PROJECTS} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
