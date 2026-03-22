"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import dynamic from "next/dynamic";

const IconCloud = dynamic(() => import("@/components/ui/interactive-icon-cloud").then(m => m.IconCloud), { ssr: false });
import { Cpu, PenTool, Network } from "lucide-react";

type SkillItem = {
  name: string;
  icon?: string;
  invert?: boolean;
  LucideIcon?: any;
};

type SkillCategory = {
  title: string;
  skills: SkillItem[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: "java/java-original.svg" },
      { name: "C++", icon: "cplusplus/cplusplus-original.svg" },
      { name: "Python", icon: "python/python-original.svg" },
      { name: "JavaScript", icon: "javascript/javascript-original.svg" },
      { name: "PHP", icon: "php/php-original.svg" },
      { name: "HTML5", icon: "html5/html5-original.svg" },
      { name: "CSS3", icon: "css3/css3-original.svg" }
    ]
  },
  {
    title: "Libraries & Frameworks",
    skills: [
      { name: "React.js", icon: "react/react-original.svg" },
      { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "express/express-original.svg", invert: true },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
      { name: "Bootstrap", icon: "bootstrap/bootstrap-original.svg" }
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql/mysql-original.svg" },
      { name: "MongoDB", icon: "mongodb/mongodb-original.svg" }
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "VS Code", icon: "vscode/vscode-original.svg" },
      { name: "Git", icon: "git/git-original.svg" },
      { name: "GitHub", icon: "github/github-original.svg", invert: true }
    ]
  }
];

const slugs = [
  "java", "cplusplus", "python", "javascript", "php", "html5", "css3",
  "react", "nodedotjs", "express", "tailwindcss", "bootstrap",
  "mysql", "mongodb", "vscode", "git", "github"
];

export function SkillsSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  return (
    <section
      id="skills"
      className="relative py-12 md:py-16 flex items-center justify-center overflow-hidden"
      ref={container}
    >
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <SectionHeader number="05" title="SKILLS" heading="What I " emphasize="Build With" className="mb-2 md:mb-4" />
          
          <div className="mt-2 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Column - Tags */}
            <div className="flex flex-col justify-center relative overflow-hidden">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Technical Arsenal</h3>
                <p className="text-white/50 text-sm">
                  The tools, languages, and frameworks I use to bring ideas to life.
                </p>
              </motion.div>
              
              <div className="flex flex-col gap-5">
                {skillCategories.map((category) => (
                  <div key={category.title} className="flex flex-col gap-2.5">
                    <h4 className="text-white/80 font-medium text-base md:text-lg">{category.title}</h4>
                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <div 
                          key={skill.name}
                          className="flex items-center gap-2 bg-[#0a0a0f] border border-transparent hover:border-white/20 transition-colors rounded-md px-3 py-1.5 group cursor-default shadow-lg"
                        >
                          {skill.icon ? (
                            <img 
                              src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}`} 
                              alt={skill.name} 
                              className={`w-3.5 h-3.5 group-hover:scale-110 transition-transform ${skill.invert ? 'invert opacity-80' : ''}`} 
                              draggable={false}
                            />
                          ) : skill.LucideIcon ? (
                            <skill.LucideIcon className="w-3.5 h-3.5 text-white/70 group-hover:scale-110 transition-transform" />
                          ) : null}
                          <span className="text-xs md:text-sm text-white/90 font-medium tracking-wide">{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Icon Cloud */}
            <div className="flex justify-center lg:justify-end items-start relative lg:-mt-12 lg:translate-x-12">
              <IconCloud iconSlugs={slugs} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
