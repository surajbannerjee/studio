'use server';
/**
 * @fileOverview A Genkit flow for generating a targeted bodyweight workout routine.
 *
 * - targetedWorkoutRoutineSuggestion - A function that handles the generation of a workout routine.
 * - TargetedWorkoutRoutineSuggestionInput - The input type for the targetedWorkoutRoutineSuggestion function.
 * - TargetedWorkoutRoutineSuggestionOutput - The return type for the targetedWorkoutRoutineSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TargetedWorkoutRoutineSuggestionInputSchema = z.object({
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The user\'s current fitness level.'),
  targetArea: z
    .array(z.enum(['belly fat', 'chest fat', 'general']))
    .describe('Specific body areas the user wants to target (e.g., "belly fat", "chest fat").'),
  durationMinutes: z
    .number()
    .min(5)
    .max(60)
    .describe('Desired duration of the workout routine in minutes.'),
});
export type TargetedWorkoutRoutineSuggestionInput = z.infer<
  typeof TargetedWorkoutRoutineSuggestionInputSchema
>;

const TargetedWorkoutRoutineSuggestionOutputSchema = z.object({
  workoutRoutine: z.array(
    z.object({
      exerciseName: z.string().describe('The name of the exercise.'),
      sets: z.number().min(1).describe('Number of sets for the exercise.'),
      reps: z
        .string()
        .describe('Number of repetitions or duration (e.g., "8-12 reps", "30 seconds").'),
      description: z.string().describe('A brief description of how to perform the exercise.'),
      targetMuscles: z
        .array(z.string())
        .describe('List of primary muscles targeted by this exercise.'),
    })
  ),
  warmup: z.string().describe('A brief description of a warm-up routine.'),
  cooldown: z.string().describe('A brief description of a cool-down routine.'),
});
export type TargetedWorkoutRoutineSuggestionOutput = z.infer<
  typeof TargetedWorkoutRoutineSuggestionOutputSchema
>;

export async function targetedWorkoutRoutineSuggestion(
  input: TargetedWorkoutRoutineSuggestionInput
): Promise<TargetedWorkoutRoutineSuggestionOutput> {
  return targetedWorkoutRoutineSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'targetedWorkoutRoutineSuggestionPrompt',
  input: { schema: TargetedWorkoutRoutineSuggestionInputSchema },
  output: { schema: TargetedWorkoutRoutineSuggestionOutputSchema },
  prompt: `You are an expert fitness coach for a mobile app called DisciplineX. Your goal is to create short, effective bodyweight workout routines tailored to the user's fitness level and target areas.

Generate a bodyweight workout routine with no equipment needed, including a warm-up and cool-down. The workout should be designed for a user with a '{{{fitnessLevel}}}' fitness level, targeting these areas: '{{{targetArea}}}'. The total duration of the main workout (excluding warm-up and cool-down) should be approximately '{{{durationMinutes}}}' minutes.

For each exercise, provide the exercise name, number of sets, repetitions/duration, a brief description of how to perform it, and the primary muscles targeted.

Ensure the workout focuses on bodyweight exercises suitable for fat loss in the specified target areas. Emphasize proper form and safety. The routine should be encouraging and easy to follow.
`,
});

const targetedWorkoutRoutineSuggestionFlow = ai.defineFlow(
  {
    name: 'targetedWorkoutRoutineSuggestionFlow',
    inputSchema: TargetedWorkoutRoutineSuggestionInputSchema,
    outputSchema: TargetedWorkoutRoutineSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
