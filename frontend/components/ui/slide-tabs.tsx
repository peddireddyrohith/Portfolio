"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_TABS = ["HOME", "ABOUT", "SKILLS", "PROJECTS", "CONTACT"];

interface TabPosition {
  left: number;
  width: number;
  opacity: number;
}

interface TabProps {
  children: React.ReactNode;
  setPosition: (pos: TabPosition) => void;
  onClick?: () => void;
  isActive?: boolean;
}

const Tab = React.forwardRef<HTMLLIElement, TabProps>(
  ({ children, setPosition, onClick, isActive }, ref) => {
    return (
      <li
        ref={ref}
        onClick={onClick}
        onMouseEnter={() => {
          if (!ref || typeof ref === "function" || !ref.current) return;
          const { width } = ref.current.getBoundingClientRect();
          setPosition({
            left: ref.current.offsetLeft,
            width,
            opacity: 1,
          });
        }}
        className={cn(
          "relative z-10 block cursor-pointer px-3 py-1.5 text-xs uppercase tracking-widest transition-colors duration-200 md:px-5 md:py-3 md:text-sm font-mono",
          isActive ? "text-black dark:text-white mix-blend-difference" : "text-white/70 mix-blend-difference"
        )}
      >
        {children}
      </li>
    );
  }
);
Tab.displayName = "Tab";

const Cursor = ({ position }: { position: TabPosition }) => {
  return (
    <motion.li
      animate={{ ...position }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="absolute z-0 h-7 rounded-full bg-white md:h-11"
    />
  );
};

interface SlideTabsProps {
  activeSection?: string;
  onTabClick?: (tab: string) => void;
}

export const SlideTabs = ({ activeSection, onTabClick }: SlideTabsProps) => {
  const [position, setPosition] = useState<TabPosition>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<(HTMLLIElement | null)[]>([]);

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const selectedTab = tabsRef.current[selected];
    if (selectedTab && !isOpen) { // Only calculate position if not in mobile-open state to avoid squishing
      const { width } = selectedTab.getBoundingClientRect();
      setPosition({ left: selectedTab.offsetLeft, width, opacity: 1 });
    }
  }, [selected, isOpen]);

  useEffect(() => {
    if (activeSection) {
      const idx = NAV_TABS.findIndex(
        (t) => t.toLowerCase() === activeSection.toLowerCase()
      );
      if (idx !== -1) setSelected(idx);
    }
  }, [activeSection]);

  return (
    <div className="relative">
      {/* Mobile Hamburger Toggle (Visible only on small screens) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-white/70 hover:text-white transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] z-50 relative"
        aria-label="Toggle Navigation menu"
      >
        <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Navigation List Container */}
      <div className={cn(
        "absolute top-14 right-0 md:translate-x-0 md:static md:top-auto md:right-auto md:left-auto lg:mt-0 transition-all duration-300 md:opacity-100",
        isOpen ? "opacity-100 pointer-events-auto shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-[2rem] bg-black/60 backdrop-blur-xl border border-white/10 overflow-hidden min-w-[200px]" : "opacity-0 pointer-events-none md:pointer-events-auto md:bg-transparent md:border-transparent md:backdrop-blur-none"
      )}>
        <ul
          onMouseLeave={() => {
            const selectedTab = tabsRef.current[selected];
            if (selectedTab && !isOpen) {
              const { width } = selectedTab.getBoundingClientRect();
              setPosition({ left: selectedTab.offsetLeft, width, opacity: 1 });
            }
          }}
          className={cn(
            "relative mx-auto flex p-1",
            isOpen ? "flex-col items-center w-full py-4 space-y-2" : "flex-row w-fit"
          )}
        >
          {NAV_TABS.map((tab, i) => (
            <Tab
              key={tab}
              ref={(el) => { tabsRef.current[i] = el; }}
              setPosition={setPosition}
              isActive={selected === i}
              onClick={() => {
                setSelected(i);
                onTabClick?.(tab.toLowerCase());
                setIsOpen(false); // Close mobile menu strictly on click
              }}
            >
              {tab}
            </Tab>
          ))}
          {!isOpen && <Cursor position={position} />} {/* Hide cursor pill in vertical mode */}
        </ul>
      </div>
    </div>
  );
};
