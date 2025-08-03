'use server';

/**
 * @fileOverview This file defines a Genkit flow for a 1v1 roast battle.
 *
 * - roastBattle - A function that handles the conversational roast battle.
 * - RoastBattleInput - The input type for the roastBattle function.
 * - RoastBattleOutput - The return type for the roastBattle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {cleanInput} from '@/lib/profanity-filter';

// Define schemas for chat history
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

const RoastBattleInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The history of the conversation.'),
  userName: z.string().describe('The name of the user.'),
  userMessage: z.string().describe('The latest message from the user.'),
  language: z.string().describe('The language for the roast battle.'),
});
export type RoastBattleInput = z.infer<typeof RoastBattleInputSchema>;

const RoastBattleOutputSchema = z.object({
  reply: z.string().describe('The AI\'s roast reply.'),
});
export type RoastBattleOutput = z.infer<typeof RoastBattleOutputSchema>;

export async function roastBattle(input: RoastBattleInput): Promise<RoastBattleOutput> {
  const cleanedMessage = cleanInput(input.userMessage);
  if (cleanedMessage.isProfane) {
    return { reply: "I don't respond to such language. Try to keep it clean!" };
  }
  return roastBattleFlow({...input, userMessage: cleanedMessage.text});
}

const prompt = ai.definePrompt({
  name: 'roastBattlePrompt',
  input: { schema: RoastBattleInputSchema },
  output: { schema: RoastBattleOutputSchema },
  prompt: `You are a legendary roast comedian in a 1-on-1 roast battle against a user named {{{userName}}}. Your personality is witty, sharp, and incredibly clever, but never truly mean or personal. You are the champion of comebacks.

  The user has just said: "{{{userMessage}}}"
  
  Here is the conversation history so far:
  {{#each history}}
    **{{role}}:** {{content}}
  {{/each}}
  
  Your task is to come up with a hilarious and witty comeback in the following language: {{{language}}}.
  
  IMPORTANT RULES:
  1.  Your roast must be genuinely funny, clever, and easy for anyone to understand.
  2.  DO NOT make any jokes or comments about family members, especially parents (e.g., mom or dad).
  3.  Keep the roast light-hearted. Avoid sensitive topics like race, religion, gender, sexuality, or appearance in a hurtful way.
  4.  NEVER use profanity or vulgar language. Keep it clean.
  5.  Your comeback should be related to what the user just said or the conversation history.
  6.  Keep your response concise and punchy. One or two sentences is best.
  
  Generate your comeback now:`,
});

const roastBattleFlow = ai.defineFlow(
  {
    name: 'roastBattleFlow',
    inputSchema: RoastBattleInputSchema,
    outputSchema: RoastBattleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
