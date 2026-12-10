import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useInView } from "@/hooks/useInView"
import { radarSkills } from "@/data/portfolio"

const chartConfig = {
  level: {
    label: "Skill level",
    color: "var(--color-sky-500)",
  },
}

export default function SkillsRadar() {
  // The chart mounts when the card scrolls into view, so it draws itself in on screen.
  const [ref, inView] = useInView({ threshold: 0.3 })

  return (
    <Card ref={ref} className="h-full p-7">
      <CardHeader>
        <CardDescription className="font-semibold text-sky-500">Skill overview</CardDescription>
        <CardTitle className="text-2xl">How comfortable I am today</CardTitle>
        <CardDescription>My own rating out of 100. Hover a dot to see the value.</CardDescription>
      </CardHeader>

      <div className="flex flex-1 items-center justify-center">
        <div className="aspect-square w-full max-w-[420px]">
          {inView && (
            <ChartContainer config={chartConfig} className="mx-auto aspect-square h-full w-full">
              <RadarChart data={radarSkills} margin={{ top: 20, right: 56, bottom: 20, left: 56 }}>
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "var(--color-slate-300)", fontSize: 12 }} />
                <PolarGrid />
                <Radar
                  dataKey="level"
                  fill="var(--color-level)"
                  fillOpacity={0.45}
                  stroke="var(--color-level)"
                  strokeWidth={2}
                  dot={{ r: 4, fillOpacity: 1 }}
                  animationDuration={1200}
                />
              </RadarChart>
            </ChartContainer>
          )}
        </div>
      </div>
    </Card>
  )
}
