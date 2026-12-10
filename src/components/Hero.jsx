import { FileText } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import photo from "@/assets/saad.jpeg"
import { profile } from "@/data/portfolio"

const step = (ms) => ({ "--delay": `${ms}ms` })

export default function Hero() {
  return (
    <section id="home" className="px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16">
        <div>
          <Badge variant="outline" className="hero-in mb-6" style={step(0)}>
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky-500 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-sky-500" />
            </span>
            Open to internships
          </Badge>

          <h1
            className="hero-in text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={step(100)}
          >
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="hero-in mt-4 font-display text-xl font-medium text-sky-500 sm:text-2xl" style={step(220)}>
            {profile.role}
          </p>
          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-slate-300" style={step(340)}>
            I enjoy building responsive and practical web applications. My strongest foundation is in
            JavaScript, HTML and CSS, and I am currently improving my skills in React, Node.js,
            Express.js and MongoDB through hands-on projects.
          </p>

          <div className="hero-in mt-9 flex flex-wrap gap-3" style={step(460)}>
            <Button asChild size="lg" className="hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/20">
              <a href="#projects">View my projects</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="hover:-translate-y-0.5">
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                <FileText />
                View resume
              </a>
            </Button>
          </div>
        </div>

        <figure className="hero-in group mx-auto w-full max-w-sm md:max-w-none" style={step(300)}>
          <div className="relative">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-sky-500 transition-transform duration-500 ease-out group-hover:translate-x-1.5 group-hover:translate-y-1.5"
              aria-hidden="true"
            />
            <img
              src={photo}
              alt="Portrait of Saad Farooqui"
              width="972"
              height="1296"
              className="relative aspect-[4/5] w-full rounded-2xl border border-slate-600 object-cover object-[50%_35%]"
            />
          </div>
          <figcaption className="mt-8 text-sm leading-relaxed text-slate-400">
            Learning by building real projects and improving one feature at a time.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
