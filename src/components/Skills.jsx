import Reveal from "@/components/Reveal"
import Section from "@/components/Section"
import SkillsRadar from "@/components/SkillsRadar"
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
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <SkillsRadar />
        </Reveal>

        <div className="flex flex-col gap-6">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 120} className="flex-1">
              <Card className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/60 hover:shadow-lg hover:shadow-black/20">
                <CardHeader>
                  <CardDescription className="font-semibold text-sky-500">{group.level}</CardDescription>
                  <CardTitle className="text-2xl">{group.title}</CardTitle>
                </CardHeader>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge className="transition-colors hover:border-sky-500 hover:text-sky-500">{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
