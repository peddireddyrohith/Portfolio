"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { TestimonialsSection } from "@/components/blocks/testimonials-with-marquee"

const certificates = [
  {
    author: {
      name: "Cloud Computing",
      handle: "NPTEL",
      avatar: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=150&h=150&fit=crop&crop=face"
    },
    text: "A comprehensive course covering cloud architectures, virtualization, and distributed systems design.",
    href: "https://drive.google.com/file/d/1qeFjMwEliEzfLPlPkpgBRNVOuqYEhfQt/view?usp=sharing"
  },
  {
    author: {
      name: "Java Programming",
      handle: "NPTEL",
      avatar: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=150&h=150&fit=crop&crop=face"
    },
    text: "In-depth training on core Java concepts, object-oriented design, and advanced application development.",
    href: "https://drive.google.com/file/d/1v8GJXt8MQbJ-Nk9DxXKVBvgfNMyrufa7/view?usp=sharing"
  },
  {
    author: {
      name: "OOP in C++",
      handle: "NPTEL",
      avatar: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&h=150&fit=crop&crop=face"
    },
    text: "Extensive coursework focusing on C++ semantics, memory management, and OOP paradigms.",
    href: "https://drive.google.com/file/d/1Pgya4lisGyUSlHPW4NWS1d_NG6dHLWF6/view?usp=sharing"
  },
  {
    author: {
      name: "Responsive Web Design",
      handle: "FreeCodeCamp",
      avatar: "https://images.unsplash.com/photo-1627398246654-4f113812a819?w=150&h=150&fit=crop&crop=face"
    },
    text: "Completed certifications covering modern HTML5, CSS3, Flexbox, Grid, and accessible web layouts.",
    href: "https://drive.google.com/file/d/1WZLMDEF2ev8qWZ8HFAw71O3pdRAIc8oF/view?usp=sharing"
  }
]

export function CertificatesSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  return (
    <section id="certificates" className="relative z-10 w-full pt-16 md:pt-24 pb-4 md:pb-8" ref={container}>
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col"
        >
          <SectionHeader number="03" title="CERTIFICATIONS" heading="Certificates and " emphasize="Certifications" className="mb-4" headingClassName="text-3xl md:text-5xl" />
          <p className="text-base md:text-lg text-white/50 font-light max-w-[600px] mb-2">
            A showcase of specialized coursework, milestones, and technical certifications representing my commitment to continuous learning.
          </p>
        </motion.div>
      </div>

      <TestimonialsSection testimonials={certificates} />
    </section>
  )
}
