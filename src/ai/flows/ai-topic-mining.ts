'use server';
/**
 * @fileOverview This file implements a Genkit flow for extracting major topics
 * and their discussion percentages from a collection of customer reviews.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TopicMiningInputSchema = z.object({
  reviews: z
    .array(z.string().trim().min(1))
    .min(1, 'At least one non-empty review is required.')
    .describe('An array of customer reviews for a product or service.'),
});
export type TopicMiningInput = z.infer<typeof TopicMiningInputSchema>;

const TopicOutputSchema = z.object({
  topic: z.string().describe('The identified major topic or theme.'),
  percentage: z
    .number()
    .min(0)
    .max(100)
    .describe('The estimated percentage of reviews that discuss this topic.'),
});

const TopicMiningOutputSchema = z.object({
  topics: z
    .array(TopicOutputSchema)
    .describe(
      'An array of major topics extracted from the reviews, along with their discussion percentages.'
    ),
});
export type TopicMiningOutput = z.infer<typeof TopicMiningOutputSchema>;

export async function aiTopicMining(
  input: TopicMiningInput
): Promise<TopicMiningOutput> {
  const validated = TopicMiningInputSchema.parse(input);
  return aiTopicMiningFlow(validated);
}

const prompt = ai.definePrompt({
  name: 'topicMiningPrompt',
  input: { schema: TopicMiningInputSchema },
  output: { schema: TopicMiningOutputSchema },
  prompt: `You are an expert in analyzing customer reviews to identify major topics and their prevalence.

Given a collection of customer reviews, your task is to:
1. Identify the most significant topics or themes discussed in these reviews.
2. For each identified topic, estimate the percentage of reviews that explicitly mention or discuss that topic.
3. Ensure the output is a JSON array of objects, where each object has a 'topic' (string) and 'percentage' (number between 0 and 100).

Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}`,
});

const aiTopicMiningFlow = ai.defineFlow(
  {
    name: 'aiTopicMiningFlow',
    inputSchema: TopicMiningInputSchema,
    outputSchema: TopicMiningOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Topic mining flow returned an empty structured response.');
    }
    return output;
  }
);
