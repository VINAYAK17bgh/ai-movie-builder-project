import { NextRequest, NextResponse } from 'next/server';
import { getCompleteMovieData } from '@/lib/tmdb';
import { analyzeSentiment } from '@/lib/sentiment';
import { MovieResponse } from '@/types/movie';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imdbId } = body;

    if (!imdbId || typeof imdbId !== 'string') {
      return NextResponse.json(
        { error: 'Invalid IMDb ID provided' },
        { status: 400 }
      );
    }

    // Validate IMDb ID format (tt followed by 7-8 digits)
    const imdbRegex = /^tt\d{7,8}$/;
    if (!imdbRegex.test(imdbId)) {
      return NextResponse.json(
        { error: 'Invalid IMDb ID format. Expected format: ttXXXXXXX' },
        { status: 400 }
      );
    }

    // Fetch movie data
    const movie = await getCompleteMovieData(imdbId);
    if (!movie) {
      return NextResponse.json(
        { error: 'Movie not found or unable to fetch data' },
        { status: 404 }
      );
    }

    // Analyze sentiment
    const sentiment = analyzeSentiment(movie.reviews);

    const response: MovieResponse = {
      movie,
      sentiment,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error processing movie request:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
