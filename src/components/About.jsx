import { Check } from "lucide-react"

import Reveal from "@/components/Reveal"
import Section from "@/components/Section"
import { Card, CardTitle } from "@/components/ui/card"
import { focusAreas } from "@/data/portfolio"

export default function About() {
  return (
    <Section id="about" title="Building my skills through real work">
      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <Card className="h-full gap-5 p-8 text-base leading-relaxed">
            <p>
              I am a B.Sc. IT student with a strong interest in web development. I started with HTML, CSS
              and JavaScript and now I am gradually moving deeper into the MERN stack.
            </p>
            <p>
              I like understanding how features work, solving bugs, improving interfaces and working with
              projects that have real use cases. I am still learning advanced React and backend concepts,
              so I focus on building a strong foundation instead of claiming skills I have not mastered
              yet.
            </p>
          </Card>
        </Reveal>

        <Reveal delay={120}>
          <Card className="h-full p-8">
            <CardTitle>What I focus on</CardTitle>
            <ul className="flex flex-col gap-3">
              {focusAreas.map((item, i) => (
                <li key={item} className="reveal-item flex items-start gap-3" style={{ "--i": i }}>
                  <Check className="mt-1 size-4 shrink-0 text-sky-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
