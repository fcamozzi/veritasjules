import { File, ListFilter, MoreHorizontal, Pencil, PlusCircle, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { mockRisks } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const getStatusBadgeVariant = (status: 'Em Mitigação' | 'Monitoramento' | 'Mitigado' | 'Identificado') => {
  switch (status) {
    case 'Identificado': return 'bg-red-500 text-white';
    case 'Em Mitigação': return 'bg-yellow-500 text-black';
    case 'Monitoramento': return 'bg-blue-500 text-white';
    case 'Mitigado': return 'bg-green-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

const getLevelBadgeVariant = (level: 'BAIXO' | 'MÉDIO' | 'ALTO') => {
  switch (level) {
    case 'BAIXO': return 'bg-green-600 text-white';
    case 'MÉDIO': return 'bg-yellow-600 text-black';
    case 'ALTO': return 'bg-red-600 text-white';
    default: return 'outline';
  }
};

const getPILevelBadgeVariant = (level: number) => {
  switch (level) {
    case 1: return 'bg-blue-100 text-blue-800';
    case 2: return 'bg-green-100 text-green-800';
    case 3: return 'bg-yellow-100 text-yellow-800';
    case 4: return 'bg-orange-100 text-orange-800';
    case 5: return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function RisksPage() {
  return (
    <Tabs defaultValue="all">
      <div className="flex items-center mb-4">
        <CardTitle>Riscos Identificados ({mockRisks.length})</CardTitle>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <ListFilter className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Filtro
            </span>
          </Button>
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Exportar
            </span>
          </Button>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Adicionar Risco
            </span>
          </Button>
        </div>
      </div>
      <TabsContent value="all">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px] text-center">ID</TableHead>
                  <TableHead className="min-w-[250px]">Nome do Risco</TableHead>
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
                {mockRisks.map((risk) => (
                  <TableRow key={risk.id}>
                    <TableCell className="text-center">
                      <span className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md">
                        {risk.id}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium">{risk.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-gray-700 text-white">{risk.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold", getPILevelBadgeVariant(risk.probability.level))}>{risk.probability.level}</span>
                          <span>{risk.probability.label}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold", getPILevelBadgeVariant(risk.impact.level))}>{risk.impact.level}</span>
                          <span>{risk.impact.label}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="default" className={cn('font-bold', getLevelBadgeVariant(risk.level))}>{risk.level}</Badge>
                    </TableCell>
                     <TableCell>{risk.responsible}</TableCell>
                    <TableCell>
                      <Badge variant="default" className={cn(getStatusBadgeVariant(risk.status))}>{risk.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pencil className="h-4 w-4" />
                         <span className="sr-only">Editar</span>
                      </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4" />
                         <span className="sr-only">Deletar</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
