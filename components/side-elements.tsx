import { Github, Linkedin, Twitter, Instagram } from "lucide-react"

const socials = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
]

export function LeftSidebar() {
  return (
    <div className="hidden lg:flex fixed bottom-0 left-8 flex-col items-center gap-6 z-10">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-200"
        >
          <s.icon className="h-5 w-5" />
        </a>
      ))}
      <div className="w-px h-24 bg-muted-foreground" />
    </div>
  )
}

export function RightSidebar() {
  return (
    <div className="hidden lg:flex fixed bottom-0 right-8 flex-col items-center gap-6 z-10">
      <a
        href="mailto:yusufkhan@example.com"
        className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors tracking-widest"
        style={{ writingMode: "vertical-rl" }}
      >
        yusufkhan@example.com
      </a>
      <div className="w-px h-24 bg-muted-foreground" />
    </div>
  )
}
