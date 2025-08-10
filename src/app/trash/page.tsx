
"use client";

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
import { useRisks } from "@/contexts/risk-context";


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

export default function TrashPage() {
  const { trashedRisks, restoreFromTrash, deletePermanently } = useRisks();

  return (
    <Card>
        <CardHeader>
            <CardTitle>Lixeira ({trashedRisks.length})</CardTitle>
            <CardDescription className="font-semibold">
            Riscos excluídos que podem ser restaurados ou removidos permanentemente.
            </CardDescription>
        </CardHeader>
        <CardContent>
             {trashedRisks.length > 0 ? (
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Nome do Risco</TableHead>
                        <TableHead>Categorias</TableHead>
                        <TableHead>Nível</TableHead>
                        <TableHead>Responsáveis</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {trashedRisks.map((risk) => (
                        <TableRow key={risk.id}>
                            <TableCell>
                            <Badge className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md hover:bg-yellow-300">
                                {risk.id}
                            </Badge>
                            </TableCell>
                            <TableCell className="font-medium">{risk.name}</TableCell>
                            <TableCell>{risk.categories.join(', ')}</TableCell>
                             <TableCell>
                                <Badge className={cn("text-xs", getLevelColor(risk.level))}>
                                    {risk.level}
                                </Badge>
                            </TableCell>
                            <TableCell>{risk.responsibles.join(', ')}</TableCell>
                            <TableCell className="text-right">
                            <TooltipProvider>
                                <div className="flex gap-2 justify-end">
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                    <Button variant="ghost" size="icon" onClick={() => restoreFromTrash(risk.id)}>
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
                                        <AlertDialogDescription className="font-semibold">
                                        Esta ação não pode ser desfeita. Isso excluirá permanentemente o risco
                                            <strong className="text-foreground"> {risk.name} </strong>
                                            e removerá seus dados de nossos servidores.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                        <AlertDialogAction
                                        onClick={() => deletePermanently(risk.id)}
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
                <div className="text-center p-8 text-foreground font-semibold flex flex-col items-center gap-4">
                    <Trash2 className="h-16 w-16 text-muted-foreground/50" />
                    <p>A lixeira está vazia.</p>
                </div>
              )}
        </CardContent>
    </Card>
  );
}
