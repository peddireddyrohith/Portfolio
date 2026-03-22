import { useState } from "react"
import { cn } from "@/lib/utils"
import { TestimonialCard, TestimonialAuthor } from "@/components/ui/testimonial-card"

interface TestimonialsSectionProps {
  testimonials: Array<{
    author: TestimonialAuthor
    text: string
    href?: string
  }>
  className?: string
}

export function TestimonialsSection({ 
  testimonials,
  className 
}: TestimonialsSectionProps) {

  return (
    <section className={cn(
      "w-full flex items-center justify-center overflow-hidden",
      "py-4 px-0",
      className
    )}>
      <div className="mx-auto flex w-full flex-col items-center text-center">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [--duration:40s]">
            {[...Array(2)].map((_, containerIndex) => (
              <div 
                key={containerIndex} 
                className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]"
              >
                {[...Array(2)].map((_, setIndex) => (
                  testimonials.map((testimonial, i) => (
                    <TestimonialCard 
                      key={`${containerIndex}-${setIndex}-${i}`}
                      {...testimonial}
                      onClick={testimonial.href ? () => window.open(testimonial.href, "_blank", "noopener,noreferrer") : undefined}
                    />
                  ))
                ))}
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-[#07040f] sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 bg-gradient-to-l from-[#07040f] sm:block" />
        </div>
      </div>
    </section>
  )
}
