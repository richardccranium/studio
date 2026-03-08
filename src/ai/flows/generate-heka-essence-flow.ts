'use server';
/**
 * @fileOverview A Genkit flow for generating a mystical "Heka" essence analysis of a word.
 *
 * - generateHekaEssence - A function that handles the Heka essence generation process.
 * - GenerateHekaEssenceInput - The input type for the generateHekaEssence function.
 * - GenerateHekaEssenceOutput - The return type for the generateHekaEssence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHekaEssenceInputSchema = z.object({
  word: z.string().describe('The word to analyze for its mystical Heka resonance.'),
});
export type GenerateHekaEssenceInput = z.infer<typeof GenerateHekaEssenceInputSchema>;

const GenerateHekaEssenceOutputSchema = z.object({
  essence: z.string().describe('The mystical essence or spiritual resonance of the word.'),
  resonance: z.string().describe('A poetic description of how this word echoes in the hidden world.'),
  correspondence: z.string().describe('A symbolic correspondence (e.g., element, planet, or archetype) associated with the word.'),
});
export type GenerateHekaEssenceOutput = z.infer<typeof GenerateHekaEssenceOutputSchema>;

export async function generateHekaEssence(input: GenerateHekaEssenceInput): Promise<GenerateHekaEssenceOutput> {
  return generateHekaEssenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHekaEssencePrompt',
  input: {schema: GenerateHekaEssenceInputSchema},
  output: {schema: GenerateHekaEssenceOutputSchema},
  prompt: `You are an initiate of the ancient mysteries of Heka, the power of words.
Analyze the spiritual resonance and mystical essence of the following word.
Provide a poetic and evocative description of its resonance in the unseen world.

Word: "{{{word}}}"`,
});

const generateHekaEssenceFlow = ai.defineFlow(
  {
    name: 'generateHekaEssenceFlow',
    inputSchema: GenerateHekaEssenceInputSchema,
    outputSchema: GenerateHekaEssenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No output received from the Heka essence prompt.');
    }
    return output;
  }
);
