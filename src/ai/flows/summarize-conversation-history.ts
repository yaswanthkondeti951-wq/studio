// SummarizeConversationHistory Story: As a user, I want the AI to summarize the previous conversation so that I can be reminded of what was previously discussed.

'use server';

/**
 * @fileOverview A flow that summarizes the conversation history.
 *
 * - summarizeConversationHistory - A function that summarizes the conversation history.
 * - SummarizeConversationHistoryInput - The input type for the summarizeConversationHistory function.
 * - SummarizeConversationHistoryOutput - The return type for the summarizeConversationHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeConversationHistoryInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The complete previous conversation history to summarize.'),
});
export type SummarizeConversationHistoryInput = z.infer<
  typeof SummarizeConversationHistoryInputSchema
>;

const SummarizeConversationHistoryOutputSchema = z.object({
  summary: z.string().describe('A summary of the conversation history.'),
});
export type SummarizeConversationHistoryOutput = z.infer<
  typeof SummarizeConversationHistoryOutputSchema
>;

export async function summarizeConversationHistory(
  input: SummarizeConversationHistoryInput
): Promise<SummarizeConversationHistoryOutput> {
  return summarizeConversationHistoryFlow(input);
}

const summarizeConversationHistoryPrompt = ai.definePrompt({
  name: 'summarizeConversationHistoryPrompt',
  input: {schema: SummarizeConversationHistoryInputSchema},
  output: {schema: SummarizeConversationHistoryOutputSchema},
  prompt: `Summarize the following conversation history:

Conversation History:
{{conversationHistory}}`,
});

const summarizeConversationHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeConversationHistoryFlow',
    inputSchema: SummarizeConversationHistoryInputSchema,
    outputSchema: SummarizeConversationHistoryOutputSchema,
  },
  async input => {
    const {output} = await summarizeConversationHistoryPrompt(input);
    return output!;
  }
);
