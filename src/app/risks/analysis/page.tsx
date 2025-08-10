
"use client";

import { useState, useMemo } from "react";
import { BrainCircuit, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { generateRiskInconsistencyReport } from "@/ai/flows/risk-inconsistency-report";
import { mockRisks } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

type ReportLine = {
  type: 'title' | 'text' | 'id';
  content: string;
};

// Helper function to parse the AI response
const parseReport = (report: string): ReportLine[][] => {
  const sections = report.split('[INCONSISTENCIA]').filter(s => s.trim() !== '');

  return sections.map(section => {
    const lines: ReportLine[] = [];
    const fullText = '[INCONSISTENCIA]' + section;
    const parts = fullText.split(/(\[ID:R\d{3}\]|\[ANALISE\]|\[SUGESTAO\])/g);
    
    parts.forEach(part => {
        if (part.startsWith('[ID:')) {
            lines.push({ type: 'id', content: part.match(/R\d{3}/)?.[0] || '' });
        } else if (part === '[INCONSISTENCIA]') {
            lines.push({ type: 'title', content: 'Inconsistência Detectada:' });
        } else if (part === '[ANALISE]') {
            lines.push({ type: 'title', content: 'Análise:' });
        } else if (part === '[SUGESTAO]') {
            lines.push({ type: 'title', content: 'Sugestão de Correção:' });
        } else if (part.trim()) {
            lines.push({ type: 'text', content: part.trim() });
        }
    });

    return lines;
  });
};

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

  const parsedReport = useMemo(() => {
    if (!report) return null;
    if (report.startsWith("Nenhuma inconsistência")) return [[{ type: 'text' as 'text', content: report }]];
    return parseReport(report);
  }, [report]);

  return (
    <div className="flex justify-center items-start pt-8">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle>Análise de Inconsistências</CardTitle>
            <CardDescription className="font-semibold">
              Utilize IA para analisar a Matriz de Risco e gerar um relatório automático de inconsistências com sugestões de correção.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Analisando dados...</p>
                <p className="text-sm text-foreground font-semibold">Isso pode levar alguns instantes.</p>
              </div>
            ) : parsedReport ? (
              <div className="p-4 bg-muted/50 rounded-md space-y-6">
                <h3 className="text-lg font-semibold mb-2">Relatório de Inconsistências</h3>
                {parsedReport.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="space-y-2 border-b border-muted pb-4 last:border-b-0 last:pb-0">
                    {section.map((line, lineIndex) => {
                      switch (line.type) {
                        case 'title':
                          return <p key={lineIndex} className="font-bold text-base mt-3">{line.content}</p>;
                        case 'id':
                          return <Badge key={lineIndex} className="bg-yellow-200 text-black font-medium py-1 px-2 rounded-md hover:bg-yellow-300 ml-1 mr-1">{line.content}</Badge>;
                        case 'text':
                          return <span key={lineIndex} className="text-sm text-foreground/80">{line.content}</span>;
                        default:
                          return null;
                      }
                    })}
                  </div>
                ))}
              </div>
            ) : (
                 <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                    <BrainCircuit className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-semibold">Pronto para analisar</p>
                    <p className="text-sm text-foreground font-semibold">Clique no botão abaixo para iniciar a análise com IA.</p>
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
