'use server';
/**
 * @fileOverview A Genkit flow for analyzing the morphological structure of a word.
 *
 * - analyzeWordMorphology - A function that handles the morphological analysis process.
 * - AnalyzeWordMorphologyInput - The input type for the analyzeWordMorphology function.
 * - AnalyzeWordMorphologyOutput - The return type for the analyzeWordMorphology function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeWordMorphologyInputSchema = z.object({
  word: z.string().describe('The word to be analyzed for its morphology.'),
});
export type AnalyzeWordMorphologyInput = z.infer<typeof AnalyzeWordMorphologyInputSchema>;

const MorphemeSchema = z.object({
  type: z.enum(['root', 'prefix', 'suffix', 'base']).describe('The type of morpheme (e.g., root, prefix, suffix, base word).'),
  value: z.string().describe('The morpheme itself.'),
  meaning: z.string().describe('The meaning of the morpheme.'),
  grammaticalFunction: z.string().describe('The grammatical function or role of the morpheme (e.g., indicating tense, number, derivation).'),
});

const AnalyzeWordMorphologyOutputSchema = z.object({
  word: z.string().describe('The original word analyzed.'),
  morphemes: z.array(MorphemeSchema).describe('An array of identified morphemes, their types, values, meanings, and grammatical functions.'),
  explanation: z.string().describe('A comprehensive explanation of the word\'s morphological structure and its overall meaning.'),
});
export type AnalyzeWordMorphologyOutput = z.infer<typeof AnalyzeWordMorphologyOutputSchema>;

export async function analyzeWordMorphology(input: AnalyzeWordMorphologyInput): Promise<AnalyzeWordMorphologyOutput> {
  return analyzeWordMorphologyFlow(input);
}

const analyzeWordMorphologyPrompt = ai.definePrompt({
  name: 'analyzeWordMorphologyPrompt',
  input: { schema: AnalyzeWordMorphologyInputSchema },
  output: { schema: AnalyzeWordMorphologyOutputSchema },
  prompt: `You are an expert linguist specializing in morphological analysis. Your task is to break down the given word into its constituent morphemes (roots, prefixes, suffixes, or base words). For each morpheme, identify its type, value, meaning, and grammatical function.

Finally, provide a comprehensive explanation of the word's morphological structure and its overall meaning derived from its parts.

Word to analyze: "{{{word}}}"

Ensure your output strictly follows the JSON schema provided, including all fields for each morpheme and the overall explanation.`,
});

const analyzeWordMorphologyFlow = ai.defineFlow(
  {
    name: 'analyzeWordMorphologyFlow',
    inputSchema: AnalyzeWordMorphologyInputSchema,
    outputSchema: AnalyzeWordMorphologyOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeWordMorphologyPrompt(input);
    if (!output) {
      throw new Error('No output received from the prompt.');
    }
    return output;
  }
);
