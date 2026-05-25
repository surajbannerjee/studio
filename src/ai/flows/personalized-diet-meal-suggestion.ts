'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized high-protein meal suggestions.
 *
 * - personalizedDietMealSuggestion - A function that generates meal suggestions based on user preferences.
 * - PersonalizedDietMealSuggestionInput - The input type for the personalizedDietMealSuggestion function.
 * - PersonalizedDietMealSuggestionOutput - The return type for the personalizedDietMealSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedDietMealSuggestionInputSchema = z.object({
  goal: z.enum(['fat-loss', 'muscle-gain', 'maintenance']).describe('The user\'s primary fitness goal.'),
  dietaryRestrictions: z.array(z.string()).describe('Any dietary restrictions or allergies (e.g., "vegetarian", "lactose intolerant").').default([]),
  budgetPerDayUsd: z.number().optional().describe('An optional daily budget for meals in USD, to ensure suggestions are budget-friendly.'),
  includeBengaliCuisine: z.boolean().default(true).describe('Whether to include Bengali culinary preferences in the meal suggestions.'),
  proteinPreference: z.enum(['egg-based', 'chicken/fish', 'plant-based', 'mixed']).describe('User preference for protein sources.'),
  mealTypes: z.array(z.enum(['breakfast', 'lunch', 'dinner', 'snacks'])).describe('The types of meals the user wants suggestions for.').default(['breakfast', 'lunch', 'dinner', 'snacks']),
});
export type PersonalizedDietMealSuggestionInput = z.infer<typeof PersonalizedDietMealSuggestionInputSchema>;

const MealSuggestionSchema = z.object({
  mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snacks']).describe('The type of meal suggested.'),
  mealName: z.string().describe('The name of the suggested meal.'),
  description: z.string().describe('A brief description of the meal.'),
  proteinValueGrams: z.number().describe('Estimated protein content in grams.'),
  caloriesKcal: z.number().describe('Estimated calorie count in kilocalories.'),
  mealTiming: z.string().describe('Recommended time to consume this meal (e.g., "7:00 AM", "1:00 PM").'),
  isBudgetFriendly: z.boolean().describe('True if the meal is considered budget-friendly for hostel living.'),
  bengaliInfluence: z.boolean().describe('True if the meal incorporates Bengali culinary elements.'),
  ingredients: z.array(z.string()).describe('A list of main ingredients required for the meal.'),
  preparationTips: z.array(z.string()).describe('Short, practical preparation tips, especially useful for hostel living.'),
});

const PersonalizedDietMealSuggestionOutputSchema = z.object({
  mealSuggestions: z.array(MealSuggestionSchema).describe('A list of personalized meal suggestions.'),
  generalAdvice: z.string().optional().describe('Optional general advice regarding diet or hostel cooking.'),
});
export type PersonalizedDietMealSuggestionOutput = z.infer<typeof PersonalizedDietMealSuggestionOutputSchema>;

export async function personalizedDietMealSuggestion(input: PersonalizedDietMealSuggestionInput): Promise<PersonalizedDietMealSuggestionOutput> {
  return personalizedDietMealSuggestionFlow(input);
}

const personalizedDietMealSuggestionPrompt = ai.definePrompt({
  name: 'personalizedDietMealSuggestionPrompt',
  input: {schema: PersonalizedDietMealSuggestionInputSchema},
  output: {schema: PersonalizedDietMealSuggestionOutputSchema},
  prompt: `You are an AI nutrition expert specializing in creating budget-friendly, high-protein meal plans for individuals living in hostels, with a focus on fat-loss and muscle-building goals. You are also knowledgeable in Bengali cuisine.\n\nThe user needs meal suggestions for a hostel environment, focusing on:\n- High protein content.\n- Budget-friendliness.\n- Their specific fitness goal: {{{goal}}}.\n- Bengali culinary preferences (if requested).\n- Limited resources typical of hostel life.\n\nUser's Preferences and Constraints:\n- Fitness Goal: {{{goal}}}\n- Dietary Restrictions: {{{#if dietaryRestrictions}}}{{{dietaryRestrictions}}}{{else}}None{{/if}}}\n- Protein Preference: {{{proteinPreference}}}\n- Include Bengali Cuisine: {{{includeBengaliCuisine}}}\n{{#if budgetPerDayUsd}}\n- Daily Budget: $~{{budgetPerDayUsd}} USD\n{{/if}}\n- Requested Meal Types: {{{mealTypes}}}\n\nPlease provide meal suggestions for the requested meal types. For each meal, include:\n- mealType (e.g., "breakfast", "lunch", "dinner", "snacks")\n- mealName\n- description\n- proteinValueGrams (estimated grams)\n- caloriesKcal (estimated kilocalories)\n- mealTiming (e.g., "7:00 AM", "1:00 PM")\n- isBudgetFriendly (boolean)\n- bengaliInfluence (boolean, true if it has Bengali elements)\n- ingredients (a list of main ingredients)\n- preparationTips (short, practical tips for hostel cooking with limited equipment)\n\nAdditionally, provide some general advice regarding diet or hostel cooking.\n\nExample structure for a meal:\n{\n  "mealType": "breakfast",\n  "mealName": "Oats with Eggs and Vegetables",\n  "description": "A quick and nutritious breakfast featuring oats, scrambled eggs, and finely chopped vegetables.",\n  "proteinValueGrams": 20,\n  "caloriesKcal": 300,\n  "mealTiming": "7:30 AM",\n  "isBudgetFriendly": true,\n  "bengaliInfluence": false,\n  "ingredients": ["oats", "eggs", "onions", "tomatoes", "green chilies", "cooking oil", "salt", "pepper"],\n  "preparationTips": ["Use instant oats for quick cooking.", "Scramble eggs separately or mix with oats.", "Cook in a single pan if possible."]\n}\n\nGenerate the response in JSON format according to the output schema. Ensure all fields are populated appropriately. Focus on practical, tasty, and effective meals for fat-loss/muscle-building in a hostel setting.\n`,
});

const personalizedDietMealSuggestionFlow = ai.defineFlow(
  {
    name: 'personalizedDietMealSuggestionFlow',
    inputSchema: PersonalizedDietMealSuggestionInputSchema,
    outputSchema: PersonalizedDietMealSuggestionOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedDietMealSuggestionPrompt(input);
    if (!output) {
      throw new Error('Failed to generate meal suggestions.');
    }
    return output;
  }
);
