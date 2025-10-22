"use client";

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Home, Lightbulb, Clapperboard, Music, Filter, X, Bot } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { genres, years } from '@/lib/data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (type: 'genre' | 'year' | 'type', value: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (!value) {
      current.delete(type);
    } else {
      current.set(type, value);
    }
    const search = current.toString();
    const query = search ? `?${search}` : '';
    // We want to apply filters on the home page
    router.push(`/home${query}`);
  };

  const clearFilters = () => {
    router.push('/home');
  };
  
  const hasFilters = searchParams.has('genre') || searchParams.has('year') || searchParams.has('type');

  return (
    <Sidebar>
      <SidebarHeader>
        <h2 className="font-headline text-2xl text-primary pl-2">FilmVerse</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/home"
              isActive={pathname === '/home'}
              onClick={(e) => { e.preventDefault(); router.push('/home'); }}
            >
              <Home />
              Trang chủ
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/recommendations"
              isActive={pathname === '/recommendations'}
               onClick={(e) => { e.preventDefault(); router.push('/recommendations'); }}
            >
              <Lightbulb />
              Đề xuất AI
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              href="/chatbot"
              isActive={pathname === '/chatbot'}
               onClick={(e) => { e.preventDefault(); router.push('/chatbot'); }}
            >
              <Bot />
              Chatbot
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <Separator className="my-4" />

        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center justify-between">
            <div className="flex items-center gap-2"><Filter/> Bộ lọc</div>
            {hasFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="h-auto px-2 py-1">
                    <X className="w-3 h-3 mr-1"/> Xóa
                </Button>
            )}
          </SidebarGroupLabel>
          <div className="space-y-3 p-2">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Loại</label>
              <Select
                onValueChange={value => handleFilterChange('type', value)}
                value={searchParams.get('type') || ''}
              >
                <SelectTrigger><SelectValue placeholder="Tất cả các loại" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Movie"><Clapperboard className="inline-block mr-2 h-4 w-4" />Phim</SelectItem>
                  <SelectItem value="Music"><Music className="inline-block mr-2 h-4 w-4" />Nhạc</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Thể loại</label>
              <Select
                onValueChange={value => handleFilterChange('genre', value)}
                value={searchParams.get('genre') || ''}
              >
                <SelectTrigger><SelectValue placeholder="Tất cả các thể loại" /></SelectTrigger>
                <SelectContent>
                  {genres.map(genre => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Năm</label>
              <Select
                onValueChange={value => handleFilterChange('year', value)}
                value={searchParams.get('year') || ''}
              >
                <SelectTrigger><SelectValue placeholder="Tất cả các năm" /></SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={String(year)}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
