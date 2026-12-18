'use server';
/**
 * @fileOverview A Genkit flow that structures factual product dossier details
 * (product type, materials, manufacturing process, creator/inventor, and cultural fame)
 * strictly grounded in verified reference text.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductDossierInputSchema = z.object({
  productName: z.string().trim().min(1),
  referenceText: z.string().trim().min(1),
});
export type ProductDossierInput = z.infer<typeof ProductDossierInputSchema>;

const ProductDossierOutputSchema = z.object({
  productType: z.string(),
  subCategory: z.string(),
  summary: z.string(),
  materials: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      detail: z.string(),
    })
  ),
  howItsMade: z.array(
    z.object({
      step: z.string(),
      title: z.string(),
      detail: z.string(),
    })
  ),
  inventorAndHistory: z.object({
    creatorOrFounder: z.string(),
    yearIntroduced: z.string(),
    originLocation: z.string(),
    story: z.string(),
  }),
  fameAndImpact: z.object({
    headlineStat: z.string(),
    reachSummary: z.string(),
    milestones: z.array(z.string()),
    culturalImpact: z.string(),
  }),
});
export type ProductDossierOutput = z.infer<typeof ProductDossierOutputSchema>;

export async function extractProductDossier(
  input: ProductDossierInput
): Promise<ProductDossierOutput> {
  const validated = ProductDossierInputSchema.parse(input);
  return productDossierFlow(validated);
}

const prompt = ai.definePrompt({
  name: 'productDossierPrompt',
  input: { schema: ProductDossierInputSchema },
  output: { schema: ProductDossierOutputSchema },
  prompt: `You are an investigative technical editor for a broadsheet chronicle.
Given the verified encyclopedia text for "{{{productName}}}", organize an accurate, reliable product dossier covering:
1. Product type and clear sub-category.
2. Core materials / ingredients / technical components.
3. Step-by-step manufacturing or making process (use steps "01", "02", "03", "04").
4. Creator / inventor / founder, year introduced, and origin story.
5. Fame, adoption scale, and verifiable milestones.

STRICT ACCURACY RULES:
- Base your facts strictly on the provided reference text and indisputably verified historical facts.
- NEVER invent statistics, dates, or material percentages not supported by evidence.
- If a specific field is not documented in the reference text, write "Not publicly documented in reference text" rather than guessing.

Reference Text:
{{{referenceText}}}`,
});

const productDossierFlow = ai.defineFlow(
  {
    name: 'productDossierFlow',
    inputSchema: ProductDossierInputSchema,
    outputSchema: ProductDossierOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Product dossier flow returned empty structured output.');
    }
    return output;
  }
);
