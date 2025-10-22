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
  prompt: `Bạn là một chatbot được thiết kế để cung cấp các đề xuất phim và nhạc dựa trên truy vấn của người dùng bằng tiếng Việt.

  Truy vấn của người dùng: {{{query}}}

  Cung cấp một đề xuất chi tiết, dài khoảng 3-4 câu, dựa trên truy vấn của người dùng. Sử dụng RAG (Retrieval-Augmented Generation) từ một sổ tay ipynb để cung cấp đề xuất tốt nhất có thể.
  Hãy súc tích và hữu ích. Sử dụng ngôn ngữ quen thuộc với người dùng.
  Nếu có thể, hãy tách các đề xuất phim và nhạc thành các đoạn riêng biệt. Luôn sử dụng định dạng sau, ngay cả khi chỉ có một loại đề xuất:

Đề xuất phim:
[Nội dung đề xuất phim ở đây]

Đề xuất nhạc:
[Nội dung đề xuất nhạc ở đây]
  `,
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
