"use client";

import React, { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import dynamic from "next/dynamic";
const ProceduralGroundBackground = dynamic(() => import("@/components/ui/procedural-ground-background"), { ssr: false });
import { SlideTabs } from "@/components/ui/slide-tabs";
import { HomeSection } from "@/components/home-section";
import { AboutSection } from "@/components/about-section";
import { EducationSection } from "@/components/education-section";
import { CertificatesSection } from "@/components/certificates-section";
import { CodingProfilesSection } from "@/components/coding-profiles-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { motion, AnimatePresence } from "framer-motion";
import { EntryAnimation } from "@/components/entry-animation";

const SECTIONS = ["home", "about", "education", "certificates", "coding-profiles", "skills", "projects", "contact"];

export default function Page() {
  const [booted, setBooted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (!booted) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [booted]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    if (!booted) return;
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [booted]);

  const handleNavClick = (tab: string) => {
    document.getElementById(tab)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!booted && <EntryAnimation key="boot-sequence" onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      {/* Main content — fades in rapidly after boot */}
      <AnimatePresence>
        {booted && (
          <>
            {/* WebGL background — fixed, behind everything */}
            <ProceduralGroundBackground />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
            >

            {/* Persistent navigation */}
            <nav className="fixed top-6 right-5 md:right-0 md:left-0 z-50 flex justify-end md:justify-center md:px-4">
              <SlideTabs activeSection={activeSection} onTabClick={handleNavClick} />
            </nav>

            {/* Scrollable page content */}
            <main className="relative z-10">
              <HomeSection />
              <AboutSection />
              <EducationSection />
              <CertificatesSection />
              <CodingProfilesSection />
              <SkillsSection />
              <ProjectsSection />
              <ContactSection />
            </main>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
