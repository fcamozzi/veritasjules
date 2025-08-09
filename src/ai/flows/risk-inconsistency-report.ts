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
  prompt: `Você é um especialista em compliance e gestão de riscos.

  Analise a matriz de riscos fornecida em formato JSON e gere um relatório de inconsistências detectadas.
  O relatório deve identificar as inconsistências e sugerir possíveis correções.

  Matriz de Riscos:
  {{riskMatrixData}}

  Formato do relatório:
  - Inconsistência: [Descrição da inconsistência]
    - Sugestão: [Sugestão de correção]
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
