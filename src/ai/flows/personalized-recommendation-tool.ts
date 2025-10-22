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
  movieRecommendations: z
    .string()
    .describe('A paragraph of movie recommendations tailored to the user history.'),
  musicRecommendations: z
    .string()
    .describe('A paragraph of music recommendations tailored to the user history.'),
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
  prompt: `Dựa trên lịch sử người dùng sau đây, hãy trả lời bằng tiếng Việt:\n\n{{{userHistory}}}\n\nĐề xuất phim và nhạc mà người dùng có thể thích. Trả về các tiêu đề cụ thể khi có thể và cũng có thể bao gồm các thể loại chung chung. Cung cấp các đề xuất phim trong một đoạn văn và các đề xuất âm nhạc trong một đoạn văn riêng biệt.`,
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
