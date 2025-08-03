'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a funny roast based on a name, roast style, and an optional photo.
 *
 * The flow takes a name, roast style, and an optional photo as input and returns a generated roast.
 * - generateRoast - A function that handles the roast generation process.
 * - GenerateRoastInput - The input type for the generateRoast function.
 * - GenerateRoastOutput - The return type for the generateRoast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoastInputSchema = z.object({
  name: z.string().describe('The name to roast.'),
  roastStyle: z
    .enum(['Savage', 'Sarcastic', 'Friendly Fire', 'Spicy', 'Dark'])
    .describe('The style of roast to generate.'),
  language: z.string().describe('The language for the roast.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of the person to roast, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateRoastInput = z.infer<typeof GenerateRoastInputSchema>;

const GenerateRoastOutputSchema = z.object({
  roast: z.string().describe('The generated roast.'),
  emoji: z.string().describe('A single emoji that represents the tone of the roast. For example: 🔥, 😂, 💀, 😜.'),
});
export type GenerateRoastOutput = z.infer<typeof GenerateRoastOutputSchema>;

export async function generateRoast(input: GenerateRoastInput): Promise<GenerateRoastOutput> {
  return generateRoastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoastPrompt',
  input: {schema: GenerateRoastInputSchema},
  output: {schema: GenerateRoastOutputSchema},
  prompt: `You are a roast master, skilled in crafting roasts that are funny, clever, and easy to understand.

  Generate a roast for the name: {{{name}}}.
  The roast style should be: {{{roastStyle}}}.
  The language of the roast must be: {{{language}}}.

  {{#if photoDataUri}}
  Use the following photo as the primary source of inspiration for the roast. Look at their expression, clothing, and the background.
  Photo: {{media url=photoDataUri}}
  {{/if}}
  
  Also, provide a single emoji that best represents the tone of the roast.
  
  IMPORTANT RULES:
  - The roast must be genuinely funny and easy for anyone to understand.
  - DO NOT make any jokes or comments about family members, especially parents (e.g., mom or dad).
  - Keep the roast light-hearted. Avoid sensitive topics.
  
  Roast:`,
});

const generateRoastFlow = ai.defineFlow(
  {
    name: 'generateRoastFlow',
    inputSchema: GenerateRoastInputSchema,
    outputSchema: GenerateRoastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
