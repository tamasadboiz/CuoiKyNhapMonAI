export type Media = {
  id: string;
  title: string;
  type: 'Movie' | 'Music';
  artist?: string;
  genre: string;
  year: number;
  imageUrl: string;
  imageHint: string;
};

export type ChatMessage = {
  role: 'user' | 'bot';
  message: string;
};
