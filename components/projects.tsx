import { ExternalLink, FolderOpen } from "lucide-react"

const projects = [
  {
    title: "Student Calculator",
    description:
      "A command-line calculator built in C that handles complex mathematical operations including trigonometry, logarithms, and matrix calculations. My first serious project that taught me about modular programming.",
    tags: ["C", "CLI", "Math"],
    type: "Programming",
  },
  {
    title: "Python Automation Scripts",
    description:
      "A collection of Python scripts to automate daily tasks like file organization, web scraping for college notes, and a simple expense tracker with CSV export.",
    tags: ["Python", "Automation", "Scripting"],
    type: "Programming",
  },
  {
    title: "Number Guessing Game",
    description:
      "An interactive number guessing game with difficulty levels, score tracking, and a leaderboard. Built with Python to practice control flow and file handling.",
    tags: ["Python", "Game", "File I/O"],
    type: "Programming",
  },
  {
    title: "Data Structures Visualizer",
    description:
      "A terminal-based visualizer for common data structures like linked lists, stacks, and queues. Helps fellow students understand how these structures work under the hood.",
    tags: ["C", "DSA", "Education"],
    type: "Programming",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-8">
          <span className="font-mono text-primary text-lg">03.</span>
          Things I{"'"}ve Built
          <span className="hidden sm:block h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <FolderOpen className="h-10 w-10 text-primary" />
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
