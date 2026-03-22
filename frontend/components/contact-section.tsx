"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactCard } from "@/components/ui/contact-card";
import { MailIcon, MapPinIcon, GithubIcon, LinkedinIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  return (
    <section
      id="contact"
      className="relative py-10 md:py-24 flex items-center justify-center overflow-hidden"
      ref={container}
    >
      <div className="container relative z-10 mx-auto px-4 md:px-12 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex justify-center"
        >
          <div className="w-full">
            <SectionHeader number="07" title="CONTACT" heading="Get in " emphasize="Touch" />
            
            <div className="mt-8 w-full">
              <ContactCard
                className="rounded-3xl overflow-hidden glass-panel"
                formSectionClassName="bg-white/5 backdrop-blur-md border-white/10"
                title="Let's build together"
                description="Looking for an AI engineer or full-stack developer? Send a message and I'll get back to you immediately."
                contactInfo={[
                  {
                    icon: MailIcon,
                    label: "Email",
                    value: "peddireddyrohith@gmail.com",
                    href: "mailto:peddireddyrohith@gmail.com"
                  },
                  {
                    icon: LinkedinIcon,
                    label: "LinkedIn",
                    value: "linkedin.com/in/rohith-peddireddy/",
                    href: "https://www.linkedin.com/in/rohith-peddireddy/"
                  },
                  {
                    icon: GithubIcon,
                    label: "GitHub",
                    value: "github.com/peddireddyrohith",
                    href: "https://github.com/peddireddyrohith"
                  },
                  {
                    icon: MapPinIcon,
                    label: "Location",
                    value: "India (Open to remote)",
                  }
                ]}
              >
                <form className="w-full space-y-6">
                  <div className="flex flex-col gap-2">
                    <Label className="text-white/80">Name</Label>
                    <Input type="text" className="bg-transparent border-white/20 text-white placeholder:text-white/30 focus-visible:ring-blue-500" placeholder="John Doe" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label className="text-white/80">Email</Label>
                    <Input type="email" className="bg-transparent border-white/20 text-white placeholder:text-white/30 focus-visible:ring-blue-500" placeholder="john@example.com" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label className="text-white/80">Message</Label>
                    <Textarea className="bg-transparent border-white/20 text-white placeholder:text-white/30 focus-visible:ring-blue-500 min-h-[120px]" placeholder="How can I help you?" />
                  </div>
                  <Button className="w-full bg-white text-black hover:bg-white/90 font-semibold py-6 rounded-xl mt-4" type="button">
                    Send Message
                  </Button>
                </form>
              </ContactCard>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer minimal */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20">
        <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">
          Rohith Peddireddy © {new Date().getFullYear()}
        </span>
      </div>
    </section>
  );
}
