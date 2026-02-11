"use client"

import { useState } from "react"

const categories = [
  {
    name: "Programming",
    skills: [
      { name: "C", level: 70, description: "Data structures, pointers, memory management" },
      { name: "Python", level: 65, description: "Scripting, automation, basic data analysis" },
      { name: "HTML & CSS", level: 50, description: "Web page structure and styling basics" },
      { name: "Git", level: 40, description: "Version control fundamentals" },
    ],
  },
  {
    name: "Creative",
    skills: [
      { name: "Painting", level: 85, description: "Acrylic, watercolor, and mixed media" },
      { name: "Photo Editing", level: 75, description: "Adobe Photoshop & Lightroom" },
      { name: "Video Editing", level: 60, description: "Basic video editing and motion graphics" },
      { name: "Digital Art", level: 65, description: "Illustration and digital compositions" },
    ],
  },
  {
    name: "Learning",
    skills: [
      { name: "Data Structures", level: 45, description: "Arrays, linked lists, stacks, queues" },
      { name: "Algorithms", level: 40, description: "Sorting, searching, basics of complexity" },
      { name: "OOP Concepts", level: 50, description: "Classes, inheritance, polymorphism" },
      { name: "Web Dev", level: 35, description: "Exploring React, Next.js, and more" },
    ],
  },
]

export function Skills() {
  const [activeTab, setActiveTab] = useState("Programming")

  const activeCategory = categories.find((c) => c.name === activeTab)

  return (
    <section id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-8">
          <span className="font-mono text-primary text-lg">02.</span>
          Skills & Toolbox
          <span className="hidden sm:block h-px flex-1 bg-border ml-4" />
        </h2>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-border">
          {categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActiveTab(cat.name)}
              className={`px-4 py-2 text-sm font-mono transition-colors border-b-2 -mb-px ${
                activeTab === cat.name
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills list */}
        <div className="space-y-6">
          {activeCategory?.skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  {skill.name}
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
