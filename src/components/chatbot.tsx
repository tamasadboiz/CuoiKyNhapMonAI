"use client";

import { useState, useRef, useEffect } from "react";
import { chatbotMusicRecommendation } from "@/ai/flows/chatbot-music-recommendation";
import { useForm, useFormState } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ChatMessage } from "@/types";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Bot, Send, User, X } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { cn } from "@/lib/utils";
import { CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import ReactMarkdown from 'react-markdown';

const formSchema = z.object({
  query: z.string().min(1, "Tin nhắn không được để trống"),
});

type ChatbotProps = {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Chatbot({ messages, setMessages, setIsOpen }: ChatbotProps) {
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: "",
    },
  });

  const { isSubmitting } = useFormState({ control: form.control });

  useEffect(() => {
    // We need to use a setTimeout to allow the DOM to update before we scroll
    setTimeout(() => {
      if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
          viewport.scrollTo({
            top: viewport.scrollHeight,
            behavior: "smooth",
          });
        }
      }
    }, 100);
  }, [messages]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: ChatMessage = { role: "user", message: values.query };
    setMessages(prev => [...prev, userMessage]);
    form.reset();

    try {
      const result = await chatbotMusicRecommendation({ query: values.query });
      const botMessage: ChatMessage = {
        role: "bot",
        message: result.recommendation,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: "bot",
        message: "Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại sau.",
      };
      setMessages(prev => [...prev, errorMessage]);
      console.error("Chatbot error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <CardHeader className="border-b relative">
        <CardTitle className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                </AvatarFallback>
            </Avatar>
            <span>Trợ lý FilmDan</span>
        </CardTitle>
        <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 z-10 rounded-full h-7 w-7"
            onClick={() => setIsOpen(false)}
            aria-label="Close chatbot"
          >
            <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="space-y-6 p-6">
            {messages.length === 0 && (
                <div className="text-center text-muted-foreground p-8 flex flex-col justify-center items-center h-full">
                    <div className="mb-4 h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-12 w-12 text-primary" />
                    </div>
                    <p className="text-lg">Tôi có thể giúp gì cho bạn?</p>
                    <p className="text-sm mt-2">Hỏi tôi để nhận đề xuất phim hoặc nhạc!</p>
                </div>
            )}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-start gap-3",
                  msg.role === "user" ? "justify-end" : ""
                )}
              >
                {msg.role === "bot" && (
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "max-w-md rounded-lg p-3 text-sm",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  )}
                >
                  {msg.role === 'bot' ? (
                     <article className="prose prose-sm dark:prose-invert max-w-full text-foreground">
                        <ReactMarkdown>
                          {msg.message}
                        </ReactMarkdown>
                      </article>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.message}</p>
                  )}
                </div>
                 {msg.role === "user" && (
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback>
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-xs rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:-0.3s]"></div>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:-0.15s]"></div>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground"></div>
                    </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-6 pt-4 border-t">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-start gap-2">
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      placeholder="Hỏi để nhận đề xuất..."
                      {...field}
                      autoComplete="off"
                      disabled={isSubmitting}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          form.handleSubmit(onSubmit)();
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isSubmitting}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Gửi</span>
            </Button>
          </form>
        </Form>
      </CardFooter>
    </>
  );
}
