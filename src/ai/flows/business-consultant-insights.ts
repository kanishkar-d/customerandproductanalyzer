'use server';
/**
 * @fileOverview This file implements a Genkit flow that acts as an AI business consultant.
 * It analyzes customer reviews for a given product or service to identify strengths, weaknesses,
 * and provide actionable recommendations for improvement.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BusinessConsultantInsightsInputSchema = z.object({
  productName: z
    .string()
    .trim()
    .min(1, 'Product name is required.')
    .describe('The name of the product or service being analyzed.'),
  reviews: z
    .array(z.string().trim().min(1))
    .min(1, 'At least one non-empty review is required.')
    .describe('A collection of customer reviews for the product/service.'),
});

export type BusinessConsultantInsightsInput = z.infer<
  typeof BusinessConsultantInsightsInputSchema
>;

const BusinessConsultantInsightsOutputSchema = z.object({
  strengths: z
    .array(z.string())
    .describe('Identified positive aspects and strong points of the product/service based on reviews.'),
  weaknesses: z
    .array(z.string())
    .describe('Identified negative aspects and areas for improvement of the product/service based on reviews.'),
  recommendations: z
    .array(z.string())
    .describe('Actionable recommendations to improve the product/service, addressing identified weaknesses.'),
});

export type BusinessConsultantInsightsOutput = z.infer<
  typeof BusinessConsultantInsightsOutputSchema
>;

export async function businessConsultantInsights(
  input: BusinessConsultantInsightsInput
): Promise<BusinessConsultantInsightsOutput> {
  const validated = BusinessConsultantInsightsInputSchema.parse(input);
  return businessConsultantInsightsFlow(validated);
}

const businessConsultantInsightsPrompt = ai.definePrompt({
  name: 'businessConsultantInsightsPrompt',
  input: { schema: BusinessConsultantInsightsInputSchema },
  output: { schema: BusinessConsultantInsightsOutputSchema },
  prompt: `You are an AI business consultant specializing in product and service analysis from customer feedback. Your goal is to provide data-driven insights to a business owner.

Analyze the following customer reviews for '{{{productName}}}'. Identify its key strengths, weaknesses, and provide clear, actionable recommendations for improvement.

Focus on extracting distinct points for each category, and ensure recommendations directly address the identified weaknesses.

Customer Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}`,
});

const businessConsultantInsightsFlow = ai.defineFlow(
  {
    name: 'businessConsultantInsightsFlow',
    inputSchema: BusinessConsultantInsightsInputSchema,
    outputSchema: BusinessConsultantInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await businessConsultantInsightsPrompt(input);
    if (!output) {
      throw new Error('Business consultant insights flow returned an empty structured response.');
    }
    return output;
  }
);
