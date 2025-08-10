
"use client";

import { useState } from 'react';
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
import type { ActionPlan } from "@/lib/types";
import { useActionPlans } from '@/contexts/action-plan-context';
import { ActionPlanFormModal } from '@/components/action-plans/action-plan-form-modal';
import { format, parseISO } from 'date-fns';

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
    const { actionPlans: allPlans } = useActionPlans();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<ActionPlan | null>(null);
    
    const actionPlans = allPlans.filter(p => p.type === 'Ação');
    const contingencyPlans = allPlans.filter(p => p.type === 'Contingência');

    const handleOpenModal = (plan?: ActionPlan) => {
        setSelectedPlan(plan || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedPlan(null);
    };

    const formatDate = (dateString?: string) => {
        if (!dateString || dateString === 'N/A') return 'N/A';
        try {
            // Check if it's an ISO string (from new Date()) or 'YYYY-MM-DD' from mock-data
            const date = dateString.includes('T') ? parseISO(dateString) : new Date(dateString + 'T00:00:00');
            return format(date, 'dd/MM/yyyy');
        } catch (error) {
            console.error("Error formatting date:", dateString, error);
            return 'Data inválida';
        }
    };
    
    const renderActionPlansTable = (data: ActionPlan[]) => (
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
                    <TableCell>{formatDate(item.dueDate)}</TableCell>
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
                        <DropdownMenuItem onSelect={() => handleOpenModal(item)}>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Mover para Lixeira</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    );

    const renderContingencyPlansTable = (data: ActionPlan[]) => (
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
                    <TableCell>{formatDate(item.lastSimulationDate)}</TableCell>
                    <TableCell>{formatDate(item.nextSimulationDate)}</TableCell>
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
                        <DropdownMenuItem onSelect={() => handleOpenModal(item)}>Editar</DropdownMenuItem>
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
    <>
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Planos de Ação e Contingência</CardTitle>
                <CardDescription>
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
                <Button size="sm" className="h-8 gap-1" onClick={() => handleOpenModal()}>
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
     <ActionPlanFormModal 
        plan={selectedPlan}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
