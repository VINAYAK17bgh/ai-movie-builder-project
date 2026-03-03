'use client';

import { SentimentAnalysis } from '@/types/movie';

interface SentimentCardProps {
  sentiment: SentimentAnalysis;
}

export default function SentimentCard({ sentiment }: SentimentCardProps) {
  const getSentimentColor = (overall: string) => {
    switch (overall) {
      case 'positive':
        return 'bg-green-500';
      case 'negative':
        return 'bg-red-500';
      default:
        return 'bg-yellow-500';
    }
  };

  const getSentimentTextColor = (overall: string) => {
    switch (overall) {
      case 'positive':
        return 'text-green-400';
      case 'negative':
        return 'text-red-400';
      default:
        return 'text-yellow-400';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">AI Sentiment Analysis</h2>
          <div className="flex items-center justify-center gap-3">
            <span className="text-white/80">Overall Sentiment:</span>
            <span className={`px-4 py-2 rounded-full text-white font-semibold ${getSentimentColor(sentiment.overall)}`}>
              {sentiment.overall.charAt(0).toUpperCase() + sentiment.overall.slice(1)}
            </span>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4 mb-6">
          <div>
            <div className="flex justify-between text-sm text-white/80 mb-1">
              <span>Positive</span>
              <span>{sentiment.percentages.positive}% ({sentiment.positive})</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-1000 ease-out"
                style={{ width: `${sentiment.percentages.positive}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-white/80 mb-1">
              <span>Negative</span>
              <span>{sentiment.percentages.negative}% ({sentiment.negative})</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-red-500 transition-all duration-1000 ease-out"
                style={{ width: `${sentiment.percentages.negative}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-white/80 mb-1">
              <span>Neutral</span>
              <span>{sentiment.percentages.neutral}% ({sentiment.neutral})</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-yellow-500 transition-all duration-1000 ease-out"
                style={{ width: `${sentiment.percentages.neutral}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white mb-3">Analysis Summary</h3>
          <p className="text-white/90 leading-relaxed">{sentiment.summary}</p>
        </div>

        {/* Confidence Score */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
            <span className="text-white/80">Reviews Analyzed:</span>
            <span className="text-white font-semibold">{sentiment.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
