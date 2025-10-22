import Image from 'next/image';
import type { Media } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clapperboard, Music } from 'lucide-react';

type MediaCardProps = {
  item: Media;
};

export default function MediaCard({ item }: MediaCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-0 relative aspect-[2/3]">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          className="object-cover"
          data-ai-hint={item.imageHint}
        />
        <div className="absolute top-2 right-2">
            {item.type === 'Movie' ? (
                <Badge variant="secondary" className="gap-1 pl-1.5"><Clapperboard className="h-3 w-3" /> Movie</Badge>
            ) : (
                <Badge variant="secondary" className="gap-1 pl-1.5"><Music className="h-3 w-3" /> Music</Badge>
            )}
        </div>
      </CardContent>
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold leading-tight line-clamp-2">{item.title}</h3>
          {item.artist && <p className="text-sm text-muted-foreground line-clamp-1">{item.artist}</p>}
        </div>
        <div className="flex flex-wrap gap-1 pt-2">
          <Badge variant="outline">{item.genre}</Badge>
          <Badge variant="outline">{item.year}</Badge>
        </div>
      </div>
    </Card>
  );
}
