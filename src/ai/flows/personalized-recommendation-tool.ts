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
  recommendations: z
    .string()
    .describe('A markdown formatted string with movie and music recommendations tailored to the user history.'),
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
  prompt: `Dựa trên lịch sử của người dùng, hãy tạo đề xuất phim và nhạc bằng tiếng Việt.

  Lịch sử người dùng: {{{userHistory}}}

  Hãy cung cấp một câu trả lời chi tiết, có cấu trúc tốt. Luôn luôn tuân thủ nghiêm ngặt các quy tắc định dạng sau cho MỌI câu trả lời:
  - Luôn cung cấp 7 đề xuất cho mỗi thể loại (phim và nhạc).
  - Luôn tách các đề xuất phim và nhạc thành các phần riêng biệt.
  - Bắt đầu mỗi phần bằng một tiêu đề Markdown cấp 3 (###) trên một dòng riêng.
  - Thêm biểu tượng 🎬 trước tiêu đề phim và 🎵 trước tiêu đề nhạc.
  - Sử dụng danh sách được đánh số cho mỗi đề xuất. Mỗi mục trong danh sách phải nằm trên một dòng riêng.
  - In đậm tên phim hoặc bài hát/nghệ sĩ.

  Ví dụ về định dạng mong muốn:

  ### 🎬 Đề xuất Phim
  1.  **Tên Phim 1** - Mô tả ngắn gọn về bộ phim và lý do nó được đề xuất.
  2.  **Tên Phim 2** - Mô tả ngắn gọn về bộ phim và lý do nó được đề xuất.
  ... (và tiếp tục cho đến 7)

  ### 🎵 Đề xuất Nhạc
  1.  **Tên Bài Hát/Nghệ Sĩ 1** - Mô tả ngắn gọn và lý do nó được đề xuất.
  2.  **Tên Bài Hát/Nghệ Sĩ 2** - Mô tả ngắn gọn và lý do nó được đề xuất.
  ... (và tiếp tục cho đến 7)
  
  Hãy đảm bảo câu trả lời của bạn luôn luôn tuân thủ chính xác định dạng này.
  `,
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
