import Image from 'next/image';
import Link from 'next/link';
import type { Media } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';

type HeroSectionProps = {
  item: Media;
};

export default function HeroSection({ item }: HeroSectionProps) {
  return (
    <div className="relative h-[55vh] md:h-[65vh] w-full rounded-xl overflow-hidden shadow-2xl group">
      <Image
        src={item.imageUrl}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        priority
        data-ai-hint={item.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6 sm:p-8 md:p-12 text-white">
        <Badge variant="secondary" className="mb-2 md:mb-4">{item.type === 'Movie' ? 'Phim' : 'Nhạc'}</Badge>
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-2 md:mb-4 drop-shadow-lg">
          {item.title}
        </h1>
        <p className="text-base md:text-lg max-w-2xl mb-4 md:mb-6 text-white/90 drop-shadow-md">
          {item.genre} &bull; {item.year} {item.artist && `• ${item.artist}`}
        </p>
        <Link href={`/home?query=${encodeURIComponent(item.title)}`}>
          <Button size="lg">
            <PlayCircle className="mr-2" />
            Tìm hiểu thêm
          </Button>
        </Link>
      </div>
    </div>
  );
}
