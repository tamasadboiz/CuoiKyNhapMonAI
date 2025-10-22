import mediaData from './placeholder-images.json';
import type { Media } from '@/types';

export const allMedia: Media[] = mediaData.media;

export const genres = [...new Set(allMedia.map(item => item.genre))].sort();
export const years = [...new Set(allMedia.map(item => item.year))].sort((a, b) => b - a);
