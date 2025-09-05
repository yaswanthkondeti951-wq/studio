'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating responses from user prompts.
 *
 * - generateResponse - A function that takes a user prompt and returns an AI-generated response.
 * - GenerateResponseInput - The input type for the generateResponse function, which is a string prompt.
 * - GenerateResponseOutput - The return type for the generateResponse function, which is a string response.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResponseInputSchema = z.string().describe('The prompt to generate a response from.');
export type GenerateResponseInput = z.infer<typeof GenerateResponseInputSchema>;

const GenerateResponseOutputSchema = z.string().describe('The AI-generated response.');
export type GenerateResponseOutput = z.infer<typeof GenerateResponseOutputSchema>;

export async function generateResponse(input: GenerateResponseInput): Promise<GenerateResponseOutput> {
  return generateResponseFlow(input);
}

const generateResponsePrompt = ai.definePrompt({
  name: 'generateResponsePrompt',
  input: {schema: GenerateResponseInputSchema},
  output: {schema: GenerateResponseOutputSchema},
  prompt: `{{prompt}}`,
});

const generateResponseFlow = ai.defineFlow(
  {
    name: 'generateResponseFlow',
    inputSchema: GenerateResponseInputSchema,
    outputSchema: GenerateResponseOutputSchema,
  },
  async input => {
    const {text} = await generateResponsePrompt(input);
    return text!;
  }
);
