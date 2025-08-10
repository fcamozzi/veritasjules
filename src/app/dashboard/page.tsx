
import { AlertTriangle, BookCheck, ShieldCheck, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PillarsChart } from '@/components/charts/pillars-chart';
import { TrainingChart } from '@/components/charts/training-chart';
import { AuditChart } from '@/components/charts/audit-chart';
import { TermTooltip } from '@/components/term-tooltip';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Riscos Críticos</CardTitle>
            <AlertTriangle className="h-4 w-4 text-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-foreground font-semibold">Riscos de alto impacto e probabilidade</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Políticas Ativas</CardTitle>
            <ShieldCheck className="h-4 w-4 text-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-foreground font-semibold">+3 em relação ao mês passado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Treinamentos Concluídos</CardTitle>
            <BookCheck className="h-4 w-4 text-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-foreground font-semibold">Meta de 95% para o Q2</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              <TermTooltip term="KRI" explanation="Key Risk Indicator (Indicador-Chave de Risco) é uma métrica que ajuda a monitorar a exposição a riscos.">
                KRI
              </TermTooltip>
               em Alerta
            </CardTitle>
            <Users className="h-4 w-4 text-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-foreground font-semibold">Indicadores fora da tolerância definida</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
            <PillarsChart />
        </div>
        <div className="lg:col-span-3">
           <TrainingChart />
        </div>
      </div>
       <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-1">
        <AuditChart />
      </div>
    </div>
  );
}
