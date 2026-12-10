import { ArrowUpRight } from "lucide-react"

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
        {projects.map((project) => (
          <Card
            key={project.title}
            className={cn("p-7", project.featured && "border-sky-500/60 lg:col-span-2")}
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
                <Button asChild variant="link" className="h-auto p-0">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    Live project
                    <ArrowUpRight />
                    <span className="sr-only"> (opens {project.title} in a new tab)</span>
                  </a>
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </Section>
  )
}
