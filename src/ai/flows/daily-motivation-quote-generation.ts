'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating daily motivational quotes.
 *
 * - generateMotivationQuote - A function that generates a motivational quote based on user progress and goals.
 * - DailyMotivationQuoteInput - The input type for the generateMotivationQuote function.
 * - DailyMotivationQuoteOutput - The return type for the generateMotivationQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyMotivationQuoteInputSchema = z.object({
  currentStreak: z
    .number()
    .describe("The user's current discipline streak count."),
  fatLossProgressPercentage: z
    .number()
    .describe("The user's fat loss progress percentage (0-100)."),
  smokingReductionCount: z
    .number()
    .describe("The user's current daily smoking count to encourage reduction."),
  waterIntakePercentage: z
    .number()
    .describe("The user's daily water intake progress percentage (0-100)."),
  goals: z
    .array(z.string())
    .describe("An array of the user's stated fitness and discipline goals."),
  isMorning: z
    .boolean()
    .describe("True if it is currently morning, false otherwise."),
});
export type DailyMotivationQuoteInput = z.infer<
  typeof DailyMotivationQuoteInputSchema
>;

const DailyMotivationQuoteOutputSchema = z.object({
  quote: z
    .string()
    .describe('A motivational quote in a mixed Bengali and English style.'),
});
export type DailyMotivationQuoteOutput = z.infer<
  typeof DailyMotivationQuoteOutputSchema
>;

export async function generateMotivationQuote(
  input: DailyMotivationQuoteInput
): Promise<DailyMotivationQuoteOutput> {
  return dailyMotivationQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyMotivationQuotePrompt',
  input: {schema: DailyMotivationQuoteInputSchema},
  output: {schema: DailyMotivationQuoteOutputSchema},
  prompt: `You are an encouraging and wise motivational mentor for a user named "DisciplineX" who is on a life transformation journey.
Your task is to generate a short, inspiring motivational quote (maximum 2 sentences) that is culturally relevant by mixing Bengali and English.
The quote should dynamically reflect the user's current progress, streaks, and stated goals, and encourage them to continue their discipline and hard work.
Focus on themes of perseverance, self-improvement, and consistency.

User Profile Summary:
- Current discipline streak: {{{currentStreak}}} days
- Fat loss progress: {{{fatLossProgressPercentage}}}% complete
- Today's smoking count: {{{smokingReductionCount}}} (aim to reduce)
- Water intake progress: {{{waterIntakePercentage}}}% today
- Stated goals: {{{goals}}}

{{#if isMorning}}
Good Morning! Start your day with determination. (শুভ সকাল! দৃঢ় সংকল্প নিয়ে তোমার দিন শুরু করো।)
{{else}}
Keep pushing forward, your effort counts. (এগিয়ে যেতে থাকো, তোমার প্রচেষ্টা মূল্যবান।)
{{/if}}

Generate the motivational quote now, mixing Bengali and English:
`,
});

const dailyMotivationQuoteFlow = ai.defineFlow(
  {
    name: 'dailyMotivationQuoteFlow',
    inputSchema: DailyMotivationQuoteInputSchema,
    outputSchema: DailyMotivationQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
