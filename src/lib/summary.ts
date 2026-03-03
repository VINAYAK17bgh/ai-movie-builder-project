export function generateSentimentSummary(positive: number, negative: number, neutral: number, total: number, overall: string): string {
  const templates = {
    positive: [
      `This movie has received overwhelmingly positive feedback from ${positive} out of ${total} reviewers, indicating strong audience approval.`,
      `With ${positive} positive reviews, this film appears to resonate well with viewers, suggesting a compelling and enjoyable experience.`,
    ],
    negative: [
      `The majority of reviews (${negative} out of ${total}) express disappointment, highlighting areas where the movie fell short of expectations.`,
      `Audience reception appears mixed to negative, with ${negative} critical reviews pointing to potential issues with the film's execution.`,
    ],
    mixed: [
      `Reviews are divided, with ${positive} positive, ${negative} negative, and ${neutral} neutral opinions, creating a balanced but varied reception.`,
      `The film receives mixed feedback across ${total} reviews, suggesting it may appeal to some audiences while not meeting others' expectations.`,
    ],
  };

  const selectedTemplates = templates[overall as keyof typeof templates];
  return selectedTemplates[Math.floor(Math.random() * selectedTemplates.length)];
}
