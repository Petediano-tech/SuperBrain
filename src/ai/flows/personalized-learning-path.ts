'use server';

/**
 * @fileOverview A personalized learning path generator AI agent.
 *
 * - generatePersonalizedLearningPath - A function that handles the generation of a personalized learning path.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  userProgress: z
    .string()
    .describe('The user progress in the current learning module.'),
  learningStyle: z
    .string()
    .describe('The preferred learning style of the user (e.g., visual, auditory, kinesthetic).'),
  knowledgeGaps: z
    .string()
    .describe('The identified knowledge gaps of the user.'),
  learningTopic: z.string().describe('The topic the user wants to learn about.'),
});
export type PersonalizedLearningPathInput = z.infer<typeof PersonalizedLearningPathInputSchema>;

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z
    .string()
    .describe('A personalized learning path tailored to the user, including a sequence of learning resources.'),
});
export type PersonalizedLearningPathOutput = z.infer<typeof PersonalizedLearningPathOutputSchema>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an AI learning path generator that specializes in creating personalized learning paths for users based on their progress, learning style, and knowledge gaps.

  Based on the following information, generate a personalized learning path. The learning path should be a numbered list of resources and activities that the user can follow to learn about the topic.  Be as specific as possible, including links to resources where available.  Each item in the learning path should be actionable and clear.  The tone should be encouraging and supportive.

Learning Topic: {{{learningTopic}}}
User Progress: {{{userProgress}}}
Learning Style: {{{learningStyle}}}
Knowledge Gaps: {{{knowledgeGaps}}}

Personalized Learning Path:`,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
