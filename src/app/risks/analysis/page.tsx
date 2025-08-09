"use client";

import { useState } from "react";
import { BrainCircuit, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { generateRiskInconsistencyReport } from "@/ai/flows/risk-inconsistency-report";
import { mockRisks } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function AnalysisPage() {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    setLoading(true);
    setReport(null);
    try {
      const riskMatrixData = JSON.stringify(mockRisks, null, 2);
      const result = await generateRiskInconsistencyReport({ riskMatrixData });
      setReport(result.report);
    } catch (error) {
      console.error("Failed to generate report:", error);
      toast({
        variant: "destructive",
        title: "Erro ao gerar relatório",
        description: "Não foi possível conectar ao serviço de IA. Tente novamente mais tarde.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-start pt-8">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle>Análise de Inconsistências</CardTitle>
            <CardDescription>
              Utilize IA para analisar a Matriz de Risco e gerar um relatório automático de inconsistências com sugestões de correção.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Analisando dados...</p>
                <p className="text-sm text-muted-foreground">Isso pode levar alguns instantes.</p>
              </div>
            ) : report ? (
              <div className="prose prose-sm dark:prose-invert max-w-none p-4 bg-muted/50 rounded-md">
                <h3 className="text-lg font-semibold mb-2">Relatório de Inconsistências</h3>
                <pre className="whitespace-pre-wrap font-sans text-sm">{report}</pre>
              </div>
            ) : (
                 <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                    <BrainCircuit className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-semibold">Pronto para analisar</p>
                    <p className="text-sm text-muted-foreground">Clique no botão abaixo para iniciar a análise com IA.</p>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerateReport} disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Gerando...
                </>
              ) : report ? (
                "Gerar Novo Relatório"
              ) : (
                "Gerar Relatório de Inconsistências"
              )}
            </Button>
          </CardFooter>
        </Card>
    </div>
  );
}
