import Image from "next/image"

const creativeWorks = [
  {
    title: "Canvas Explorations",
    description:
      "A series of acrylic paintings exploring abstract forms and color theory. Blending traditional techniques with modern compositions.",
    image: "/images/painting.jpg",
    category: "Painting",
  },
  {
    title: "Photo Edits & Composites",
    description:
      "Creative photo editing and composite work using Photoshop. Turning ordinary photos into extraordinary visual stories.",
    image: "/images/photo-edit.jpg",
    category: "Editing",
  },
  {
    title: "Short Film Edits",
    description:
      "Editing short films and montage videos for college events and personal projects. Focused on pacing, transitions, and storytelling.",
    image: "/images/video-edit.jpg",
    category: "Video",
  },
]

export function Creative() {
  return (
    <section id="creative" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-8">
          <span className="font-mono text-primary text-lg">04.</span>
          Creative Side
          <span className="hidden sm:block h-px flex-1 bg-border ml-4" />
        </h2>

        <p className="text-muted-foreground mb-10 max-w-xl leading-relaxed">
          {"Code isn't my only canvas. I express myself through painting, photo editing, and video work. Here's a glimpse of what I do when I'm not in front of a terminal."}
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          {creativeWorks.map((work) => (
            <div
              key={work.title}
              className="group relative rounded-lg border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={work.image || "/placeholder.svg"}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-colors duration-300" />
              </div>
              <div className="p-5">
                <span className="text-xs font-mono text-primary mb-2 block">
                  {work.category}
                </span>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {work.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {work.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
