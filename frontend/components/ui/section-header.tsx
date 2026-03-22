import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  title: string;
  heading?: string;
  emphasize?: string;
  className?: string;
  headingClassName?: string;
}

export function SectionHeader({ number, title, heading, emphasize, className, headingClassName }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 flex flex-col gap-2 relative z-20", className)}>
      <p className="text-sm font-mono text-white/50 tracking-widest uppercase mb-2">
        {number} // {title}
      </p>
      {(heading || emphasize) && (
        <h2 className={cn("text-5xl md:text-7xl font-light tracking-tight text-white mb-2", headingClassName)}>
          {heading} <span className="font-black italic opacity-100">{emphasize}</span>
        </h2>
      )}
    </div>
  );
}
