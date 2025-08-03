'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a "Roast of the Day".
 *
 * This flow generates a general, funny roast that isn't targeted at a specific person.
 * - getRoastOfTheDay - A function that triggers the roast generation.
 * - RoastOfTheDayOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoastOfTheDayInputSchema = z.object({
  language: z.string().describe('The language for the roast.'),
});
export type RoastOfTheDayInput = z.infer<typeof RoastOfTheDayInputSchema>;

const RoastOfTheDayOutputSchema = z.object({
  roast: z.string().describe('The generated roast of the day.'),
  emoji: z.string().describe('A single emoji that represents the tone of the roast. For example: 😂, 💀, 😜.'),
});
export type RoastOfTheDayOutput = z.infer<typeof RoastOfTheDayOutputSchema>;

export async function getRoastOfTheDay(input: RoastOfTheDayInput): Promise<RoastOfTheDayOutput> {
  return roastOfTheDayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roastOfTheDayPrompt',
  input: {schema: RoastOfTheDayInputSchema},
  output: {schema: RoastOfTheDayOutputSchema},
  prompt: `You are a roast master, skilled in crafting roasts that are funny, clever, and easy to understand.

  Generate a short, generic, and hilarious "Roast of the Day" in the following language: {{{language}}}. This roast should be something that could humorously apply to anyone. It should be observational and witty.
  
  Example ideas (if language is English):
  - "The only marathon you've ever run is a Netflix marathon."
  - "You have the same amount of motivation as a sloth on a Sunday afternoon."
  - "Your phone's battery lasts longer than your New Year's resolutions."

  Also, provide a single emoji that best represents the tone of the roast.
  
  IMPORTANT RULES:
  - The roast must be G-rated and safe for work.
  - DO NOT target any specific person, group, or characteristic.
  - Keep it light-hearted and universally relatable.
  
  Generate the Roast of the Day now:`,
});

const roastOfTheDayFlow = ai.defineFlow(
  {
    name: 'roastOfTheDayFlow',
    inputSchema: RoastOfTheDayInputSchema,
    outputSchema: RoastOfTheDayOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
