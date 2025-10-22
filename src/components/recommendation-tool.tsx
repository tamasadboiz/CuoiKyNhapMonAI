"use client";

import { useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-recommendation-tool';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';

const formSchema = z.object({
  userHistory: z
    .string()
    .min(10, 'Vui lòng cung cấp thêm một chút thông tin về sở thích của bạn.')
    .max(500, 'Thông tin nhập vào quá dài. Vui lòng giữ dưới 500 ký tự.'),
});

export default function RecommendationTool() {
  const [recommendations, setRecommendations] = useState('');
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
    setRecommendations('');

    try {
      const result = await getPersonalizedRecommendations(values);
      setRecommendations(result.recommendations);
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
    <div className="grid md:grid-cols-2 gap-8">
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
      <Card className="bg-accent/50 flex items-center justify-center min-h-[300px]">
        <CardContent className="p-6 w-full">
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground animate-pulse">
                <Sparkles className="h-10 w-10 mb-4" />
                <p className="font-semibold">AI của chúng tôi đang suy nghĩ...</p>
                <p>Đang tuyển chọn danh sách hoàn hảo cho bạn.</p>
            </div>
          )}
          {!isLoading && !recommendations && (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground">
                <Bot className="h-10 w-10 mb-4" />
                <p className="font-semibold">Đề xuất của bạn sẽ xuất hiện ở đây.</p>
            </div>
          )}
          {recommendations && (
            <div>
              <h3 className="font-headline text-xl mb-4 text-primary flex items-center gap-2"><Sparkles className="h-5 w-5"/> Đây là những gì chúng tôi tìm thấy cho bạn:</h3>
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                {recommendations}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
