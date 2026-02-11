import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 pt-20">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-primary mb-5 text-sm tracking-wide">
          {"Hi, my name is"}
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
          Yusuf Khan.
        </h1>
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-muted-foreground mt-2 leading-tight text-balance">
          I build things & create art.
        </h2>
        <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed text-base lg:text-lg">
          {"I'm a 1st year B.Tech Computer Science student who loves writing code and creating art. Currently focused on building a strong foundation in programming with C and Python, while exploring the intersection of technology and creativity."}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-md font-mono text-sm hover:bg-primary/10 transition-colors"
          >
            Check out my work
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            Learn more about me
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
