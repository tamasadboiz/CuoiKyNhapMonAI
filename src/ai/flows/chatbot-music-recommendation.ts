'use server';

/**
 * @fileOverview A chatbot for music and movie recommendations using RAG.
 *
 * - chatbotMusicRecommendation - A function that handles the chatbot interaction and provides recommendations.
 * - ChatbotMusicRecommendationInput - The input type for the chatbotMusicRecommendation function.
 * - ChatbotMusicRecommendationOutput - The return type for the chatbotMusicRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotMusicRecommendationInputSchema = z.object({
  query: z.string().describe('The user query for movie or music recommendations.'),
});
export type ChatbotMusicRecommendationInput = z.infer<typeof ChatbotMusicRecommendationInputSchema>;

const ChatbotMusicRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('The movie or music recommendation based on the user query.'),
});
export type ChatbotMusicRecommendationOutput = z.infer<typeof ChatbotMusicRecommendationOutputSchema>;

export async function chatbotMusicRecommendation(input: ChatbotMusicRecommendationInput): Promise<ChatbotMusicRecommendationOutput> {
  return chatbotMusicRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotMusicRecommendationPrompt',
  input: {schema: ChatbotMusicRecommendationInputSchema},
  output: {schema: ChatbotMusicRecommendationOutputSchema},
  prompt: `You are a chatbot designed to provide movie and music recommendations based on user queries.

  User Query: {{{query}}}

  Provide a recommendation based on the user's query. Use RAG (Retrieval-Augmented Generation) from an ipynb notebook to provide the best recommendation possible.
  Be concise and helpful. Use language that is familiar to the user.`, 
});

const chatbotMusicRecommendationFlow = ai.defineFlow(
  {
    name: 'chatbotMusicRecommendationFlow',
    inputSchema: ChatbotMusicRecommendationInputSchema,
    outputSchema: ChatbotMusicRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
