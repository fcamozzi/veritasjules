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
import type { Risk } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Trash2, Undo, AlertTriangle } from "lucide-react";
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

// In a real app, this data would come from a shared state or API
// For this prototype, we'll just use a subset of the mock data
const getMockTrash = () => {
    return initialRisks.filter(risk => risk.id === 'R003' || risk.id === 'R004');
}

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

export default function TrashPage() {
  const { toast } = useToast();
  const [deletedRisks, setDeletedRisks] = useState<Risk[]>(getMockTrash());

  const handleRestoreFromTrash = (riskId: string) => {
    const riskToRestore = deletedRisks.find((r) => r.id === riskId);
    if (riskToRestore) {
      setDeletedRisks(deletedRisks.filter((r) => r.id !== riskId));
      // In a real app, you would also update the risk's status in the database.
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

  return (
    <Card>
        <CardHeader>
            <CardTitle>Lixeira ({deletedRisks.length})</CardTitle>
            <CardDescription>
            Riscos excluídos que podem ser restaurados ou removidos permanentemente.
            </CardDescription>
        </CardHeader>
        <CardContent>
             {deletedRisks.length > 0 ? (
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Nome do Risco</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Nível</TableHead>
                        <TableHead>Responsável</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {deletedRisks.map((risk) => (
                        <TableRow key={risk.id}>
                            <TableCell>
                            <Badge className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md hover:bg-yellow-300">
                                {risk.id}
                            </Badge>
                            </TableCell>
                            <TableCell className="font-medium">{risk.name}</TableCell>
                            <TableCell>{risk.category}</TableCell>
                             <TableCell>
                                <Badge className={cn("text-xs", getLevelColor(risk.level))}>
                                    {risk.level}
                                </Badge>
                            </TableCell>
                            <TableCell>{risk.responsible}</TableCell>
                            <TableCell className="text-right">
                            <TooltipProvider>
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
                            </TooltipProvider>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
              ) : (
                <div className="text-center p-8 text-muted-foreground flex flex-col items-center gap-4">
                    <Trash2 className="h-16 w-16 text-muted-foreground/50" />
                    <p>A lixeira está vazia.</p>
                </div>
              )}
        </CardContent>
    </Card>
  );
}
