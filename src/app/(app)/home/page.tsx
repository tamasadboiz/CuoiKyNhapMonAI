import { allMedia } from '@/lib/data';
import type { Media } from '@/types';
import MediaCard from '@/components/media-card';
import { Badge } from '@/components/ui/badge';
import HeroSection from '@/components/hero-section';
import MediaCarousel from '@/components/media-carousel';

export const dynamic = 'force-dynamic'; // Ensure searchParams are fresh

export default function HomePage({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    genre?: string;
    year?: string;
    type?: string;
  };
}) {
  const query = searchParams?.query?.toLowerCase();
  const genre = searchParams?.genre;
  const year = searchParams?.year;
  const type = searchParams?.type;

  const hasFilters = query || genre || year || type;

  if (hasFilters) {
    let media: Media[] = allMedia;
    if (query) {
      media = media.filter(
        item =>
          item.title.toLowerCase().includes(query) ||
          (item.artist && item.artist.toLowerCase().includes(query))
      );
    }
    if (genre) {
      media = media.filter(item => item.genre === genre);
    }
    if (year) {
      media = media.filter(item => item.year === Number(year));
    }
    if (type) {
      media = media.filter(item => item.type === type);
    }

    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="font-headline text-3xl md:text-4xl text-primary">
            Kết quả đã lọc
          </h1>
          <div className="flex flex-wrap gap-2">
            {query && <Badge variant="secondary">Truy vấn: {query}</Badge>}
            {type && <Badge variant="secondary">Loại: {type}</Badge>}
            {genre && <Badge variant="secondary">Thể loại: {genre}</Badge>}
            {year && <Badge variant="secondary">Năm: {year}</Badge>}
          </div>
        </div>
        {media.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {media.map(item => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[40vh]">
            <h3 className="font-headline text-xl font-medium text-muted-foreground">Không tìm thấy kết quả</h3>
            <p className="text-muted-foreground/80 mt-2">Hãy thử điều chỉnh tìm kiếm hoặc bộ lọc của bạn.</p>
          </div>
        )}
      </div>
    );
  }

  // Curated Home Page
  const movies = allMedia.filter(item => item.type === 'Movie');
  const music = allMedia.filter(item => item.type === 'Music');
  const featuredItem = allMedia.find(item => item.id === 'm1') || allMedia[0];

  return (
    <div className="space-y-12">
      <HeroSection item={featuredItem} />
      <MediaCarousel title="Phim phổ biến" items={movies} viewAllHref="/home?type=Movie" />
      <MediaCarousel title="Nhạc mới" items={music} viewAllHref="/home?type=Music" />
    </div>
  );
}
