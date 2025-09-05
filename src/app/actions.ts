
'use server';

import { generateResponse } from '@/ai/flows/generate-response-from-prompt';

export async function getAiResponse(prompt: string) {
  try {
    const response = await generateResponse(prompt);
    return { success: true, response };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred while generating the response.';
    return { success: false, error: errorMessage };
  }
}
