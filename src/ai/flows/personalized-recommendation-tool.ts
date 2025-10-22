'use server';

/**
 * @fileOverview A personalized recommendation AI tool that analyzes user history and suggests movies/music.
 *
 * - getPersonalizedRecommendations - A function that retrieves personalized content recommendations based on user history.
 * - PersonalizedRecommendationInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationInputSchema = z.object({
  userHistory: z
    .string()
    .describe(
      'A string containing the user viewing or listening history.  Include movie titles, music titles, and genres the user has interacted with.'
    ),
});
export type PersonalizedRecommendationInput = z.infer<
  typeof PersonalizedRecommendationInputSchema
>;

const PersonalizedRecommendationOutputSchema = z.object({
  recommendations:
    z.string().describe(
      'A list of movie and music recommendations tailored to the user viewing and listening history.'
    ),
});
export type PersonalizedRecommendationOutput = z.infer<
  typeof PersonalizedRecommendationOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationInput
): Promise<PersonalizedRecommendationOutput> {
  return personalizedRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationPrompt',
  input: {schema: PersonalizedRecommendationInputSchema},
  output: {schema: PersonalizedRecommendationOutputSchema},
  prompt: `Based on the following user history:\n\n{{userHistory}}\n\nRecommend movies and music the user might enjoy. Return specific titles when possible, and feel free to include general genres as well.`,
});

const personalizedRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationFlow',
    inputSchema: PersonalizedRecommendationInputSchema,
    outputSchema: PersonalizedRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
