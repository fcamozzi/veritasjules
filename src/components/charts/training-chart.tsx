
"use client"

import { Pie, PieChart, Tooltip, Legend } from "recharts"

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
  { status: "Concluído", value: 350, fill: "var(--color-completed)" },
  { status: "Em Andamento", value: 100, fill: "var(--color-inProgress)" },
  { status: "Pendente", value: 50, fill: "var(--color-pending)" },
]

const chartConfig = {
    value: {
        label: "Colaboradores",
    },
    completed: {
        label: "Concluído",
        color: "hsl(var(--chart-1))",
    },
    inProgress: {
        label: "Em Andamento",
        color: "hsl(var(--chart-2))",
    },
    pending: {
        label: "Pendente",
        color: "hsl(var(--chart-3))",
    },
}

export function TrainingChart() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Progresso de Treinamentos</CardTitle>
        <CardDescription className="font-semibold">Distribuição por status</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="status"/>}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
            />
             <ChartLegend
              content={<ChartLegendContent nameKey="status" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
