import type { Media } from '@/types';
import MediaCard from '@/components/media-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type MediaCarouselProps = {
  title: string;
  items: Media[];
  viewAllHref?: string;
};

export default function MediaCarousel({ title, items, viewAllHref }: MediaCarouselProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-2xl md:text-3xl text-primary">{title}</h2>
        {viewAllHref && (
          <Link href={viewAllHref} className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            Xem tất cả <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {items.map(item => (
            <CarouselItem key={item.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-4">
              <MediaCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex" />
        <CarouselNext className="hidden lg:flex" />
      </Carousel>
    </section>
  );
}
