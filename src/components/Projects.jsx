import { ArrowUpRight } from "lucide-react"

import Reveal from "@/components/Reveal"
import Section from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { projects } from "@/data/portfolio"

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Things I have worked on"
      description="Projects that helped me practice development, debugging and problem solving."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 3) * 100} className={cn(project.featured && "lg:col-span-2")}>
          <Card
            className={cn(
              "h-full p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-500/60 hover:shadow-xl hover:shadow-black/25",
              project.featured && "border-sky-500/60"
            )}
          >
            <CardHeader>
              <CardDescription>{project.type}</CardDescription>
              <CardTitle className="text-2xl">{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="leading-relaxed">{project.description}</p>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge>{tag}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
            {project.link && (
              <CardFooter>
                <Button asChild variant="link" className="group h-auto p-0">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    Live project
                    <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only"> (opens {project.title} in a new tab)</span>
                  </a>
                </Button>
              </CardFooter>
            )}
          </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
