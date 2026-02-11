import { Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-primary text-sm mb-3">06. {"What's"} Next?</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
          Get In Touch
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10">
          {"I'm always open to connecting with fellow students, developers, and creatives. Whether you want to collaborate on a project, talk about code, or just say hi \u2014 my inbox is open!"}
        </p>
        <a
          href="mailto:yusufkhan@example.com"
          className="inline-flex items-center gap-2 border border-primary text-primary px-8 py-4 rounded-md font-mono text-sm hover:bg-primary/10 transition-colors"
        >
          <Mail className="h-4 w-4" />
          Say Hello
        </a>
      </div>
    </section>
  )
}
