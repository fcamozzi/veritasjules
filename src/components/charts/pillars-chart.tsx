"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { pillar: "Governança", implementation: 85, target: 100 },
  { pillar: "Riscos", implementation: 75, target: 100 },
  { pillar: "Controles", implementation: 90, target: 100 },
  { pillar: "Auditoria", implementation: 60, target: 100 },
  { pillar: "Treinamento", implementation: 95, target: 100 },
]

const chartConfig = {
  implementation: {
    label: "Implementação (%)",
    color: "hsl(var(--primary))",
  },
  target: {
    label: "Meta (%)",
    color: "hsl(var(--muted))",
  },
}

export function PillarsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pilares de Governança</CardTitle>
        <CardDescription>Status de implementação</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="pillar"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis />
            <Tooltip content={<ChartTooltipContent />} />
            <Bar dataKey="implementation" fill="var(--color-implementation)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
