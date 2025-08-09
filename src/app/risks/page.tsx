import { AlertTriangle, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

const inconsistentRisks = [
  {
    id: "R001",
    name: "Vulnerabilidade crítica de cibersegurança na plataforma",
    level: "Baixo",
    status: "Em mitigação",
    inconsistency: "Risco baixo em mitigação - Possível desperdício de recursos",
  },
  {
    id: "R004",
    name: "Perda de certificação SOC 2 Type II",
    level: "Alto",
    status: "Mitigado",
    inconsistency: "Risco crítico mitigado - Requer revisão",
  },
  {
    id: "R010",
    name: "Perda do CTO ou Arquiteto Principal",
    level: "Alto",
    status: "Mitigado",
    inconsistency: "Risco crítico mitigado - Requer revisão",
  },
    {
    id: "R011",
    name: "Falha crítica no processo de backup e disaster recovery",
    level: "Alto",
    status: "Mitigado",
    inconsistency: "Risco crítico mitigado - Requer revisão",
  },
    {
    id: "R013",
    name: "Violação de dados de clientes enterprise",
    level: "Alto",
    status: "Mitigado",
    inconsistency: "Risco crítico mitigado - Requer revisão",
  },
];

const getLevelBadgeVariant = (level: "Baixo" | "Alto") => {
  switch (level) {
    case "Baixo":
      return "bg-green-200 text-green-800 border-green-400";
    case "Alto":
      return "bg-red-200 text-red-800 border-red-400";
    default:
      return "outline";
  }
};

const getStatusBadgeVariant = (status: "Em mitigação" | "Mitigado") => {
    switch (status) {
        case 'Em mitigação': return 'bg-yellow-200 text-yellow-800 border-yellow-400';
        case 'Mitigado': return 'bg-blue-200 text-blue-800 border-blue-400';
        default: return 'outline';
    }
}


export default function InconsistencyReportPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Relatório de Inconsistências
          <Badge variant="destructive" className="text-sm">5</Badge>
        </CardTitle>
        <CardDescription>
          Riscos que requerem atenção devido a inconsistências na classificação ou status.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Nome do Risco</TableHead>
              <TableHead>Nível</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tipo de Inconsistência</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inconsistentRisks.map((risk) => (
              <TableRow key={risk.id}>
                <TableCell>
                  <span className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md">
                    {risk.id}
                  </span>
                </TableCell>
                <TableCell className="font-medium">{risk.name}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn(getLevelBadgeVariant(risk.level as any))}>
                    {risk.level}
                  </Badge>
                </TableCell>
                <TableCell>
                    <Badge variant="outline" className={cn(getStatusBadgeVariant(risk.status as any))}>
                        {risk.status}
                    </Badge>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Info className="h-4 w-4 text-yellow-600" />
                        <span>{risk.inconsistency}</span>
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="mt-6 flex-col items-start gap-4 rounded-lg bg-muted/50 p-4">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Recomendações para Correção</h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>Riscos críticos mitigados devem ser reavaliados quanto ao seu impacto real.</li>
            <li>Riscos baixos em mitigação podem representar uso inadequado de recursos.</li>
            <li>Considere ajustar a classificação ou status conforme a situação atual.</li>
          </ul>
      </CardFooter>
    </Card>
  );
}
