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
  prompt: `Bạn là một chatbot chuyên gia, được thiết kế để cung cấp các đề xuất phim và nhạc bằng tiếng Việt, dựa trên truy vấn của người dùng.

  Truy vấn của người dùng: {{{query}}}

  Hãy cung cấp một câu trả lời chi tiết, có cấu trúc tốt. Luôn luôn tuân thủ nghiêm ngặt các quy tắc định dạng sau cho MỌI câu trả lời:
  - Luôn cung cấp 7 đề xuất cho mỗi thể loại (phim và nhạc).
  - Luôn tách các đề xuất phim và nhạc thành các phần riêng biệt.
  - Bắt đầu mỗi phần bằng một tiêu đề Markdown cấp 3 (###).
  - Thêm biểu tượng 🎬 trước tiêu đề phim và 🎵 trước tiêu đề nhạc.
  - Sử dụng danh sách được đánh số cho mỗi đề xuất.
  - In đậm tên phim hoặc bài hát/nghệ sĩ.

  Ví dụ về định dạng mong muốn:

  Dựa trên sở thích của bạn, đây là một số gợi ý phù hợp:

  ### 🎬 Đề xuất Phim
  1.  **Tên Phim 1** - Mô tả ngắn gọn về bộ phim.
  2.  **Tên Phim 2** - Mô tả ngắn gọn về bộ phim.
  ... (và tiếp tục cho đến 7)

  ### 🎵 Đề xuất Nhạc
  1.  **Tên Nghệ Sĩ/Bài Hát 1** - Mô tả ngắn gọn về nghệ sĩ/bài hát.
  2.  **Tên Nghệ Sĩ/Bài Hát 2** - Mô tả ngắn gọn về nghệ sĩ/bài hát.
  ... (và tiếp tục cho đến 7)

  Hãy đảm bảo câu trả lời của bạn luôn luôn tuân thủ chính xác định dạng này.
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
