// Risk Inconsistency Report
'use server';
/**
 * @fileOverview Generates a report of inconsistencies detected in the risk matrix.
 *
 * - generateRiskInconsistencyReport - A function that handles the generation of the risk inconsistency report.
 * - RiskInconsistencyReportInput - The input type for the generateRiskInconsistencyReport function.
 * - RiskInconsistencyReportOutput - The return type for the generateRiskInconsistencyReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskInconsistencyReportInputSchema = z.object({
  riskMatrixData: z.string().describe('The risk matrix data in JSON format.'),
});
export type RiskInconsistencyReportInput = z.infer<typeof RiskInconsistencyReportInputSchema>;

const RiskInconsistencyReportOutputSchema = z.object({
  report: z.string().describe('The generated inconsistency report with possible corrections.'),
});
export type RiskInconsistencyReportOutput = z.infer<typeof RiskInconsistencyReportOutputSchema>;

export async function generateRiskInconsistencyReport(
  input: RiskInconsistencyReportInput
): Promise<RiskInconsistencyReportOutput> {
  return riskInconsistencyReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'riskInconsistencyReportPrompt',
  input: {schema: RiskInconsistencyReportInputSchema},
  output: {schema: RiskInconsistencyReportOutputSchema},
  prompt: `Você é um consultor sênior de GRC (Governança, Riscos e Compliance), especialista em análise de matriz de riscos. Sua tarefa é analisar a matriz de riscos fornecida em formato JSON e gerar um relatório claro e acionável sobre as inconsistências detectadas.

Analise os seguintes dados da matriz de riscos:
{{riskMatrixData}}

Procure por inconsistências como:
- Riscos Críticos Sem Mitigação: Riscos com nível 'ALTO' ou 'EXTREMO' que não possuem Planos de Ação ('actionPlans') ou Planos de Contingência ('contingencyPlans') associados.
- Responsáveis Incompatíveis: Riscos de uma categoria específica (ex: 'Tecnológico', 'Legal') que não têm um responsável apropriado (ex: 'CTO', 'Legal Counsel').
- Descrições Vagas: Nomes de risco que são muito genéricos e não descrevem uma ameaça específica e seu impacto potencial.
- Nível de Risco Inconsistente: Casos onde o 'level' (BAIXO, MÉDIO, ALTO, EXTREMO) não parece corresponder à combinação de 'probability' e 'impact'.

Para cada inconsistência encontrada, siga ESTRITAMENTE o formato abaixo, usando os marcadores exatos. Mencione o ID do risco usando o formato [ID:RXXX].

[INCONSISTENCIA] Descreva a inconsistência de forma clara, mencionando o [ID:RXXX] do risco.
[ANALISE] Explique por que isso é um problema ou uma inconsistência.
[SUGESTAO] Ofereça uma sugestão prática e específica para corrigir o problema.

Se nenhuma inconsistência for encontrada, retorne um relatório indicando que "Nenhuma inconsistência significativa foi detectada na análise da matriz de riscos."
`,
});

const riskInconsistencyReportFlow = ai.defineFlow(
  {
    name: 'riskInconsistencyReportFlow',
    inputSchema: RiskInconsistencyReportInputSchema,
    outputSchema: RiskInconsistencyReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
