"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SpecialText } from "@/components/ui/special-text";

export function EntryAnimation({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex flex-col items-start gap-4 w-full max-w-2xl px-8">
        
        {stage >= 0 && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} 
            className="flex items-center gap-3 text-sm md:text-xl text-white/80 font-mono"
          >
            <span className="text-white/40">{">"}</span>
            <SpecialText speed={12} onComplete={() => setTimeout(() => setStage(1), 150)}>
              ESTABLISHING SECURE CONNECTION...
            </SpecialText>
          </motion.div>
        )}
        
        {stage >= 1 && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} 
            className="flex items-center gap-3 text-sm md:text-xl text-white/80 font-mono"
          >
            <span className="text-white/40">{">"}</span>
            <SpecialText speed={12} onComplete={() => setTimeout(() => setStage(2), 200)}>
              DECRYPTING PORTFOLIO ASSETS...
            </SpecialText>
          </motion.div>
        )}
        
        {stage >= 2 && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} 
            className="flex items-center gap-3 text-base md:text-2xl text-blue-400 font-mono mt-2"
          >
            <span className="text-blue-400/50">{">"}</span>
            <SpecialText speed={15} onComplete={() => setTimeout(onComplete, 800)}>
              ACCESS GRANTED. INITIALIZING...
            </SpecialText>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
