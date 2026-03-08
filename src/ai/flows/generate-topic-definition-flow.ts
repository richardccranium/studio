'use server';
/**
 * @fileOverview A Genkit flow for generating descriptive text definitions for a given topic.
 *
 * - generateTopicDefinition - A function that handles the generation of a topic definition.
 * - GenerateTopicDefinitionInput - The input type for the generateTopicDefinition function.
 * - GenerateTopicDefinitionOutput - The return type for the generateTopicDefinition function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTopicDefinitionInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate a descriptive definition.'),
});
export type GenerateTopicDefinitionInput = z.infer<typeof GenerateTopicDefinitionInputSchema>;

const GenerateTopicDefinitionOutputSchema = z.object({
  definition: z.string().describe('A descriptive definition of the provided topic.'),
});
export type GenerateTopicDefinitionOutput = z.infer<typeof GenerateTopicDefinitionOutputSchema>;

export async function generateTopicDefinition(input: GenerateTopicDefinitionInput): Promise<GenerateTopicDefinitionOutput> {
  return generateTopicDefinitionFlow(input);
}

const generateTopicDefinitionPrompt = ai.definePrompt({
  name: 'generateTopicDefinitionPrompt',
  input: {schema: GenerateTopicDefinitionInputSchema},
  output: {schema: GenerateTopicDefinitionOutputSchema},
  prompt: `You are an expert encyclopedist tasked with providing a concise and highly descriptive definition for a given topic. Your goal is to offer a comprehensive explanation that captures the essence and key aspects of the topic, suitable for someone looking to quickly understand a new concept.

Provide a detailed and descriptive definition for the following topic: {{{topic}}}`,
});

const generateTopicDefinitionFlow = ai.defineFlow(
  {
    name: 'generateTopicDefinitionFlow',
    inputSchema: GenerateTopicDefinitionInputSchema,
    outputSchema: GenerateTopicDefinitionOutputSchema,
  },
  async (input) => {
    const {output} = await generateTopicDefinitionPrompt(input);
    return output!;
  }
);
