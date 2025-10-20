'use server';

import { z } from 'zod';
import { generatePersonalizedLearningPath, PersonalizedLearningPathInput } from '@/ai/flows/personalized-learning-path';

const formSchema = z.object({
  learningTopic: z.string().min(3, { message: 'Learning topic must be at least 3 characters.' }),
  learningStyle: z.string().min(1, { message: 'Please select a learning style.' }),
  userProgress: z.string().min(10, { message: 'Please describe your progress in at least 10 characters.' }),
  knowledgeGaps: z.string().min(10, { message: 'Please describe your knowledge gaps in at least 10 characters.' }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  path?: string;
  success: boolean;
};

export async function handleGeneratePath(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));
  
  if (!validatedFields.success) {
    const fields: Record<string, string> = {};
    for (const key of Object.keys(validatedFields.error.flatten().fieldErrors)) {
      fields[key] = validatedFields.error.flatten().fieldErrors[key]!.join(", ");
    }
    return {
      message: "Please fix the errors below.",
      fields,
      success: false,
    };
  }

  try {
    const result = await generatePersonalizedLearningPath(validatedFields.data as PersonalizedLearningPathInput);
    if (result.learningPath) {
      return {
        message: 'Successfully generated your personalized learning path!',
        path: result.learningPath,
        success: true,
      };
    } else {
      return {
        message: 'AI could not generate a path. Please try again with different inputs.',
        success: false,
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      success: false,
    };
  }
}
