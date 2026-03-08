'use server';
/**
 * @fileOverview A Genkit flow for generating synonyms for a given word.
 *
 * - generateWordSynonyms - A function that handles the synonym generation process.
 * - GenerateWordSynonymsInput - The input type for the generateWordSynonyms function.
 * - GenerateWordSynonymsOutput - The return type for the generateWordSynonyms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWordSynonymsInputSchema = z.object({
  word: z.string().describe('The word for which to generate synonyms and similar terms.'),
});
export type GenerateWordSynonymsInput = z.infer<typeof GenerateWordSynonymsInputSchema>;

const GenerateWordSynonymsOutputSchema = z.object({
  synonyms: z.array(z.string()).describe('A list of synonyms and similar terms for the given word.'),
});
export type GenerateWordSynonymsOutput = z.infer<typeof GenerateWordSynonymsOutputSchema>;

export async function generateWordSynonyms(input: GenerateWordSynonymsInput): Promise<GenerateWordSynonymsOutput> {
  return generateWordSynonymsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWordSynonymsPrompt',
  input: {schema: GenerateWordSynonymsInputSchema},
  output: {schema: GenerateWordSynonymsOutputSchema},
  prompt: `You are an expert lexicographer and thesaurus, specializing in providing synonyms and similar terms.

Generate a list of synonyms and similar terms for the word "{{{word}}}".

Provide your response exclusively in JSON format, matching the following structure:

\`\`\`json
{
  "synonyms": ["term1", "term2", "term3"]
}
\`\`\``,
});

const generateWordSynonymsFlow = ai.defineFlow(
  {
    name: 'generateWordSynonymsFlow',
    inputSchema: GenerateWordSynonymsInputSchema,
    outputSchema: GenerateWordSynonymsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
