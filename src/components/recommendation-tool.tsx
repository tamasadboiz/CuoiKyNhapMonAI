"use client";

import { useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getPersonalizedRecommendations, PersonalizedRecommendationOutput } from '@/ai/flows/personalized-recommendation-tool';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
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
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <Card className="h-full sticky top-24">
        <CardHeader>
            <CardTitle>Cung cấp sở thích của bạn</CardTitle>
            <CardDescription>Bạn càng cung cấp nhiều chi tiết, đề xuất sẽ càng tốt hơn.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="userHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="ví dụ: 'Tôi thích các bộ phim hành động thập niên 80 như Die Hard, khoa học viễn tưởng của Christopher Nolan, và nhạc indie từ các nghệ sĩ như Tame Impala và Phoebe Bridgers.'"
                        className="min-h-[150px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting || isLoading} className="w-full">
                {isLoading ? (
                  <>
                  <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                  Đang tạo...
                  </>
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
      
      <div className="space-y-6">
        <div className="sticky top-24">
          {isLoading && (
            <Card className="flex h-full flex-col items-center justify-center text-center text-muted-foreground animate-pulse p-6 min-h-[300px]">
                <Sparkles className="h-10 w-10 mb-4" />
                <p className="font-semibold text-lg">AI của chúng tôi đang suy nghĩ...</p>
                <p>Đang tuyển chọn danh sách hoàn hảo cho bạn.</p>
            </Card>
          )}
          {!isLoading && !recommendations && (
            <Card className="flex h-full flex-col items-center justify-center text-center text-muted-foreground p-6 min-h-[400px]">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4 border shadow-sm">
                  <Bot className="h-12 w-12 text-muted-foreground/80" />
                </div>
                <p className="font-headline text-xl font-medium">Đề xuất của bạn sẽ xuất hiện ở đây</p>
                <p className="text-sm max-w-xs mx-auto mt-2 text-muted-foreground/80">Điền vào sở thích của bạn để bắt đầu!</p>
            </Card>
          )}
          {recommendations && (
            <div className="space-y-6">
                <div className="flex items-center gap-3 text-primary">
                    <Sparkles className="h-7 w-7"/> 
                    <h2 className="font-headline text-3xl">Dành cho bạn</h2>
                </div>

                {recommendations.movieRecommendations && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clapperboard className="h-6 w-6 text-primary"/>
                        <span>Đề xuất phim</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80 leading-relaxed">{recommendations.movieRecommendations}</p>
                    </CardContent>
                  </Card>
                )}
                
                {recommendations.musicRecommendations && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Music className="h-6 w-6 text-primary"/>
                        <span>Đề xuất nhạc</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80 leading-relaxed">{recommendations.musicRecommendations}</p>
                    </CardContent>
                  </Card>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
