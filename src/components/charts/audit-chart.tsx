
"use client"

import { Line, LineChart, CartesianGrid, XAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"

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
  { quarter: "Q1 '23", nonConformities: 12, observations: 5, correctiveActions: 8 },
  { quarter: "Q2 '23", nonConformities: 15, observations: 8, correctiveActions: 10 },
  { quarter: "Q3 '23", nonConformities: 8, observations: 3, correctiveActions: 7 },
  { quarter: "Q4 '23", nonConformities: 5, observations: 2, correctiveActions: 5 },
  { quarter: "Q1 '24", nonConformities: 7, observations: 4, correctiveActions: 6 },
  { quarter: "Q2 '24", nonConformities: 4, observations: 3, correctiveActions: 4 },
]

const chartConfig = {
  nonConformities: {
    label: "Não Conformidades",
    color: "hsl(var(--chart-3))",
  },
  observations: {
    label: "Observações",
    color: "hsl(var(--chart-2))",
  },
  correctiveActions: {
    label: "Ações Corretivas",
    color: "hsl(var(--chart-1))",
  },
}

export function AuditChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Resultados de Auditoria</CardTitle>
        <CardDescription>Evolução de não conformidades, observações e ações corretivas por trimestre.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
                top: 10,
              }}
            >
              <CartesianGrid vertical={false} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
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
              <Legend content={<ChartLegendContent />} />
              <Line
                dataKey="nonConformities"
                type="monotone"
                stroke="var(--color-nonConformities)"
                strokeWidth={2}
                dot={true}
              />
              <Line
                dataKey="observations"
                type="monotone"
                stroke="var(--color-observations)"
                strokeWidth={2}
                dot={true}
              />
              <Line
                dataKey="correctiveActions"
                type="monotone"
                stroke="var(--color-correctiveActions)"
                strokeWidth={2}
                dot={true}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
