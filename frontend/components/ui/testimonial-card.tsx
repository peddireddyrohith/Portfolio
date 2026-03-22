import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export interface TestimonialAuthor {
  name: string
  handle: string
  avatar: string
}

export interface TestimonialCardProps {
  author: TestimonialAuthor
  text: string
  href?: string
  onClick?: () => void
  className?: string
}

export function TestimonialCard({ 
  author,
  text,
  href,
  onClick,
  className
}: TestimonialCardProps) {
  const Card = href ? 'a' : 'div'
  
  return (
    <Card
      {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e: React.MouseEvent) => {
        if (href === "#") {
          e.preventDefault();
        }
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={cn(
        "group flex flex-col rounded-lg border border-white/10 cursor-pointer",
        "bg-white/5 backdrop-blur-sm",
        "p-4 text-start sm:p-6",
        "hover:bg-white/10",
        "max-w-[320px] sm:max-w-[320px]",
        "transition-colors duration-300",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarImage className="object-contain" src={author.avatar} alt={author.name} />
        </Avatar>
        <div className="flex flex-col items-start">
          <h3 className="text-md font-semibold leading-none text-white">
            {author.name}
          </h3>
          <p className="text-sm text-white/50 mt-1">
            {author.handle}
          </p>
        </div>
      </div>
      <p className="sm:text-md mt-4 text-sm text-white/70">
        {text}
      </p>
      {href && (
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-white/30 group-hover:text-emerald-400 transition-colors">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em]">View Certificate</span>
          <svg className="w-4 h-4 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      )}
    </Card>
  )
}
