import { GraduationCap, Code, Palette } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-8">
          <span className="font-mono text-primary text-lg">01.</span>
          About Me
          <span className="hidden sm:block h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              {"Hey there! I'm Yusuf, a first-year Computer Science student who's genuinely excited about where technology can take us. I picked up programming because I love the idea of creating something from nothing \u2014 just you and a blank editor."}
            </p>
            <p>
              {"I started with C, which taught me how computers actually think, and then moved to Python, which let me build things faster and experiment more freely. Right now, I'm exploring data structures, algorithms, and dipping my toes into web development."}
            </p>
            <p>
              {"But I'm not just about code. I'm a painter and a digital editor \u2014 I love making things look good, whether that's on a canvas or on a screen. I think the best tech is built by people who understand both logic and aesthetics, and that's the kind of developer I want to become."}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-border bg-card p-4 flex items-start gap-3">
              <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">B.Tech CSE</p>
                <p className="text-xs text-muted-foreground">1st Year Student</p>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 flex items-start gap-3">
              <Code className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Programmer</p>
                <p className="text-xs text-muted-foreground">C & Python</p>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 flex items-start gap-3">
              <Palette className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Artist</p>
                <p className="text-xs text-muted-foreground">Painting & Editing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
