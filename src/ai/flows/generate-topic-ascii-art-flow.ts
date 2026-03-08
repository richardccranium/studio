'use server';
/**
 * @fileOverview A Genkit flow for generating unique ASCII art based on a given topic.
 *
 * - generateTopicAsciiArt - A function that handles the ASCII art generation process.
 * - GenerateTopicAsciiArtInput - The input type for the generateTopicAsciiArt function.
 * - GenerateTopicAsciiArtOutput - The return type for the generateTopicAsciiArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTopicAsciiArtInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate ASCII art.'),
});
export type GenerateTopicAsciiArtInput = z.infer<typeof GenerateTopicAsciiArtInputSchema>;

const GenerateTopicAsciiArtOutputSchema = z.object({
  asciiArt: z.string().describe('The generated ASCII art for the topic.'),
});
export type GenerateTopicAsciiArtOutput = z.infer<typeof GenerateTopicAsciiArtOutputSchema>;

export async function generateTopicAsciiArt(
  input: GenerateTopicAsciiArtInput
): Promise<GenerateTopicAsciiArtOutput> {
  return generateTopicAsciiArtFlow(input);
}

const generateTopicAsciiArtPrompt = ai.definePrompt({
  name: 'generateTopicAsciiArtPrompt',
  input: {schema: GenerateTopicAsciiArtInputSchema},
  output: {schema: GenerateTopicAsciiArtOutputSchema},
  prompt: `Generate unique, creative ASCII art for the following topic.
The ASCII art should be visually distinctive and use only standard ASCII characters.
Ensure the output is only the ASCII art, without any additional text or explanation.
Make sure the art is well-formatted and fits within a typical terminal width.

Topic: {{{topic}}}`,
});

const generateTopicAsciiArtFlow = ai.defineFlow(
  {
    name: 'generateTopicAsciiArtFlow',
    inputSchema: GenerateTopicAsciiArtInputSchema,
    outputSchema: GenerateTopicAsciiArtOutputSchema,
  },
  async (input) => {
    const {output} = await generateTopicAsciiArtPrompt(input);
    if (!output) {
      throw new Error('No output received from the ASCII art prompt.');
    }
    return output;
  }
);
