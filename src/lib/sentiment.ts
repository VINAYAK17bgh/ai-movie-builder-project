import Sentiment from 'sentiment';
import { Review, SentimentAnalysis } from '@/types/movie';
import { generateSentimentSummary } from './summary';

const sentiment = new Sentiment();

export function analyzeReviewSentiment(review: Review): 'positive' | 'negative' | 'neutral' {
  const result = sentiment.analyze(review.content);

  if (result.score > 0) return 'positive';
  if (result.score < 0) return 'negative';
  return 'neutral';
}

export function analyzeSentiment(reviews: Review[]): SentimentAnalysis {
  if (reviews.length === 0) {
    return {
      positive: 0,
      negative: 0,
      neutral: 0,
      total: 0,
      percentages: {
        positive: 0,
        negative: 0,
        neutral: 0,
      },
      overall: 'mixed',
      summary: 'No reviews available for analysis.',
    };
  }

  let positive = 0;
  let negative = 0;
  let neutral = 0;

  reviews.forEach(review => {
    const sentiment = analyzeReviewSentiment(review);
    if (sentiment === 'positive') positive++;
    else if (sentiment === 'negative') negative++;
    else neutral++;
  });

  const total = reviews.length;
  const percentages = {
    positive: Math.round((positive / total) * 100),
    negative: Math.round((negative / total) * 100),
    neutral: Math.round((neutral / total) * 100),
  };

  let overall: 'positive' | 'negative' | 'mixed';
  if (percentages.positive > 60) overall = 'positive';
  else if (percentages.negative > 60) overall = 'negative';
  else overall = 'mixed';

  const summary = generateSentimentSummary(positive, negative, neutral, total, overall);

  return {
    positive,
    negative,
    neutral,
    total,
    percentages,
    overall,
    summary,
  };
}
