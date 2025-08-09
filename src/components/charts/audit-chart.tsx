"use client"

import { Line, LineChart, CartesianGrid, XAxis, Tooltip } from "recharts"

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
  { quarter: "Q1", nonConformities: 12 },
  { quarter: "Q2", nonConformities: 15 },
  { quarter: "Q3", nonConformities: 8 },
  { quarter: "Q4", nonConformities: 5 },
]

const chartConfig = {
  nonConformities: {
    label: "Não Conformidades",
    color: "hsl(var(--primary))",
  },
}

export function AuditChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Resultados de Auditoria</CardTitle>
        <CardDescription>Não conformidades por trimestre</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="quarter"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="nonConformities"
              type="monotone"
              stroke="var(--color-nonConformities)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
