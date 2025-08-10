
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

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
  ChartLegend,
  ChartLegendContent,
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
          <ResponsiveContainer width="100%" height={300}>
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
              <XAxis
                dataKey="pillar"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <Tooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="implementation" fill="var(--color-implementation)" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
