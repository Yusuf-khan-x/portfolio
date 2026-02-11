"use client"

import { useState } from "react"
import { Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    role: "B.Tech Computer Science",
    org: "University",
    location: "India",
    period: "2025 - Present",
    description: [
      "Pursuing a Bachelor of Technology in Computer Science and Engineering.",
      "Studying core subjects including Data Structures, Algorithms, Discrete Mathematics, and Computer Organization.",
      "Actively participating in coding clubs and hackathons to sharpen problem-solving skills.",
    ],
    type: "education",
  },
  {
    role: "Self-Taught Programmer",
    org: "Independent",
    location: "Online",
    period: "2023 - Present",
    description: [
      "Started learning C programming to understand low-level computing concepts like memory management and pointers.",
      "Progressed to Python for scripting, automation, and building small utility tools.",
      "Completed multiple online courses and built personal projects to reinforce learning.",
    ],
    type: "learning",
  },
  {
    role: "Creative Artist",
    org: "Freelance & Personal",
    location: "Studio & Digital",
    period: "2020 - Present",
    description: [
      "Creating acrylic and watercolor paintings exploring abstract and landscape themes.",
      "Photo editing and composite work for college events and personal commissions.",
      "Experimenting with digital art and video editing to tell visual stories.",
    ],
    type: "creative",
  },
]

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = experiences[activeIndex]

  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-8">
          <span className="font-mono text-primary text-lg">05.</span>
          Journey So Far
          <span className="hidden sm:block h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="flex flex-col sm:flex-row gap-6">
          {/* Sidebar tabs */}
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-x-visible border-b sm:border-b-0 sm:border-l border-border">
            {experiences.map((exp, i) => (
              <button
                key={exp.role}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`whitespace-nowrap px-4 py-3 text-sm font-mono text-left border-b-2 sm:border-b-0 sm:border-l-2 -mb-px sm:-ml-px transition-colors ${
                  activeIndex === i
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {exp.org}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground">
              {active.role}{" "}
              <span className="text-primary">@ {active.org}</span>
            </h3>
            <div className="flex items-center gap-4 mt-1 mb-4 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {active.period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {active.location}
              </span>
            </div>
            <ul className="space-y-3">
              {active.description.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                >
                  <span className="text-primary mt-1.5 shrink-0">{">"}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
