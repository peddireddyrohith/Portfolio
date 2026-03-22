"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

const TECH_STACK_TOP = [
  { name: "Java", icon: "java/java-original.svg" },
  { name: "C++", icon: "cplusplus/cplusplus-original.svg" },
  { name: "Python", icon: "python/python-original.svg" },
  { name: "JavaScript", icon: "javascript/javascript-original.svg" },
  { name: "PHP", icon: "php/php-original.svg" },
  { name: "HTML & CSS", icon: "html5/html5-original.svg" },
  { name: "MySQL", icon: "mysql/mysql-original.svg" },
  { name: "MongoDB", icon: "mongodb/mongodb-original.svg" }
];
const TECH_STACK_BOTTOM = [
  { name: "React.js", icon: "react/react-original.svg" },
  { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
  { name: "Express.js", icon: "express/express-original.svg" },
  { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", icon: "bootstrap/bootstrap-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "GitHub", icon: "github/github-original.svg" },
  { name: "VS Code", icon: "vscode/vscode-original.svg" }
];

export const HomeSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Blur-to-clear reveal
      gsap.fromTo(
        contentRef.current,
        { filter: "blur(20px)", opacity: 0 },
        { filter: "blur(0px)", opacity: 1, duration: 1.8, ease: "expo.out", delay: 0.3 }
      );

      // Staggered cards entrance
      gsap.from(".info-card", {
        x: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.8,
        clearProps: "all",
      });

      // Magnetic CTA button
      const handleMouseMove = (e: MouseEvent) => {
        if (!ctaRef.current) return;
        const rect = ctaRef.current.getBoundingClientRect();
        const dist = Math.hypot(
          e.clientX - (rect.left + rect.width / 2),
          e.clientY - (rect.top + rect.height / 2)
        );
        if (dist < 160) {
          gsap.to(ctaRef.current, {
            x: (e.clientX - (rect.left + rect.width / 2)) * 0.35,
            y: (e.clientY - (rect.top + rect.height / 2)) * 0.35,
            duration: 0.5,
            ease: "power2.out",
          });
        } else {
          gsap.to(ctaRef.current, {
            x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)",
          });
        }
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleCTAClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[100svh] md:min-h-0 md:h-[850px] w-full flex flex-col justify-center overflow-visible"
    >
      <div ref={contentRef} className="relative z-10 flex flex-col md:flex-row items-center flex-1 w-full px-6 md:px-14 lg:px-20 gap-8 pt-6 md:pt-16 pb-0">
        {/* Left content */}
        <div className="flex-1 flex flex-col justify-center gap-8 lg:gap-14 pt-10 md:pt-0">
          {/* Location badge */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white" />
            <span className="font-mono text-[11px] text-white/40 uppercase tracking-[0.3em]">
              Based in India
            </span>
          </div>

          {/* Hero text */}
          <div>
            <h1 className="text-[clamp(3rem,8.5vw,7.5rem)] font-black leading-[0.88] tracking-tighter text-white uppercase">
              HELLO
              <br />
              {"I'M"}
            </h1>
            <h1 className="text-[clamp(3rem,8.5vw,7.5rem)] font-black leading-[0.88] tracking-tighter text-outline uppercase">
              ROHITH
            </h1>
          </div>

          {/* Tagline */}
          <p className="font-mono text-[11px] text-white/40 uppercase tracking-[0.3em] max-w-sm leading-relaxed">
            Aspiring Full Stack Developer ·<br />
            B.Tech CSE Student
          </p>

          {/* CTA Button */}
          <button
            ref={ctaRef}
            onClick={handleCTAClick}
            className="w-fit flex items-center gap-5 group"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                className="stroke-white group-hover:stroke-black transition-colors duration-500"
              >
                <path d="M7 17L17 7M17 7H8M17 7V16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-mono text-[11px] font-bold text-white uppercase tracking-[0.3em]">
              Get in Touch
            </span>
          </button>
        </div>

        {/* Right panel — Cards + Spline */}
        <div className="w-full md:w-80 lg:w-96 flex-shrink-0 flex flex-col gap-4 lg:gap-8 self-stretch justify-center pt-12 md:pt-20">
          {/* Availability Card */}
          <Card className="info-card relative overflow-hidden p-5">
            <Spotlight size={200} />
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest">
                001 // AVAILABILITY
              </span>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">Open to Work</span>
            </div>
          </Card>

          {/* Expertise Card */}
          <Card className="info-card relative overflow-hidden p-5">
            <Spotlight size={200} />
            <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest block mb-3">
              002 // EXPERTISE
            </span>
            <p className="text-sm text-white/60 leading-relaxed">
              Specialising in{" "}
              <span className="text-sm text-white font-bold">Full Stack Web · MERN Stack · Databases</span>
            </p>
          </Card>

          {/* Spline 3D Robot Card */}
          <Card className="info-card relative overflow-hidden flex-1 min-h-[400px] md:min-h-[300px] lg:min-h-[220px] max-h-[400px] lg:max-h-[500px]">
            <div className="absolute inset-0 z-0 scale-[1.3] md:scale-100 origin-center transition-transform duration-500 pointer-events-auto">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
            <div className="absolute bottom-4 left-0 right-0 z-10 flex items-center justify-center pointer-events-none">
              <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest bg-black/50 px-3 py-1 rounded-full backdrop-blur-md">
                ⊕ Drag to Interact
              </span>
            </div>
          </Card>
        </div>
      </div>

      {/* Tech Stack Belt */}
      <div 
        className="relative z-10 pb-6 mt-4 overflow-hidden flex flex-col gap-3"
        style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}
      >
        <div className="flex animate-badge-scroll" style={{ width: "max-content" }}>
          {[...TECH_STACK_TOP, ...TECH_STACK_TOP].map((tech, i) => (
            <div
              key={`top-${i}`}
              className="flex-shrink-0 mx-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center gap-2"
            >
              <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}`} alt={tech.name} className="w-4 h-4 grayscale hover:grayscale-0 transition-all opacity-80" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
        <div className="flex animate-badge-scroll-reverse" style={{ width: "max-content" }}>
          {[...TECH_STACK_BOTTOM, ...TECH_STACK_BOTTOM].map((tech, i) => (
            <div
              key={`bottom-${i}`}
              className="flex-shrink-0 mx-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center gap-2"
            >
              <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}`} alt={tech.name} className="w-4 h-4 grayscale hover:grayscale-0 transition-all opacity-80" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span className="font-mono text-[10px] text-white/50 uppercase tracking-widest">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
