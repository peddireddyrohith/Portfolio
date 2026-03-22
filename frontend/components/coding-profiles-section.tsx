"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GitHubCalendar } from "react-github-calendar";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import Link from "next/link";
import { GithubIcon, Code2Icon } from "lucide-react";

export function CodingProfilesSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  return (
    <section id="coding-profiles" className="relative z-10 w-full pt-16 md:pt-24 pb-4 md:pb-8" ref={container}>
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col"
        >
          <SectionHeader number="04" title="CODING PROFILES" heading="Code & " emphasize="Contributions" className="mb-8" />
          
          <div className="flex flex-col gap-6 w-full relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

            {/* GitHub Contributions Calendar */}
            <motion.div 
              className="flex-1 h-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="relative h-full overflow-hidden p-6 md:p-8 bg-black/40 backdrop-blur-xl border border-white/5 hover:border-white/15 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] transition-all duration-500 flex flex-col items-center justify-center min-h-[340px] rounded-3xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <Spotlight size={400} />
                
                <div className="flex items-center gap-4 w-full justify-start mb-8 z-10">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                    <GithubIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">GitHub Contributions</h3>
                    <p className="text-sm text-white/50 font-medium">Daily code pushes and activity</p>
                  </div>
                </div>
                
                <div className="w-full overflow-x-auto pb-4 z-10 flex justify-center scrollbar-hide py-2">
                  <div className="min-w-max p-4 rounded-2xl bg-black/40 border border-white/5 shadow-inner transition-transform duration-500 group-hover:scale-[1.01]">
                    <GitHubCalendar 
                      username="peddireddyrohith" 
                      colorScheme="dark"
                      theme={{
                        dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                      }}
                      fontSize={13}
                      blockSize={14}
                      blockMargin={5}
                    />
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              {/* GitHub Stats */}
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Link href="https://github.com/peddireddyrohith" target="_blank" className="block h-full outline-none">
                  <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }} className="h-full">
                    <Card className="relative overflow-hidden p-6 bg-black/40 backdrop-blur-xl border border-white/5 h-full hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] transition-all duration-500 rounded-3xl flex flex-col items-center justify-center group">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <Spotlight size={250} />
                      
                      <div className="flex items-center gap-4 w-full justify-start mb-4 z-10">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                          <GithubIcon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white tracking-tight">GitHub Stats</h3>
                      </div>
                      
                      <div className="flex-1 flex items-center justify-center w-full z-10 relative mt-2 mb-2 p-2 rounded-2xl bg-black/20 border border-white/5 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src="https://github-readme-stats.vercel.app/api?username=peddireddyrohith&theme=transparent&title_color=ffffff&text_color=c9d1d9&icon_color=ffffff&hide_border=true&include_all_commits=true" 
                          alt="GitHub Stats" 
                          className="w-full max-w-[360px] object-contain drop-shadow-md"
                        />
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>

              {/* HackerRank Stats */}
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="block h-full outline-none">
                  <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }} className="h-full">
                    <Card className="relative overflow-hidden p-6 bg-black/40 backdrop-blur-xl border border-white/5 h-full hover:border-[#1BA94C]/30 hover:shadow-[0_0_30px_rgba(27,169,76,0.15)] transition-all duration-500 rounded-3xl flex flex-col justify-center group">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1BA94C]/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <Spotlight size={250} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="flex items-center gap-4 w-full justify-start mb-4 z-10">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-[#1BA94C]/20 group-hover:border-[#1BA94C]/40 transition-colors duration-300">
                          <Code2Icon className="w-5 h-5 text-[#1BA94C]" />
                        </div>
                        <h3 className="text-xl font-bold text-white tracking-tight">HackerRank Progress</h3>
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-center w-full z-10 relative mt-2 mb-2 p-6 rounded-2xl bg-black/20 border border-white/5 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-white/70 text-sm">Problem Solving (C++)</span>
                            <span className="font-bold text-[#1BA94C]">★★★</span>
                          </div>
                          <div className="h-px w-full bg-white/10" />
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-white/70 text-sm">Problem Solving (Java)</span>
                            <span className="font-bold text-[#1BA94C]">★★</span>
                          </div>
                          <div className="h-px w-full bg-white/10" />
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-white/70 text-sm">Cipher Schools</span>
                            <span className="font-bold text-[#1BA94C]">Hustle Badge</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
