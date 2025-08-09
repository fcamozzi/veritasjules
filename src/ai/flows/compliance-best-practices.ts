'use server';

/**
 * @fileOverview A flow for suggesting compliance best practices based on a given compliance problem.
 *
 * - suggestBestPractices - A function that suggests and ranks potential policies for specific compliance problems.
 * - SuggestBestPracticesInput - The input type for the suggestBestPractices function.
 * - SuggestBestPracticesOutput - The return type for the suggestBestPractices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBestPracticesInputSchema = z.object({
  complianceProblem: z
    .string()
    .describe('The specific compliance problem to address.'),
});
export type SuggestBestPracticesInput = z.infer<typeof SuggestBestPracticesInputSchema>;

const SuggestBestPracticesOutputSchema = z.object({
  suggestedPolicies: z
    .array(z.string())
    .describe('A ranked list of suggested policies to address the compliance problem.'),
});
export type SuggestBestPracticesOutput = z.infer<typeof SuggestBestPracticesOutputSchema>;

export async function suggestBestPractices(input: SuggestBestPracticesInput): Promise<SuggestBestPracticesOutput> {
  return suggestBestPracticesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBestPracticesPrompt',
  input: {schema: SuggestBestPracticesInputSchema},
  output: {schema: SuggestBestPracticesOutputSchema},
  prompt: `Você é um especialista em compliance e deve sugerir e classificar as melhores práticas (políticas) para lidar com o seguinte problema de compliance:

Problema: {{{complianceProblem}}}

Por favor, liste as políticas sugeridas em português, com uma breve explicação de cada uma, e classifique-as por relevância. 
Para termos estrangeiros ou jargões técnicos, use o seguinte formato para fornecer uma explicação: "<Termo>Termo a ser explicado</Termo><Explicação>Explicação do termo</Explicação>".
Use ** para destacar partes importantes do texto.
`,
});

const suggestBestPracticesFlow = ai.defineFlow(
  {
    name: 'suggestBestPracticesFlow',
    inputSchema: SuggestBestPracticesInputSchema,
    outputSchema: SuggestBestPracticesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
