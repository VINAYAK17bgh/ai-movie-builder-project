import { analyzeSentiment, analyzeReviewSentiment } from '@/lib/sentiment';
import { Review } from '@/types/movie';

describe('Sentiment Analysis', () => {
  describe('analyzeReviewSentiment', () => {
    it('should classify positive reviews correctly', () => {
      const positiveReview: Review = {
        id: '1',
        author: 'Test User',
        content: 'This movie was absolutely amazing! I loved every minute of it.',
        createdAt: '2023-01-01',
      };

      const result = analyzeReviewSentiment(positiveReview);
      expect(result).toBe('positive');
    });

    it('should classify negative reviews correctly', () => {
      const negativeReview: Review = {
        id: '2',
        author: 'Test User',
        content: 'This movie was terrible. I hated it completely.',
        createdAt: '2023-01-01',
      };

      const result = analyzeReviewSentiment(negativeReview);
      expect(result).toBe('negative');
    });

    it('should classify neutral reviews correctly', () => {
      const neutralReview: Review = {
        id: '3',
        author: 'Test User',
        content: 'This movie was okay. It was neither great nor terrible.',
        createdAt: '2023-01-01',
      };

      const result = analyzeReviewSentiment(neutralReview);
      expect(result).toBe('neutral');
    });
  });

  describe('analyzeSentiment', () => {
    it('should return correct structure for empty reviews', () => {
      const result = analyzeSentiment([]);

      expect(result).toEqual({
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
      });
    });

    it('should classify overall sentiment as positive when >60% positive', () => {
      const reviews: Review[] = [
        { id: '1', author: 'A', content: 'Amazing movie!', createdAt: '2023-01-01' },
        { id: '2', author: 'B', content: 'Great film!', createdAt: '2023-01-01' },
        { id: '3', author: 'C', content: 'Okay movie.', createdAt: '2023-01-01' },
      ];

      const result = analyzeSentiment(reviews);

      expect(result.positive).toBe(2);
      expect(result.neutral).toBe(1);
      expect(result.overall).toBe('positive');
      expect(result.percentages.positive).toBe(67);
    });

    it('should classify overall sentiment as negative when >60% negative', () => {
      const reviews: Review[] = [
        { id: '1', author: 'A', content: 'Terrible movie!', createdAt: '2023-01-01' },
        { id: '2', author: 'B', content: 'Awful film!', createdAt: '2023-01-01' },
        { id: '3', author: 'C', content: 'Okay movie.', createdAt: '2023-01-01' },
      ];

      const result = analyzeSentiment(reviews);

      expect(result.negative).toBe(2);
      expect(result.neutral).toBe(1);
      expect(result.overall).toBe('negative');
      expect(result.percentages.negative).toBe(67);
    });

    it('should classify overall sentiment as mixed otherwise', () => {
      const reviews: Review[] = [
        { id: '1', author: 'A', content: 'Amazing movie!', createdAt: '2023-01-01' },
        { id: '2', author: 'B', content: 'Terrible film!', createdAt: '2023-01-01' },
        { id: '3', author: 'C', content: 'Okay movie.', createdAt: '2023-01-01' },
      ];

      const result = analyzeSentiment(reviews);

      expect(result.positive).toBe(1);
      expect(result.negative).toBe(1);
      expect(result.neutral).toBe(1);
      expect(result.overall).toBe('mixed');
    });
  });
});
