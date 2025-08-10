
"use client";

import { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { RiskVisualizationChart } from "@/components/charts/risk-visualization-chart";
import type { Risk } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, FileUp, PlusCircle, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useRisks } from "@/contexts/risk-context";
import { RiskFormModal } from '@/components/risks/risk-form-modal';


const getProbabilityColor = (level: number) => {
  if (level >= 4) return "bg-orange-100 text-orange-800";
  if (level >= 3) return "bg-yellow-100 text-yellow-800";
  return "bg-green-100 text-green-800";
};

const getImpactColor = (level: number) => {
  if (level >= 4) return "bg-red-100 text-red-800";
  if (level >= 3) return "bg-orange-100 text-orange-800";
  return "bg-yellow-100 text-yellow-800";
};

const getLevelColor = (level: "BAIXO" | "MÉDIO" | "ALTO" | "EXTREMO") => {
  switch (level) {
    case "EXTREMO":
      return "bg-red-800 text-white";
    case "ALTO":
      return "bg-red-500 text-white";
    case "MÉDIO":
      return "bg-yellow-500 text-black";
    case "BAIXO":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

export default function RisksPage() {
  const { activeRisks, moveToTrash } = useRisks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);

  const handleOpenModal = (risk?: Risk) => {
    setSelectedRisk(risk || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRisk(null);
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
           <div>
            <CardTitle>Riscos Identificados ({activeRisks.length})</CardTitle>
            <CardDescription className="font-semibold">
              Matriz de riscos para identificação, análise e tratamento de ameaças.
            </CardDescription>
          </div>
          <div className="flex gap-2">
           <Button variant="outline">
              <FileUp className="mr-2 h-4 w-4" />
              Exportar
            </Button>
            <Button onClick={() => handleOpenModal()}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Risco
            </Button>
          </div>
        </CardHeader>
        <CardContent>
            {activeRisks.length > 0 ? (
                <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">ID</TableHead>
                    <TableHead>Nome do Risco</TableHead>
                    <TableHead>Causas e Consequências</TableHead>
                    <TableHead>Categorias</TableHead>
                    <TableHead>Probabilidade</TableHead>
                    <TableHead>Impacto</TableHead>
                    <TableHead>Nível</TableHead>
                    <TableHead>Responsáveis</TableHead>
                    <TableHead>Planos de Ação</TableHead>
                    <TableHead>Planos de Contingência</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeRisks.map((risk) => (
                    <TableRow key={risk.id}>
                      <TableCell>
                        <Badge className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md hover:bg-yellow-300">
                          {risk.id}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{risk.name}</TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="outline" size="icon" className="border-primary/50 text-primary hover:bg-primary/10 hover:text-primary">
                                <Info className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs text-sm">
                              <div className="p-2">
                                <h4 className="font-bold mb-2">Causas:</h4>
                                <ul className="list-disc pl-4 mb-4">
                                  {risk.causes.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>
                                <h4 className="font-bold mb-2">Consequências:</h4>
                                <ul className="list-disc pl-4">
                                  {risk.consequences.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell>{risk.categories.join(', ')}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("border", getProbabilityColor(risk.probability.level))}>
                          {risk.probability.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("border", getImpactColor(risk.impact.level))}>
                          {risk.impact.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn("text-xs", getLevelColor(risk.level))}>
                          {risk.level}
                        </Badge>
                      </TableCell>
                      <TableCell>{risk.responsibles.join(', ')}</TableCell>
                       <TableCell>{risk.actionPlans.join(', ')}</TableCell>
                       <TableCell>{risk.contingencyPlans.join(', ')}</TableCell>
                      <TableCell className="text-right">
                        <TooltipProvider>
                            <div className="flex gap-2 justify-end">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => handleOpenModal(risk)}>
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Editar</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => moveToTrash(risk.id)}>
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Mover para Lixeira</TooltipContent>
                              </Tooltip>
                            </div>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              ) : (
                <div className="text-center p-8 text-foreground font-semibold">
                    <p>Nenhum risco ativo no momento.</p>
                </div>
            )}
        </CardContent>
      </Card>
      <RiskVisualizationChart risks={activeRisks} />
      <RiskFormModal 
        risk={selectedRisk}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
