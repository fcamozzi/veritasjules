"use client";

import { useState } from "react";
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
import { mockRisks as initialRisks } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { RiskVisualizationChart } from "@/components/charts/risk-visualization-chart";
import type { Risk } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Undo, AlertTriangle, FileUp } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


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
      return "bg-red-700 text-white";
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
  const { toast } = useToast();
  const [risks, setRisks] = useState<Risk[]>(initialRisks);
  const [deletedRisks, setDeletedRisks] = useState<Risk[]>([]);

  const handleMoveToTrash = (riskId: string) => {
    const riskToMove = risks.find((r) => r.id === riskId);
    if (riskToMove) {
      setRisks(risks.filter((r) => r.id !== riskId));
      setDeletedRisks([...deletedRisks, riskToMove]);
      toast({
        title: "Risco movido para a lixeira",
        description: `O risco "${riskToMove.name}" foi movido para a lixeira.`,
      });
    }
  };

  const handleRestoreFromTrash = (riskId: string) => {
    const riskToRestore = deletedRisks.find((r) => r.id === riskId);
    if (riskToRestore) {
      setDeletedRisks(deletedRisks.filter((r) => r.id !== riskId));
      setRisks([...risks, riskToRestore]);
       toast({
        title: "Risco restaurado",
        description: `O risco "${riskToRestore.name}" foi restaurado.`,
      });
    }
  };

  const handlePermanentlyDelete = (riskId: string) => {
    const riskToDelete = deletedRisks.find(r => r.id === riskId);
    if (riskToDelete) {
        setDeletedRisks(deletedRisks.filter((r) => r.id !== riskId));
        toast({
            variant: "destructive",
            title: "Risco excluído permanentemente",
            description: `O risco "${riskToDelete.name}" foi removido para sempre.`,
        });
    }
  };

  const renderRisksTable = (data: Risk[], isTrash = false) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">ID</TableHead>
          <TableHead>Nome do Risco</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead>Probabilidade</TableHead>
          <TableHead>Impacto</TableHead>
          <TableHead>Nível</TableHead>
          <TableHead>Responsável</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((risk) => (
          <TableRow key={risk.id}>
            <TableCell>
              <span className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md">
                {risk.id}
              </span>
            </TableCell>
            <TableCell className="font-medium">{risk.name}</TableCell>
            <TableCell>{risk.category}</TableCell>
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
            <TableCell>{risk.responsible}</TableCell>
            <TableCell>
              <Badge variant="secondary">{risk.status}</Badge>
            </TableCell>
            <TableCell className="text-right">
              <TooltipProvider>
                {isTrash ? (
                   <div className="flex gap-2 justify-end">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => handleRestoreFromTrash(risk.id)}>
                          <Undo className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Restaurar</TooltipContent>
                    </Tooltip>
                    <AlertDialog>
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                        </TooltipTrigger>
                         <TooltipContent>Excluir Permanentemente</TooltipContent>
                      </Tooltip>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                           <AlertDialogTitle>
                            <AlertTriangle className="inline-block h-5 w-5 mr-2 text-destructive" />
                            Tem certeza absoluta?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Esta ação não pode ser desfeita. Isso excluirá permanentemente o risco
                             <strong className="text-foreground"> {risk.name} </strong>
                             e removerá seus dados de nossos servidores.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handlePermanentlyDelete(risk.id)}
                            className="bg-destructive hover:bg-destructive/90"
                          >
                            Sim, excluir permanentemente
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ) : (
                  <div className="flex gap-2 justify-end">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Editar</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => handleMoveToTrash(risk.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Mover para Lixeira</TooltipContent>
                    </Tooltip>
                  </div>
                )}
              </TooltipProvider>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
           <div>
            <CardTitle>Riscos Identificados ({risks.length})</CardTitle>
            <CardDescription>
              Matriz de riscos para identificação, análise e tratamento de ameaças.
            </CardDescription>
          </div>
           <Button variant="outline">
              <FileUp className="mr-2 h-4 w-4" />
              Exportar
            </Button>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="active">
            <TabsList>
              <TabsTrigger value="active">Riscos Ativos ({risks.length})</TabsTrigger>
              <TabsTrigger value="trash">
                <Trash2 className="mr-2 h-4 w-4" /> Lixeira ({deletedRisks.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="active">
              {risks.length > 0 ? (
                renderRisksTable(risks)
              ) : (
                <div className="text-center p-8 text-muted-foreground">
                    <p>Nenhum risco ativo no momento.</p>
                </div>
              )}
            </TabsContent>
            <TabsContent value="trash">
               {deletedRisks.length > 0 ? (
                renderRisksTable(deletedRisks, true)
              ) : (
                <div className="text-center p-8 text-muted-foreground">
                    <p>A lixeira está vazia.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Visualização de Riscos - Gráfico de Barras</CardTitle>
          <CardDescription>
            Visualização gráfica dos riscos identificados.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RiskVisualizationChart risks={risks} />
        </CardContent>
      </Card>
    </div>
  );
}
