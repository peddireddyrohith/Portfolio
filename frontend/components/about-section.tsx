"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useInView, motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { GithubIcon, TwitterIcon, LinkedinIcon, InstagramIcon, ArrowDownIcon } from "lucide-react";

export function AboutSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-20%" });

  return (
    <section
      id="about"
      className="relative pt-24 md:pt-32 pb-8 md:pb-12 flex flex-col justify-center overflow-hidden"
      ref={container}
    >
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-7xl">
        <SectionHeader number="01" title="ABOUT" heading="About " emphasize="Me" className="mb-2 md:mb-6" />

        <div className="flex flex-col lg:flex-row relative z-10 w-full mt-2 gap-8 lg:gap-16 items-center">
          {/* Left Column -> IMAGE */}
          <div className="w-full lg:w-1/2 relative flex items-center justify-center min-h-[300px] lg:min-h-[400px]">
            <Spotlight size={300} />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border-4 border-white/10 shadow-2xl z-10 group flex items-center justify-center overflow-hidden"
            >
              {/* Profile Photo */}
              <Image
                src="/images/rohith.jpg"
                alt="Rohith Peddireddy"
                fill
                className="object-cover object-top rounded-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                priority
              />
              {/* Hover glow overlay */}
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)" }}
              />
            </motion.div>
          </div>
          
          {/* Right Column -> TEXT */}
          <div className="flex flex-col gap-8 w-full lg:w-1/2 py-4 lg:py-8 justify-center">
            <motion.div
               className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl font-light text-left flex flex-col gap-4"
               initial={{ opacity: 0, y: 20 }}
               animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
               transition={{ duration: 0.8, delay: 0.2 }}
            >
               <p>
                 I&apos;m Rohith Peddireddy, a BTech Computer Science & Engineering student at Lovely Professional University (Batch 2023–2027) with a strong focus on Full Stack Web Development and the MERN stack. I am deeply interested in building robust, scalable applications that solve real-world problems.
               </p>
               <p>
                 Currently, I am actively building expertise in modern web technologies including React.js, Node.js, Express, and MongoDB, along with relational databases like MySQL. My goal is to become an innovative Full Stack Software Engineer, creating seamless, highly responsive, and accessible user interfaces backed by powerful server-side architectures.
               </p>
            </motion.div>
            
            <motion.div
              className="flex flex-wrap items-center gap-6 mt-4 pointer-events-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex items-center gap-4">
                <a href="https://github.com/peddireddyrohith" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all group pointer-events-auto">
                  <GithubIcon className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all group pointer-events-auto">
                  <TwitterIcon className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </a>
                <a href="https://www.linkedin.com/in/rohith-peddireddy/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all group pointer-events-auto">
                  <LinkedinIcon className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all group pointer-events-auto">
                  <InstagramIcon className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </a>
              </div>
              
              <a 
                href="https://drive.google.com/file/d/1AWQ8y5YT9fJJvpDhDs2jvlLJQRxdR9P4/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all text-sm tracking-widest uppercase font-semibold text-white/80 hover:text-white inline-flex items-center gap-3 group"
              >
                View Resume
                <ArrowDownIcon className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div 
           className="relative w-full flex flex-col items-center justify-center mt-8 md:mt-12"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 2, duration: 1 }}
        >
          <button 
            onClick={() => document.getElementById("education")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center group cursor-pointer focus:outline-none"
          >
            <span className="text-[9px] font-mono tracking-[0.2em] text-white/30 uppercase mb-4 group-hover:text-white/60 transition-colors">MY JOURNEY</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center animate-bounce group-hover:border-white/30 transition-colors">
              <ArrowDownIcon className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors" />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
