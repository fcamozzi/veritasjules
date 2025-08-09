
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Cell, ResponsiveContainer } from "recharts"
import type { Risk } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

interface RiskVisualizationChartProps {
  risks: Risk[];
}

const levelToValue = {
  'BAIXO': 1,
  'MÉDIO': 2,
  'ALTO': 3,
  'EXTREMO': 4,
};

const valueToLabel = ["", "Baixo", "Médio", "Alto", "Extremo"];

const levelToColor = {
    'BAIXO': 'hsl(var(--chart-1))',
    'MÉDIO': 'hsl(var(--chart-2))',
    'ALTO': 'hsl(var(--chart-3))',
    'EXTREMO': 'hsl(var(--chart-5))',
};

export function RiskVisualizationChart({ risks }: RiskVisualizationChartProps) {
  const chartData = risks.map(risk => ({
    id: risk.id,
    levelValue: levelToValue[risk.level] || 0,
    level: risk.level,
    name: risk.name,
    color: levelToColor[risk.level]
  }));
  
  const legendPayload = [
    { value: 'Baixo', type: 'square', id: 'ID01', color: levelToColor['BAIXO'] },
    { value: 'Médio', type: 'square', id: 'ID02', color: levelToColor['MÉDIO'] },
    { value: 'Alto', type: 'square', id: 'ID03', color: levelToColor['ALTO'] },
    { value: 'Extremo', type: 'square', id: 'ID04', color: levelToColor['EXTREMO'] },
  ];

  const barWidth = 60;
  const minChartWidth = chartData.length * barWidth;


  return (
    <Card>
        <CardHeader>
          <CardTitle>Visualização de Riscos - Gráfico de Colunas</CardTitle>
          <CardDescription>
            Cada coluna representa um risco da tabela, com a altura e cor indicando seu nível. Role para os lados se houver muitos riscos.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="w-full overflow-x-auto">
                <ResponsiveContainer width={Math.max(minChartWidth, 300)} height={350}>
                  <BarChart 
                    accessibilityLayer 
                    data={chartData}
                    margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                  >
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis
                      dataKey="id"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      padding={{ left: 20, right: 20 }}
                      interval={0}
                    />
                    <YAxis
                      dataKey="levelValue"
                      type="number"
                      domain={[0, 4]}
                      ticks={[1, 2, 3, 4]}
                      tickFormatter={(value) => valueToLabel[value]}
                      tickLine={false}
                      axisLine={false}
                      width={80}
                    />
                    <Tooltip
                      cursor={{ fill: 'hsl(var(--muted))' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="p-2 bg-background border rounded-md shadow-md">
                               <p className="font-bold">{`${payload[0].payload.id}: ${payload[0].payload.name}`}</p>
                               <p className="text-sm" style={{color: payload[0].payload.color}}>
                                Nível: 
                                <span className="font-bold"> {payload[0].payload.level}</span>
                               </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend content={
                        <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                            {legendPayload.map((entry) => (
                                <div key={entry.id} className="flex items-center gap-2">
                                    <div className="w-3 h-3" style={{ backgroundColor: entry.color }}></div>
                                    <span>{entry.value}</span>
                                </div>
                            ))}
                        </div>
                    } />
                    <Bar dataKey="levelValue" radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
            </div>
        </CardContent>
      </Card>
  )
}
