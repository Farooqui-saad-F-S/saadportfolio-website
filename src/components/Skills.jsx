import Section from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { skillGroups } from "@/data/portfolio"

export default function Skills() {
  return (
    <Section
      id="skills"
      title="What I know and what I'm learning"
      description="I prefer to keep this section honest and show my current level clearly."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <Card key={group.title} className="p-7">
            <CardHeader>
              <CardDescription className="font-semibold text-sky-500">{group.level}</CardDescription>
              <CardTitle className="text-2xl">{group.title}</CardTitle>
            </CardHeader>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Badge>{skill}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  )
}
