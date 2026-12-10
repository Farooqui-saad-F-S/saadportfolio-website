import { Mail } from "lucide-react"

import { GithubIcon, LinkedinIcon } from "@/components/icons"
import Reveal from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { profile } from "@/data/portfolio"

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "GitHub", value: profile.github.label, href: profile.github.url, Icon: GithubIcon, external: true },
  { label: "LinkedIn", value: profile.linkedin.label, href: profile.linkedin.url, Icon: LinkedinIcon, external: true },
]

export default function Contact() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s connect</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-300">
            I am currently looking for opportunities where I can learn, contribute and grow as a web
            developer, especially in JavaScript and the MERN stack.
          </p>
          <Button asChild size="lg" className="mt-8 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/20">
            <a href={`mailto:${profile.email}`}>
              <Mail />
              Send an email
            </a>
          </Button>
        </Reveal>

        <Reveal delay={120}>
        <Card className="gap-2 p-3">
          {channels.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-lg p-4 outline-none transition-colors hover:bg-slate-700/60 focus-visible:ring-[3px] focus-visible:ring-sky-400/50"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-slate-900 text-sky-500 transition-transform duration-300 group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-slate-400">{label}</span>
                <span className="block truncate font-semibold text-slate-50 group-hover:text-sky-400">{value}</span>
              </span>
            </a>
          ))}
        </Card>
        </Reveal>
      </div>
    </section>
  )
}
