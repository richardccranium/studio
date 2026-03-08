'use server';
/**
 * @fileOverview An AI agent that analyzes the origin and historical linguistic development of a word.
 *
 * - analyzeWordEtymology - A function that handles the word etymology analysis process.
 * - AnalyzeWordEtymologyInput - The input type for the analyzeWordEtymology function.
 * - AnalyzeWordEtymologyOutput - The return type for the analyzeWordEtymology function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeWordEtymologyInputSchema = z.object({
  word: z.string().describe('The word for which to analyze its etymology.'),
});
export type AnalyzeWordEtymologyInput = z.infer<
  typeof AnalyzeWordEtymologyInputSchema
>;

const AnalyzeWordEtymologyOutputSchema = z.object({
  etymology: z
    .string()
    .describe('A detailed explanation of the word\'s origin and historical linguistic development.'),
  language_of_origin: z
    .string()
    .optional()
    .describe('The primary language from which the word originated, if known.'),
  time_period_of_origin: z
    .string()
    .optional()
    .describe('The approximate time period (e.g., "Old English," "14th Century") when the word originated or entered its current form, if known.'),
  related_words: z
    .array(z.string())
    .optional()
    .describe('An array of related words or cognates in other languages, if applicable.'),
});
export type AnalyzeWordEtymologyOutput = z.infer<
  typeof AnalyzeWordEtymologyOutputSchema
>;

export async function analyzeWordEtymology(
  input: AnalyzeWordEtymologyInput
): Promise<AnalyzeWordEtymologyOutput> {
  return analyzeWordEtymologyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeWordEtymologyPrompt',
  input: {schema: AnalyzeWordEtymologyInputSchema},
  output: {schema: AnalyzeWordEtymologyOutputSchema},
  prompt: `You are an expert etymologist. Your task is to provide a comprehensive analysis of the origin and historical linguistic development of the given word. Focus on its roots, transformations, and significant historical contexts.

Word: {{{word}}}`,
});

const analyzeWordEtymologyFlow = ai.defineFlow(
  {
    name: 'analyzeWordEtymologyFlow',
    inputSchema: AnalyzeWordEtymologyInputSchema,
    outputSchema: AnalyzeWordEtymologyOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
