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
    .min(10, 'Please provide a bit more information about your tastes.')
    .max(500, 'Input is too long. Please keep it under 500 characters.'),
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
      console.error('Recommendation engine error:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description:
          'Could not get recommendations. Please try again later.',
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
                    <FormLabel className="text-lg">Your Tastes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I love 80s action movies like Die Hard, sci-fi from Christopher Nolan, and indie music from artists like Tame Impala and Phoebe Bridgers.'"
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      The more details you provide, the better the recommendations will be.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting || isLoading} className="w-full">
                {isLoading ? (
                  'Generating...'
                ) : (
                  <>
                    Get Recommendations <ArrowRight className="ml-2 h-4 w-4" />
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
                <p className="font-semibold">Our AI is thinking...</p>
                <p>Curating the perfect list for you.</p>
            </div>
          )}
          {!isLoading && !recommendations && (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground">
                <Bot className="h-10 w-10 mb-4" />
                <p className="font-semibold">Your recommendations will appear here.</p>
            </div>
          )}
          {recommendations && (
            <div>
              <h3 className="font-headline text-xl mb-4 text-primary flex items-center gap-2"><Sparkles className="h-5 w-5"/> Here's what we found for you:</h3>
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
