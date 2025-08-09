"use client";

import { cn } from "@/lib/utils";
import type { Risk } from "@/lib/types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface RiskHeatmapProps {
  risks: Risk[];
}

const impactLevels = ["Baixo", "Médio", "Alto"];
const probabilityLevels = ["Baixa", "Média", "Alta"];

const getColor = (impact: number, probability: number) => {
    const score = (impact + 1) * (probability + 1);
    if (score >= 6) return "bg-red-500 hover:bg-red-600"; // Alto-Alto, Alto-Médio, Médio-Alto
    if (score >= 4) return "bg-yellow-500 hover:bg-yellow-600"; // Alto-Baixo, Médio-Médio, Baixo-Alto
    return "bg-green-500 hover:bg-green-600"; // Outros
};

export function RiskHeatmap({ risks }: RiskHeatmapProps) {
  const heatmapData: { [key: string]: Risk[] } = {};

  probabilityLevels.forEach((prob) => {
    impactLevels.forEach((imp) => {
      heatmapData[`${prob}-${imp}`] = [];
    });
  });

  risks.forEach((risk) => {
    const key = `${risk.probability}-${risk.impact}`;
    if (heatmapData[key]) {
      heatmapData[key].push(risk);
    }
  });

  return (
    <TooltipProvider>
      <div className="flex">
        <div className="flex flex-col-reverse justify-around text-sm font-medium pr-4 pt-8 text-right">
          {probabilityLevels.map((prob) => (
            <div key={prob} className="h-20 flex items-center justify-end">
              {prob}
            </div>
          ))}
          <div className="h-8"></div>
        </div>
        <div className="flex-1">
            <div className="grid grid-cols-3 gap-1">
            {probabilityLevels.slice().reverse().map((prob, probIndex) =>
                impactLevels.map((imp, impIndex) => {
                const cellRisks = heatmapData[`${prob}-${imp}`] || [];
                const color = getColor(impIndex, probIndex);
                
                return (
                    <Tooltip key={`${prob}-${imp}`}>
                        <TooltipTrigger asChild>
                            <div className={cn(
                                "h-20 rounded-md flex items-center justify-center text-white font-bold text-xl transition-colors cursor-pointer",
                                color
                            )}>
                                {cellRisks.length > 0 && cellRisks.length}
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="font-bold">{`${prob}, ${imp}`}</p>
                            {cellRisks.length > 0 ? (
                                <ul className="list-disc pl-4 text-muted-foreground">
                                {cellRisks.map((risk) => (
                                    <li key={risk.id}>{risk.risk}</li>
                                ))}
                                </ul>
                            ) : (
                                <p className="text-muted-foreground">Nenhum risco</p>
                            )}
                        </TooltipContent>
                    </Tooltip>
                );
                })
            )}
            </div>
            <div className="grid grid-cols-3 text-center text-sm font-medium mt-2">
            {impactLevels.map((imp) => (
                <div key={imp}>{imp}</div>
            ))}
            </div>
        </div>
      </div>
      <div className="text-center mt-4 font-semibold text-lg">
          <p>Probabilidade x Impacto</p>
      </div>
    </TooltipProvider>
  );
}
