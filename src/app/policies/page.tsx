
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
import { mockPolicies } from "@/lib/mock-data";
import { TermTooltip } from "@/components/term-tooltip";

const getBadgeVariant = (status: 'Ativo' | 'Em Desenvolvimento') => {
  switch (status) {
    case 'Ativo': return 'default';
    case 'Em Desenvolvimento': return 'secondary';
    default: return 'outline';
  }
};

export default function PoliciesPage() {
    const policies = mockPolicies.filter(p => p.type === 'Política');
    const procedures = mockPolicies.filter(p => p.type === 'Procedimento');
    const templates = mockPolicies.filter(p => p.type === 'Template');

    const renderTable = (data: typeof mockPolicies) => (
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Data de Criação</TableHead>
                <TableHead>
                    <span className="sr-only">Ações</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell>
                        <Badge variant={getBadgeVariant(item.status)}>{item.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{item.createdAt}</TableCell>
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
                        <DropdownMenuItem>Ver</DropdownMenuItem>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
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
                <CardTitle className="flex items-center gap-2">
                    Gestão de Políticas
                    <TermTooltip term="Bluebook" explanation="Repositório central para políticas, procedimentos e outros documentos importantes de governança.">
                        (Bluebook)
                    </TermTooltip>
                </CardTitle>
                <CardDescription className="font-semibold">
                    Gerencie políticas, procedimentos e templates da sua organização.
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
                    Adicionar
                    </span>
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="policies">
            <TabsList>
                <TabsTrigger value="policies">Políticas</TabsTrigger>
                <TabsTrigger value="procedures">Procedimentos</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
            </TabsList>
            <TabsContent value="policies">
                {renderTable(policies)}
            </TabsContent>
            <TabsContent value="procedures">
                {renderTable(procedures)}
            </TabsContent>
            <TabsContent value="templates">
                {renderTable(templates)}
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
