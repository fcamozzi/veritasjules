
"use client";

import { File, MoreHorizontal, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockActionPlans } from "@/lib/mock-data";
import type { ActionPlan } from "@/lib/types";

const getPriorityVariant = (priority: ActionPlan['priority']) => {
    switch (priority) {
      case 'Crítica': return 'destructive';
      case 'Alta': return 'default';
      case 'Média': return 'secondary';
      default: return 'outline';
    }
};

const getStatusVariant = (status: ActionPlan['status']) => {
    switch (status) {
        case 'Implantados': return 'default';
        case 'Em Implantação': return 'secondary';
        case 'Existente': return 'outline';
        case 'Sobrestados': return 'destructive';
        default: return 'outline';
    }
};

export default function ActionPlansPage() {
    const actionPlans = mockActionPlans.filter(p => p.type === 'Ação');
    const contingencyPlans = mockActionPlans.filter(p => p.type === 'Contingência');

    const renderActionPlansTable = (data: typeof mockActionPlans) => (
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Prioridade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Responsável</TableHead>
                <TableHead>Prazo</TableHead>
                <TableHead>
                    <span className="sr-only">Ações</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">
                        <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">{item.id}</Badge>
                    </TableCell>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>
                        <Badge variant={getPriorityVariant(item.priority)}>{item.priority}</Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
                    </TableCell>
                    <TableCell>{item.assignee}</TableCell>
                    <TableCell>{item.dueDate}</TableCell>
                    <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Mover para Lixeira</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    );

    const renderContingencyPlansTable = (data: typeof mockActionPlans) => (
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data da Última Simulação</TableHead>
                <TableHead>Previsão Próxima Simulação</TableHead>
                <TableHead>
                    <span className="sr-only">Ações</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">
                        <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">{item.id}</Badge>
                    </TableCell>
                    <TableCell>{item.title}</TableCell>
                     <TableCell>
                        <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
                    </TableCell>
                    <TableCell>{item.lastSimulationDate || 'N/A'}</TableCell>
                    <TableCell>{item.nextSimulationDate || 'N/A'}</TableCell>
                    <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Mover para Lixeira</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Planos de Ação e Contingência</CardTitle>
                <CardDescription className="font-semibold">
                    Gerencie todos os planos para mitigar riscos e lidar com incidentes.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" className="h-8 gap-1">
                    <File className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Exportar
                    </span>
                </Button>
                <Button size="sm" className="h-8 gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Adicionar Plano
                    </span>
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="actions">
            <TabsList>
                <TabsTrigger value="actions">Planos de Ação ({actionPlans.length})</TabsTrigger>
                <TabsTrigger value="contingencies">Planos de Contingência ({contingencyPlans.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="actions">
                {renderActionPlansTable(actionPlans)}
            </TabsContent>
            <TabsContent value="contingencies">
                {renderContingencyPlansTable(contingencyPlans)}
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
