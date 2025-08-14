'use server';

import { generateAdCopy, GenerateAdCopyInput, GenerateAdCopyOutput } from '@/ai/flows/generate-ad-copy';
import { z } from 'zod';

const GenerateAdCopyInputSchema = z.object({
  talkingPoints: z.string(),
  numberOfCopies: z.number(),
});


export async function handleGenerateAdCopy(
  input: GenerateAdCopyInput
): Promise<{ success: boolean; data: GenerateAdCopyOutput | null; error: string | null }> {
  
  const parsedInput = GenerateAdCopyInputSchema.safeParse(input);

  if (!parsedInput.success) {
    return { success: false, data: null, error: 'Invalid input.' };
  }

  try {
    const output = await generateAdCopy(parsedInput.data);
    return { success: true, data: output, error: null };
  } catch (error) {
    console.error(error);
    return { success: false, data: null, error: 'Failed to generate ad copy. Please try again.' };
  }
}
