'use client';

import { Movie } from '@/types/movie';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : '/placeholder-movie.jpg';

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={posterUrl}
              alt={`${movie.title} poster`}
              className="w-full max-w-sm h-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = '/placeholder-movie.jpg';
              }}
            />
          </div>

          {/* Movie Details */}
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{movie.title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-white/80">
                <span className="bg-blue-500/20 px-3 py-1 rounded-full">
                  {movie.releaseYear}
                </span>
                <span className="bg-yellow-500/20 px-3 py-1 rounded-full">
                  ⭐ {movie.rating.toFixed(1)}
                </span>
                <span className="bg-gray-500/20 px-3 py-1 rounded-full">
                  IMDb: {movie.imdbId}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Overview</h3>
              <p className="text-white/90 leading-relaxed">{movie.overview}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {movie.cast.slice(0, 8).map((member) => (
                  <span
                    key={member.id}
                    className="bg-white/10 px-3 py-1 rounded-lg text-sm text-white/90 hover:bg-white/20 transition-colors"
                  >
                    {member.name}
                  </span>
                ))}
                {movie.cast.length > 8 && (
                  <span className="text-white/60 text-sm">
                    +{movie.cast.length - 8} more
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
