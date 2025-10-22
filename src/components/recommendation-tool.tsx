"use client";

import { useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getPersonalizedRecommendations, PersonalizedRecommendationOutput } from '@/ai/flows/personalized-recommendation-tool';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { ArrowRight, Bot, Clapperboard, Music, Sparkles } from 'lucide-react';
import { Separator } from './ui/separator';

const formSchema = z.object({
  userHistory: z
    .string()
    .min(10, 'Vui lòng cung cấp thêm một chút thông tin về sở thích của bạn.')
    .max(500, 'Thông tin nhập vào quá dài. Vui lòng giữ dưới 500 ký tự.'),
});

export default function RecommendationTool() {
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userHistory: '',
    },
  });

  const { isSubmitting } = useFormState({ control: form.control });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);

    try {
      const result = await getPersonalizedRecommendations(values);
      setRecommendations(result);
    } catch (error) {
      console.error('Lỗi công cụ đề xuất:', error);
      toast({
        variant: 'destructive',
        title: 'Lỗi',
        description:
          'Không thể nhận đề xuất. Vui lòng thử lại sau.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="userHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Sở thích của bạn</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="ví dụ: 'Tôi thích các bộ phim hành động thập niên 80 như Die Hard, khoa học viễn tưởng của Christopher Nolan, và nhạc indie từ các nghệ sĩ như Tame Impala và Phoebe Bridgers.'"
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Bạn càng cung cấp nhiều chi tiết, đề xuất sẽ càng tốt hơn.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting || isLoading} className="w-full">
                {isLoading ? (
                  'Đang tạo...'
                ) : (
                  <>
                    Nhận đề xuất <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className="bg-muted/30 min-h-[300px]">
        {isLoading && (
          <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground animate-pulse p-6">
              <Sparkles className="h-10 w-10 mb-4" />
              <p className="font-semibold text-lg">AI của chúng tôi đang suy nghĩ...</p>
              <p>Đang tuyển chọn danh sách hoàn hảo cho bạn.</p>
          </div>
        )}
        {!isLoading && !recommendations && (
          <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground p-6">
              <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-4 border shadow-sm">
                <Bot className="h-10 w-10 text-muted-foreground/80" />
              </div>
              <p className="font-semibold text-lg">Đề xuất của bạn sẽ xuất hiện ở đây</p>
              <p className="text-sm max-w-xs mx-auto mt-1">Điền vào sở thích của bạn để bắt đầu!</p>
          </div>
        )}
        {recommendations && (
          <>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                    <Sparkles className="h-6 w-6"/> 
                    <span>Dành cho bạn</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {recommendations.movieRecommendations && (
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground/90">
                            <Clapperboard className="h-5 w-5 text-primary" />
                            <span>Đề xuất phim</span>
                        </h3>
                        <p className="text-foreground/80 text-sm leading-relaxed">{recommendations.movieRecommendations}</p>
                    </div>
                )}

                {recommendations.movieRecommendations && recommendations.musicRecommendations && <Separator/>}

                {recommendations.musicRecommendations && (
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground/90">
                            <Music className="h-5 w-5 text-primary" />
                            <span>Đề xuất nhạc</span>
                        </h3>
                        <p className="text-foreground/80 text-sm leading-relaxed">{recommendations.musicRecommendations}</p>
                    </div>
                )}
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
