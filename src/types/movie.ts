export interface Movie {
  id: number;
  imdbId: string;
  title: string;
  posterPath: string;
  releaseYear: number;
  rating: number;
  overview: string;
  cast: CastMember[];
  reviews: Review[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profilePath?: string;
}

export interface Review {
  id: string;
  author: string;
  content: string;
  rating?: number;
  createdAt: string;
}

export interface SentimentAnalysis {
  positive: number;
  negative: number;
  neutral: number;
  total: number;
  percentages: {
    positive: number;
    negative: number;
    neutral: number;
  };
  overall: 'positive' | 'negative' | 'mixed';
  summary: string;
}

export interface MovieResponse {
  movie: Movie;
  sentiment: SentimentAnalysis;
}
