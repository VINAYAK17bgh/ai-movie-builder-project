import axios from 'axios';
import { Movie, CastMember, Review } from '@/types/movie';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;

if (!TMDB_API_KEY) {
  throw new Error('TMDB_API_KEY environment variable is required');
}

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

export async function findMovieByImdbId(imdbId: string): Promise<number | null> {
  try {
    const response = await tmdbApi.get('/find/' + imdbId, {
      params: {
        external_source: 'imdb_id',
      },
    });

    const movieResults = response.data.movie_results;
    if (movieResults && movieResults.length > 0) {
      return movieResults[0].id;
    }
    return null;
  } catch (error) {
    console.error('Error finding movie by IMDb ID:', error);
    return null;
  }
}

export async function getMovieDetails(tmdbId: number): Promise<{
  title: string;
  posterPath: string;
  releaseYear: number;
  rating: number;
  overview: string;
} | null> {
  try {
    const response = await tmdbApi.get(`/movie/${tmdbId}`);

    return {
      title: response.data.title,
      posterPath: response.data.poster_path,
      releaseYear: new Date(response.data.release_date).getFullYear(),
      rating: response.data.vote_average,
      overview: response.data.overview,
    };
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
}

export async function getMovieCast(tmdbId: number): Promise<CastMember[]> {
  try {
    const response = await tmdbApi.get(`/movie/${tmdbId}/credits`);

    return response.data.cast
      .slice(0, 10)
      .map((member: any) => ({
        id: member.id,
        name: member.name,
        character: member.character,
        profilePath: member.profile_path,
      }));
  } catch (error) {
    console.error('Error fetching movie cast:', error);
    return [];
  }
}

export async function getMovieReviews(tmdbId: number): Promise<Review[]> {
  try {
    const response = await tmdbApi.get(`/movie/${tmdbId}/reviews`, {
      params: {
        page: 1,
      },
    });

    return response.data.results
      .slice(0, 20)
      .map((review: any) => ({
        id: review.id,
        author: review.author,
        content: review.content,
        rating: review.author_details?.rating,
        createdAt: review.created_at,
      }));
  } catch (error) {
    console.error('Error fetching movie reviews:', error);
    return [];
  }
}

export async function getCompleteMovieData(imdbId: string): Promise<Movie | null> {
  try {
    const tmdbId = await findMovieByImdbId(imdbId);
    if (!tmdbId) {
      return null;
    }

    const [details, cast, reviews] = await Promise.all([
      getMovieDetails(tmdbId),
      getMovieCast(tmdbId),
      getMovieReviews(tmdbId),
    ]);

    if (!details) {
      return null;
    }

    return {
      id: tmdbId,
      imdbId,
      ...details,
      cast,
      reviews,
    };
  } catch (error) {
    console.error('Error fetching complete movie data:', error);
    return null;
  }
}
