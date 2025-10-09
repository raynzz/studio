'use server';

/**
 * @fileOverview Generates a thank you note template based on the gift and giver.
 *
 * - generateThankYouNote - A function that generates a thank you note.
 * - GenerateThankYouNoteInput - The input type for the generateThankYouNote function.
 * - GenerateThankYouNoteOutput - The return type for the generateThankYouNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateThankYouNoteInputSchema = z.object({
  giftTitle: z.string().describe('The title of the gift.'),
  giverName: z.string().describe('The name of the person who gave the gift.'),
  coupleNames: z.string().describe('The name of the list creator receiving the gift.'),
});

export type GenerateThankYouNoteInput = z.infer<typeof GenerateThankYouNoteInputSchema>;

const GenerateThankYouNoteOutputSchema = z.object({
  thankYouNote: z.string().describe('The generated thank you note template.'),
});

export type GenerateThankYouNoteOutput = z.infer<typeof GenerateThankYouNoteOutputSchema>;

export async function generateThankYouNote(input: GenerateThankYouNoteInput): Promise<GenerateThankYouNoteOutput> {
  return generateThankYouNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateThankYouNotePrompt',
  input: {schema: GenerateThankYouNoteInputSchema},
  output: {schema: GenerateThankYouNoteOutputSchema},
  prompt: `You are a helpful assistant that generates thank you notes for people who have received a gift from their wishlist.

  Given the following information, generate a thank you note template that the person can use to thank the giver:

  Gift: {{{giftTitle}}}
  Giver: {{{giverName}}}
  Creator: {{{coupleNames}}}

  The thank you note should be personalized and express gratitude for the gift.
  The thank you note should be no more than 2-3 sentences long.
  `,
});

const generateThankYouNoteFlow = ai.defineFlow(
  {
    name: 'generateThankYouNoteFlow',
    inputSchema: GenerateThankYouNoteInputSchema,
    outputSchema: GenerateThankYouNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
