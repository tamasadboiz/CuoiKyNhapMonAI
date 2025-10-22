"use client";

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebounce } from 'use-debounce';
import { Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback } from '../ui/avatar';

export default function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [text, setText] = useState(searchParams.get('query') || '');
  const [query] = useDebounce(text, 500);

  useEffect(() => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    
    if (!query) {
      current.delete('query');
    } else {
      current.set('query', query);
    }
    
    const search = current.toString();
    const newPath = search ? `${pathname}?${search}` : pathname;
    
    // Only push if the query part of the url changes
    if (newPath !== `${pathname}?${searchParams.toString()}`) {
      router.push(newPath);
    }
  }, [query, pathname, router, searchParams]);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="hidden font-headline text-2xl text-primary md:block">
          FilmVerse
        </h1>
      </div>

      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Search for movies or music..."
          className="w-full rounded-full bg-muted pl-10"
        />
      </div>

      <Avatar>
        <AvatarFallback>
          <User />
        </AvatarFallback>
      </Avatar>
    </header>
  );
}
