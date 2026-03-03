'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (imdbId: string) => void;
  loading: boolean;
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [imdbId, setImdbId] = useState('');
  const [error, setError] = useState('');

  const validateImdbId = (id: string): boolean => {
    const imdbRegex = /^tt\d{7,8}$/;
    return imdbRegex.test(id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!imdbId.trim()) {
      setError('Please enter an IMDb ID');
      return;
    }

    if (!validateImdbId(imdbId)) {
      setError('Invalid IMDb ID format. Expected format: ttXXXXXXX (e.g., tt0133093)');
      return;
    }

    onSearch(imdbId);
  };

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <input
            type="text"
            value={imdbId}
            onChange={(e) => setImdbId(e.target.value)}
            placeholder="Enter IMDb ID (e.g., tt0133093)"
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            disabled={loading}
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Analyzing...
            </div>
          ) : (
            'Get Movie Insights'
          )}
        </button>
      </form>
    </div>
  );
}
