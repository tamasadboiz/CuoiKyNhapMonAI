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

  Hãy cung cấp một câu trả lời chi tiết, có cấu trúc tốt, dài khoảng 5-7 câu. Sử dụng định dạng Markdown để làm cho câu trả lời dễ đọc, bao gồm tiêu đề, danh sách được đánh số và văn bản in đậm.

  Luôn tách các đề xuất phim và nhạc thành các phần riêng biệt. Ngay cả khi chỉ có một loại đề xuất, hãy tuân theo cấu trúc này.

  Ví dụ về định dạng mong muốn:

  Dựa trên sở thích của bạn về phim kinh dị và nhạc remix, mình sẽ đề xuất một số gợi ý phù hợp:

  ### Phim kinh dị

  Dưới đây là một số phim kinh dị nổi bật, từ kinh điển đến hiện đại, phù hợp với nhiều gu kinh dị:
  1.  **Hereditary (2018)** - Một bộ phim kinh dị tâm lý với cốt truyện ám ảnh về gia đình và những bí mật đen tối.
  2.  **Midsommar (2019)** - Kinh dị ban ngày với bối cảnh lễ hội dân gian Thụy Điển. Kết hợp giữa hình ảnh rực rỡ và cảm giác bất an.
  3.  **Train to Busan (2016)** - Phim kinh dị zombie của Hàn Quốc, kết hợp hành động nghẹt thở và cảm xúc sâu sắc.

  ### Đề xuất nhạc

  Với sở thích nhạc remix của bạn, đây là một vài gợi ý:
  1.  **The Chainsmokers** - Nổi tiếng với các bản hit EDM có giai điệu bắt tai.
  2.  **Kygo** - Một DJ và nhà sản xuất nhạc nổi tiếng với phong cách tropical house.
  3.  **Martin Garrix** - Một trong những DJ hàng đầu thế giới với các bản nhạc sôi động.

  Nếu bạn muốn phim mới hơn, mình có thể tìm thêm các tựa phim kinh dị ra mắt gần đây. Bạn có thích phim kinh dị siêu nhiên, tâm lý, hay kiểu máu me (gore) không?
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
